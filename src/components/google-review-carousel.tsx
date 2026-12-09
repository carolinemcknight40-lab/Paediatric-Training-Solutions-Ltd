"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { GoogleReview, GoogleReviews } from "@/lib/google-review-types";

const reviewDate = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeZone: "UTC" });
const numbers = new Intl.NumberFormat("en-GB", { maximumFractionDigits: 1 });

function Stars({ rating }: { rating: number }) {
  return (
    <span className="review-stars" role="img" aria-label={`${numbers.format(rating)} out of 5 stars`}>
      <span aria-hidden="true">★★★★★</span>
      <span aria-hidden="true" style={{ width: `${rating * 20}%` }}>★★★★★</span>
    </span>
  );
}

function ReviewCard({ review, duplicated }: { review: GoogleReview; duplicated: boolean }) {
  const tabIndex = duplicated ? -1 : undefined;
  const author = (
    <>
      {review.photoUrl && (
        <Image
          className="review-avatar"
          src={review.photoUrl}
          alt=""
          width={36}
          height={36}
          loading="lazy"
          unoptimized
          referrerPolicy="no-referrer"
          onError={(event) => { event.currentTarget.hidden = true; }}
        />
      )}
      <strong>{review.author}</strong>
    </>
  );

  return (
    <figure>
      <div className="review-card-rating">
        <Stars rating={review.rating} />
        {review.publishedAt && (
          <time dateTime={review.publishedAt}>{reviewDate.format(new Date(review.publishedAt))}</time>
        )}
      </div>
      {review.text ? <blockquote lang={review.language ?? undefined}>{review.text}</blockquote> : (
        <p className="review-rating-only">Rating only</p>
      )}
      <figcaption>
        {review.authorUrl ? (
          <a className="review-author" href={review.authorUrl} tabIndex={tabIndex}>{author}</a>
        ) : <span className="review-author">{author}</span>}
        <a className="review-source" href={review.sourceUrl} tabIndex={tabIndex}>View on Google Maps</a>
      </figcaption>
    </figure>
  );
}

export function GoogleReviewCarousel() {
  const section = useRef<HTMLDivElement>(null);
  const [data, setData] = useState<GoogleReviews | null>(null);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    const target = section.current;
    if (!target) return;
    const controller = new AbortController();
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      fetch("/api/google-reviews", { cache: "no-store", signal: controller.signal })
        .then((response) => {
          if (!response.ok) throw new Error("Reviews unavailable");
          return response.json() as Promise<GoogleReviews>;
        })
        .then(setData)
        .catch(() => { if (!controller.signal.aborted) setUnavailable(true); });
    });
    observer.observe(target);
    return () => {
      observer.disconnect();
      controller.abort();
    };
  }, []);

  const animated = (data?.reviews.length ?? 0) >= 3;
  const status = unavailable ? "Google reviews are temporarily unavailable."
    : !data ? "Loading Google reviews…"
      : data.reviews.length === 0 ? "No Google reviews are available to display."
        : "";
  return (
    <div className="testimonial-marquee" data-animated={animated} ref={section}>
      <p className={status ? "review-status" : "sr-only"} role="status">
        {status || "Google reviews loaded."}
      </p>
      {data && (
        <>
          <div className="review-toolbar">
            <div className="review-summary">
              <Image src="/google-maps-attribution.svg" width={98} height={18} alt="Google Maps" unoptimized />
              <p>
                {data.rating !== null && (
                  <><strong aria-hidden="true">{numbers.format(data.rating)}</strong><Stars rating={data.rating} /></>
                )}
                <span>{numbers.format(data.count)} {data.count === 1 ? "review" : "reviews"}</span>
              </p>
            </div>
            {animated && (
              <label className="testimonial-pause"><input type="checkbox" /> Pause scrolling</label>
            )}
          </div>
          {data.reviews.length > 0 && (
            <div
              className="testimonial-window"
              tabIndex={0}
              role="region"
              aria-label="Google reviews"
              onFocus={(event) => {
                const target = event.target;
                if (target.matches(":focus-visible")) {
                  target.closest("figure")?.scrollIntoView({ block: "nearest", inline: "nearest" });
                }
              }}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.scrollLeft = 0;
              }}
            >
              <div className="testimonial-track">
                {(animated ? [false, true] : [false]).map((duplicate) => (
                  <div className="testimonial-sequence" key={String(duplicate)} aria-hidden={duplicate || undefined}>
                    {data.reviews.map((review) => (
                      <ReviewCard key={review.sourceUrl} review={review} duplicated={duplicate} />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          )}
          {(data.readUrl || data.writeUrl) && (
            <div className="review-actions">
              {data.readUrl && <a className="button button-secondary" href={data.readUrl}>Read More Reviews on Google <ArrowRight size={17} aria-hidden="true" /></a>}
              {data.writeUrl && <a className="button button-primary" href={data.writeUrl}>Leave a Review <ArrowRight size={17} aria-hidden="true" /></a>}
            </div>
          )}
        </>
      )}
      <details id="google-reviews-privacy" className="review-policy">
        <summary>Google reviews privacy and terms</summary>
        <p>When you view this section, our server requests public reviews from Google Maps. Reviewer photos load directly from Google, and links to reviews and profiles open Google Maps. The <a href="https://policies.google.com/privacy">Google Privacy Policy</a> applies to those Google services.</p>
        <p>Use of the Google Maps features in this section is subject to the <a href="https://www.google.com/intl/en_uk/help/terms_maps/">Google Maps Additional Terms of Service</a> and <a href="https://policies.google.com/terms">Google Terms of Service</a>.</p>
      </details>
    </div>
  );
}
