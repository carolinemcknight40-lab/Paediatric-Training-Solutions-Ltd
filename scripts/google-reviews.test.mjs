import assert from "node:assert/strict";
import { setTimeout } from "node:timers/promises";
import { test } from "node:test";
import { GET } from "../src/app/api/google-reviews/route.ts";

test("Places reviews are live, minimal, uncached, capped and rate limited", async (t) => {
  const env = { ...process.env };
  t.after(() => {
    for (const name of ["GOOGLE_PLACES_API_KEY", "GOOGLE_PLACE_ID", "VERCEL"]) {
      if (env[name] === undefined) delete process.env[name];
      else process.env[name] = env[name];
    }
  });
  delete process.env.GOOGLE_PLACES_API_KEY;
  delete process.env.GOOGLE_PLACE_ID;
  const request = (address = "192.0.2.1") => new Request("http://localhost/api/google-reviews", {
    headers: { "x-vercel-forwarded-for": address },
  });
  const missing = await GET(request());
  assert.equal(missing.status, 503);
  assert.deepEqual(await missing.json(), { error: "not_configured" });
  assert.equal(missing.headers.get("cache-control"), "private, no-store");

  process.env.GOOGLE_PLACES_API_KEY = "test-key";
  process.env.GOOGLE_PLACE_ID = "test-place";
  process.env.VERCEL = "1";
  let calls = 0;
  let upstreamStatus = 200;
  let reviews = Array.from({ length: 8 }, (_, index) => ({
    authorAttribution: {
      displayName: `Example reviewer ${index}`,
      uri: "https://www.google.com/maps/contrib/123",
      photoUri: index ? "https://lh3.googleusercontent.com/avatar" : "https://example.com/avatar",
    },
    rating: 5,
    originalText: index ? { text: "Fixture review text.", languageCode: "en" } : undefined,
    publishTime: "2026-06-03T14:52:10.772Z",
    googleMapsUri: `https://www.google.com/maps/reviews/${index}`,
  }));
  t.mock.method(globalThis, "fetch", async (url, options) => {
    calls++;
    assert.equal(url, "https://places.googleapis.com/v1/places/test-place");
    assert.equal(options.cache, "no-store");
    assert.equal(options.redirect, "error");
    assert.equal(options.headers["X-Goog-Api-Key"], "test-key");
    assert.match(options.headers["X-Goog-FieldMask"], /reviews\.googleMapsUri/);
    assert.doesNotMatch(options.headers["X-Goog-FieldMask"], /\*/);
    await setTimeout(10);
    return Response.json({
      rating: reviews.length ? 4.8 : undefined,
      userRatingCount: reviews.length ? 16 : undefined,
      reviews,
      googleMapsLinks: {
        reviewsUri: "https://www.google.com/maps/place/example/reviews",
        writeAReviewUri: "https://www.google.com/maps/place/example/write",
      },
    }, { status: upstreamStatus });
  });

  const [first, second] = await Promise.all([GET(request()), GET(request())]);
  assert.equal(first.status, 200);
  assert.equal(second.status, 200);
  assert.equal(calls, 1);
  assert.equal(first.headers.get("cache-control"), "private, no-store");
  const data = await first.json();
  assert.equal(data.count, 16);
  assert.equal(data.rating, 4.8);
  assert.equal(data.reviews.length, 5);
  assert.equal(data.reviews[0].photoUrl, null);
  assert.equal(data.reviews[0].text, null);
  assert.equal(data.reviews[1].text, "Fixture review text.");
  assert.equal(data.reviews[1].language, "en");
  assert.equal(data.reviews[1].publishedAt, "2026-06-03T14:52:10.772Z");
  assert.equal(data.reviews[1].authorUrl, "https://www.google.com/maps/contrib/123");
  assert.equal(data.reviews[1].sourceUrl, "https://www.google.com/maps/reviews/1");
  assert.equal(data.writeUrl, "https://www.google.com/maps/place/example/write");
  assert.ok(!JSON.stringify(data).includes("test-key"));

  upstreamStatus = 403;
  const failure = await GET(request());
  assert.equal(failure.status, 502);
  assert.deepEqual(await failure.json(), { error: "upstream_unavailable" });
  assert.equal(calls, 2);
  upstreamStatus = 200;
  reviews = [];
  const empty = await GET(request());
  assert.deepEqual(await empty.json(), { rating: null, count: 0, reviews: [], readUrl: data.readUrl, writeUrl: data.writeUrl });
  await GET(request());
  const limited = await GET(request());
  assert.equal(limited.status, 429);
  assert.ok(Number(limited.headers.get("retry-after")) > 0);
  assert.equal(calls, 4);
  assert.equal((await GET(request("192.0.2.2"))).status, 200);
  assert.equal(calls, 5);

  for (let index = 3; index <= 27; index++) await GET(request(`192.0.2.${index}`));
  assert.equal(calls, 30);
  assert.equal((await GET(request("192.0.2.28"))).status, 429);
  assert.equal(calls, 30);
});
