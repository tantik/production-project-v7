import { DEFAULT_LIMITS } from '../config/markets.js';

export function scoreLead(lead) {
  let score = 0;
  if (lead.instagramUrl || lead.instagramHandle) score += 30;
  if (lead.websiteUrl) score += 20;
  if (lead.lineUrl) score += 10;
  if (lead.contactPage || (lead.emails && lead.emails.length)) score += 15;
  if (lead.city) score += 5;
  if (lead.niche) score += 10;
  if (!lead.isChain) score += 10;

  const bestChannel = lead.instagramUrl || lead.instagramHandle
    ? 'instagram'
    : lead.contactPage || lead.websiteUrl
      ? 'website'
      : lead.lineUrl
        ? 'line'
        : (lead.emails && lead.emails.length)
          ? 'email'
          : 'unknown';

  return {
    totalScore: Math.min(score, 100),
    bestChannel,
    qualifies: score >= DEFAULT_LIMITS.minLeadScore
  };
}
