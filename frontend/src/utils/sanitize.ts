/**
 * Strips HTML tags, control characters, and collapses excessive whitespace
 * for safe display and prompt construction across MarketMate AI.
 */
export function sanitizeText(input: string, maxLength = 120): string {
  if (typeof input !== 'string') return '';
  return input
    .replace(/<[^>]*>/g, '')
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

/**
 * Sanitizes email or phone identifier inputs by removing unsafe characters
 * while preserving valid email and Indian +91 mobile characters.
 */
export function sanitizeIdentifier(input: string, maxLength = 100): string {
  if (typeof input !== 'string') return '';
  return input
    .replace(/[<>"'`;\\]/g, '')
    .trim()
    .slice(0, maxLength);
}

/**
 * Sanitizes numeric price/margin inputs into a safe finite range.
 */
export function sanitizePositiveNumber(value: unknown, fallback: number, min = 1, max = 1000000): number {
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.min(max, Math.max(min, Math.round(num)));
}
