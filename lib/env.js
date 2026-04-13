import fs from 'node:fs';
import path from 'node:path';

export function loadEnv(root = process.cwd()) {
  for (const name of ['.env.local', '.env']) {
    const file = path.join(root, name);
    if (!fs.existsSync(file)) continue;
    const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const idx = trimmed.indexOf('=');
      if (idx === -1) continue;
      const key = trimmed.slice(0, idx).trim();
      const value = trimmed.slice(idx + 1).trim();
      if (!(key in process.env)) process.env[key] = value;
    }
  }
}

export function envSummary() {
  return {
    hasOpenAI: Boolean(process.env.OPENAI_API_KEY),
    hasGoogleMaps: Boolean(process.env.GOOGLE_MAPS_API_KEY),
    port: Number(process.env.PORT || 3000),
    maxManualLeadsPerDay: Number(process.env.MAX_MANUAL_LEADS_PER_DAY || 150),
    minLeadScore: Number(process.env.MIN_LEAD_SCORE || 75)
  };
}
