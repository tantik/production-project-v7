import { TARGET_AREAS, TARGET_NICHES } from '../config/markets.js';
import { searchPlacesByText } from '../connectors/google-maps/search.js';
import { generateYahooQueries } from '../connectors/yahoo/search.js';
import { extractWebsiteContacts } from '../connectors/websites/extract.js';
import { makeLeadId, uniqBy } from '../lib/utils.js';
import { upsertLead, saveSearchArtifacts } from '../lib/store.js';

function nicheForKeyword(keyword) {
  return TARGET_NICHES.find((n) => n.keywordsJa.includes(keyword));
}

export async function captureTokyoLeads() {
  const googleApiKey = process.env.GOOGLE_MAPS_API_KEY || '';
  const captures = [];
  const yahooQueries = generateYahooQueries({ niches: TARGET_NICHES, areas: TARGET_AREAS });

  if (googleApiKey) {
    for (const area of TARGET_AREAS) {
      for (const niche of TARGET_NICHES) {
        for (const keyword of niche.keywordsJa.slice(0, 1)) {
          const query = `${area} ${keyword}`;
          try {
            const places = await searchPlacesByText({ apiKey: googleApiKey, textQuery: query, pageSize: 8 });
            for (const p of places) {
              const website = p.websiteUri || '';
              const websiteContacts = website ? await extractWebsiteContacts(website) : {};
              captures.push({
                id: makeLeadId(p.displayName?.text || 'unknown', area, 'google_maps'),
                source: 'google_maps',
                city: area,
                businessName: p.displayName?.text || '',
                niche: niche.key,
                nicheLabelRu: niche.labelRu,
                nicheLabelJa: keyword,
                websiteUrl: website,
                googleMapsUrl: p.googleMapsUri || '',
                instagramUrl: websiteContacts.instagramUrl || '',
                instagramHandle: websiteContacts.instagramUrl ? websiteContacts.instagramUrl.split('/').filter(Boolean).pop() : '',
                lineUrl: websiteContacts.lineUrl || '',
                contactPage: websiteContacts.contactPage || '',
                emails: websiteContacts.emails || [],
                isChain: false,
                salesStage: 'captured'
              });
            }
          } catch {
            // keep going
          }
        }
      }
    }
  }

  if (captures.length === 0) {
    captures.push(
      {
        id: makeLeadId('Nail Salon Sakura', 'Shibuya', 'demo'),
        source: 'demo',
        city: 'Shibuya',
        businessName: 'Nail Salon Sakura',
        niche: 'nail',
        nicheLabelRu: 'Маникюрный салон',
        nicheLabelJa: 'ネイルサロン',
        websiteUrl: 'https://example.com',
        instagramUrl: 'https://instagram.com/nailsakura',
        instagramHandle: 'nailsakura',
        lineUrl: '',
        contactPage: 'https://example.com/contact',
        emails: ['hello@example.com'],
        isChain: false,
        salesStage: 'captured'
      },
      {
        id: makeLeadId('Lash Atelier M', 'Shinjuku', 'demo'),
        source: 'demo',
        city: 'Shinjuku',
        businessName: 'Lash Atelier M',
        niche: 'eyelash',
        nicheLabelRu: 'Салон наращивания ресниц',
        nicheLabelJa: 'まつげサロン',
        websiteUrl: 'https://example.org',
        instagramUrl: 'https://instagram.com/lashatelierm',
        instagramHandle: 'lashatelierm',
        lineUrl: 'https://lin.ee/example',
        contactPage: 'https://example.org/contact',
        emails: ['info@example.org'],
        isChain: false,
        salesStage: 'captured'
      }
    );
  }

  const finalLeads = uniqBy(captures, (x) => `${x.businessName}|${x.city}|${x.websiteUrl}|${x.instagramHandle}`);
  for (const lead of finalLeads) upsertLead(lead);
  saveSearchArtifacts({ yahooQueries, captures: finalLeads });
  return { captures: finalLeads, yahooQueries };
}
