export function buildYahooSearchUrl(query) {
  const q = encodeURIComponent(query);
  return `https://search.yahoo.co.jp/search?p=${q}`;
}

export function generateYahooQueries({ niches, areas }) {
  const queries = [];
  for (const area of areas) {
    for (const niche of niches) {
      for (const keyword of niche.keywordsJa) {
        queries.push({
          source: 'yahoo_japan',
          area,
          niche: niche.key,
          query: `${area} ${keyword} Instagram LINE 予約`,
          url: buildYahooSearchUrl(`${area} ${keyword} Instagram LINE 予約`)
        });
      }
    }
  }
  return queries;
}
