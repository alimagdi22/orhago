export interface HotelReview {
  score: number;
  count: number;
  label: string;
}

const SCORE_KEYS = ['ReviewScore', 'reviewScore', 'GuestRating', 'guestRating', 'Rating', 'rating'];
const COUNT_KEYS = ['ReviewCount', 'reviewCount', 'ReviewsCount', 'reviewsCount', 'NumberOfReviews'];
const ORIGINAL_PRICE_KEYS = ['OriginalPrice', 'originalPrice', 'OriginalSellPrice', 'BeforeDiscountPrice', 'OldPrice'];

function firstNumber(source: unknown, keys: string[]): number {
  if (!source || typeof source !== 'object') return 0;
  const record = source as Record<string, unknown>;
  for (const key of keys) {
    const value = Number(record[key]);
    if (Number.isFinite(value) && value > 0) return value;
  }
  return 0;
}

export function reviewLabel(score: number): string {
  if (score >= 9.3) return 'Exceptional';
  if (score >= 9) return 'Excellent';
  if (score >= 8) return 'Very good';
  if (score >= 7) return 'Good';
  return 'Review score';
}

export function getHotelReview(source: unknown): HotelReview | null {
  const score = firstNumber(source, SCORE_KEYS);
  if (!score) return null;
  return { score, count: firstNumber(source, COUNT_KEYS), label: reviewLabel(score) };
}

export function getOriginalPrice(source: unknown, currentPrice: number): number {
  const original = firstNumber(source, ORIGINAL_PRICE_KEYS);
  return original > currentPrice ? original : 0;
}
