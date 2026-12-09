import { isIP } from "node:net";
import type { GoogleReview, GoogleReviews } from "../../../lib/google-review-types";

const fieldMask = [
  "rating",
  "userRatingCount",
  "reviews.authorAttribution",
  "reviews.rating",
  "reviews.originalText",
  "reviews.publishTime",
  "reviews.googleMapsUri",
  "googleMapsLinks.reviewsUri",
  "googleMapsLinks.writeAReviewUri",
].join(",");

type PlacesReview = {
  authorAttribution?: { displayName?: string; uri?: string; photoUri?: string };
  rating?: number;
  originalText?: { text?: string; languageCode?: string };
  publishTime?: string;
  googleMapsUri?: string;
};

type PlaceDetails = {
  rating?: number;
  userRatingCount?: number;
  reviews?: PlacesReview[];
  googleMapsLinks?: { reviewsUri?: string; writeAReviewUri?: string };
};

const windowMs = 60_000;
let windowEnds = 0;
let upstreamCalls = 0;
const clientCalls = new Map<string, number>();
let pending: Promise<GoogleReviews> | undefined;

function response(body: GoogleReviews | { error: string }, status = 200, retryAfter?: number) {
  const headers = new Headers({ "Cache-Control": "private, no-store" });
  if (retryAfter) headers.set("Retry-After", String(retryAfter));
  return Response.json(body, { status, headers });
}

function googleUrl(value: string | undefined, photo = false) {
  if (!value) return null;
  try {
    const url = new URL(value);
    const allowedHost = photo
      ? /^(?:[a-z0-9-]+\.)*googleusercontent\.com$/i.test(url.hostname)
      : /^(?:(?:www|maps|search)\.)?google\.com$|^maps\.app\.goo\.gl$/i.test(url.hostname);
    return url.protocol === "https:" && !url.username && !url.password && !url.port && allowedHost
      ? url.href
      : null;
  } catch {
    return null;
  }
}

async function loadReviews(apiKey: string, placeId: string): Promise<GoogleReviews> {
  const result = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`, {
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(5000),
    headers: {
      Accept: "application/json",
      "X-Goog-Api-Key": apiKey,
      "X-Goog-FieldMask": fieldMask,
    },
  });
  if (!result.ok) throw new Error("Places request failed");
  const place: PlaceDetails = await result.json();
  const reviews: GoogleReview[] = [];

  for (const review of (place.reviews ?? []).slice(0, 5)) {
    const author = review.authorAttribution?.displayName;
    const sourceUrl = googleUrl(review.googleMapsUri);
    if (!author || !sourceUrl || !review.rating || review.rating < 1 || review.rating > 5) continue;

    reviews.push({
      author,
      authorUrl: googleUrl(review.authorAttribution?.uri),
      photoUrl: googleUrl(review.authorAttribution?.photoUri, true),
      rating: review.rating,
      text: review.originalText?.text || null,
      language: review.originalText?.languageCode || null,
      publishedAt: review.publishTime && Number.isFinite(Date.parse(review.publishTime))
        ? review.publishTime
        : null,
      sourceUrl,
    });
  }

  return {
    rating: place.rating ?? null,
    count: place.userRatingCount ?? 0,
    reviews,
    readUrl: googleUrl(place.googleMapsLinks?.reviewsUri),
    writeUrl: googleUrl(place.googleMapsLinks?.writeAReviewUri),
  };
}

export async function GET(request: Request) {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY?.trim();
  const placeId = process.env.GOOGLE_PLACE_ID?.trim();
  if (!apiKey || !placeId) return response({ error: "not_configured" }, 503);

  const now = Date.now();
  if (now >= windowEnds) {
    windowEnds = now + windowMs;
    upstreamCalls = 0;
    clientCalls.clear();
  }

  const forwarded = process.env.VERCEL === "1" ? request.headers.get("x-vercel-forwarded-for") : null;
  const client = forwarded && isIP(forwarded) ? forwarded : "unknown";
  const count = clientCalls.get(client) ?? 0;
  if (count >= 5 || (!pending && upstreamCalls >= 30) || (!count && clientCalls.size >= 500)) {
    return response({ error: "rate_limited" }, 429, Math.ceil((windowEnds - now) / 1000));
  }
  clientCalls.set(client, count + 1);

  if (!pending) {
    upstreamCalls++;
    // Share concurrent requests only. Never reuse completed Places data.
    pending = loadReviews(apiKey, placeId).finally(() => { pending = undefined; });
  }

  try {
    return response(await pending);
  } catch {
    return response({ error: "upstream_unavailable" }, 502);
  }
}
