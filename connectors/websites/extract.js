function firstMatch(html, regex) {
  const m = html.match(regex);
  return m ? m[1] : '';
}

export async function extractWebsiteContacts(url) {
  if (!url) return {};
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 manual-lead-bot' } });
    const html = await res.text();
    const emails = [...new Set([...html.matchAll(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi)].map(x => x[0]))].slice(0, 3);
    const instagram = firstMatch(html, /https?:\/\/(?:www\.)?instagram\.com\/[^"'\s<)]+/i);
    const line = firstMatch(html, /https?:\/\/(?:lin\.ee|page\.line\.me)\/[^"'\s<)]+/i);
    const contactPage = firstMatch(html, /href=["']([^"']*(?:contact|お問い合わせ)[^"']*)["']/i);
    return {
      emails,
      instagramUrl: instagram || '',
      lineUrl: line || '',
      contactPage: contactPage ? new URL(contactPage, url).toString() : ''
    };
  } catch {
    return {};
  }
}
