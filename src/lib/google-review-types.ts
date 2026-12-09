export type GoogleReview = {
  author: string;
  authorUrl: string | null;
  photoUrl: string | null;
  rating: number;
  text: string | null;
  language: string | null;
  publishedAt: string | null;
  sourceUrl: string;
};

export type GoogleReviews = {
  rating: number | null;
  count: number;
  reviews: GoogleReview[];
  readUrl: string | null;
  writeUrl: string | null;
};
