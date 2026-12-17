import type { ReactNode } from "react";

/** Phrases the reflection quotes from the entry, e.g. “the way I always do”. */
export function quotedPhrases(reflection: string): string[] {
  const found = new Set<string>();
  const re = /[“"]([^“”"\n]{3,140})[”"]/g;
  let match: RegExpExecArray | null;
  while ((match = re.exec(reflection)) !== null) {
    const phrase = match[1].trim().replace(/[.,;:!?]+$/, "");
    if (phrase.length >= 3) found.add(phrase);
  }
  return Array.from(found);
}

/** Wraps every occurrence of the phrases in `text` in <mark>, ignoring case. */
export function highlightPhrases(text: string, phrases: string[]): ReactNode[] {
  if (phrases.length === 0) return [text];
  const pattern = phrases
    .slice()
    .sort((a, b) => b.length - a.length)
    .map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|");
  // split() with a capture group puts the matches at the odd indexes.
  return text.split(new RegExp("(" + pattern + ")", "gi")).map(function(part, i) {
    return i % 2 === 1 ? <mark key={i}>{part}</mark> : part;
  });
}
