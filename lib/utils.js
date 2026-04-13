import crypto from 'node:crypto';

export function slugify(text = '') {
  return text.toLowerCase().replace(/[^a-z0-9а-яё一-龯ぁ-んァ-ヶ]+/gi, '-').replace(/^-+|-+$/g, '').slice(0, 80);
}

export function makeLeadId(name, city, source = 'capture') {
  const raw = `${source}|${name}|${city}`;
  return 'lead_' + crypto.createHash('sha1').update(raw).digest('hex').slice(0, 12);
}

export function uniqBy(arr, keyFn) {
  const seen = new Set();
  const out = [];
  for (const item of arr) {
    const key = keyFn(item);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(item);
  }
  return out;
}
