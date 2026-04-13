import fs from 'node:fs';
import path from 'node:path';
import { loadEnv } from '../lib/env.js';

loadEnv();

const dataDir = path.join(process.cwd(), 'data');
fs.mkdirSync(dataDir, { recursive: true });

for (const name of ['leads.json', 'manual-send-queue.json', 'replies.json', 'search-artifacts.json']) {
  const file = path.join(dataDir, name);
  if (!fs.existsSync(file)) {
    const value = name === 'search-artifacts.json' ? { yahooQueries: [], captures: [] } : [];
    fs.writeFileSync(file, JSON.stringify(value, null, 2), 'utf8');
  }
}

console.log('✅ init completed');
