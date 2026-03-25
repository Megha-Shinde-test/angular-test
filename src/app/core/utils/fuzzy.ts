export function normalize(s: string): string {
    return (s ?? '').toLowerCase().trim();
}

/**
 * Fuzzy search is a search technique that finds matches similar to a query,
 * rather than demanding an exact character-for-character match. 
 * Returns a score > 0 if query is a fuzzy subsequence of text.
 * Higher score => better match.
 */
export function fuzzyScore(query: string, text: string): number {
    const q = normalize(query);
    const t = normalize(text);

    if (!q) return 1;
    if (!t) return 0;
    if (t.includes(q)) return 100 + q.length; // strong contains

    // subsequence scoring
    let qi = 0;
    let score = 0;
    let streak = 0;

    for (let i = 0; i < t.length && qi < q.length; i++) {
        if (t[i] === q[qi]) {
            qi++;
            streak++;
            score += 5 + streak; // reward consecutive hits
        } else {
            streak = 0;
            score -= 1;
        }
    }
    return qi === q.length ? Math.max(score, 1) : 0;
}