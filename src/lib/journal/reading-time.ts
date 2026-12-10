import type { ReadingTime } from "./schema";

/** Average adult silent-reading speed used for the estimate. */
export const WORDS_PER_MINUTE = 200;

const WORD_PATTERN = /[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu;

/**
 * Reduce an MDX/Markdown body to the text a reader actually reads: drops
 * ESM lines, JSX/HTML tags, images, link destinations, bare URLs and Markdown
 * punctuation.
 */
export function toReadableText(source: string): string {
  return source
    .replace(/^```.*$/gm, " ") // fence lines (keep the code itself)
    .replace(/^\s*(?:import|export)\s.+$/gm, " ") // ESM lines
    .replace(/<!--[\s\S]*?-->|\{\/\*[\s\S]*?\*\/\}/g, " ") // comments
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ") // images
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1") // links → their text
    .replace(/<\/?[A-Za-z][^>]*>/g, " ") // tags
    .replace(/https?:\/\/\S+/g, " ") // bare URLs
    .replace(/[#>*_`~|\\]/g, " ");
}

export function countWords(source: string): number {
  return toReadableText(source).match(WORD_PATTERN)?.length ?? 0;
}

/**
 * Estimated reading time from the real article body. Rounds up and never
 * returns less than one minute.
 */
export function estimateReadingTime(
  source: string,
  wordsPerMinute: number = WORDS_PER_MINUTE,
): ReadingTime {
  const words = countWords(source);
  return {
    words,
    minutes: Math.max(1, Math.ceil(words / wordsPerMinute)),
  };
}
