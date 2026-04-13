import fs from 'node:fs';
import path from 'node:path';
import { getManualQueue } from '../lib/store.js';

const queue = getManualQueue();
const headers = ['id','businessName','city','nicheLabelRu','score','bestChannel','instagramUrl','websiteUrl','lineUrl','email','draftMessage'];
const rows = [headers.join(',')];

for (const lead of queue) {
  const values = [
    lead.id,
    lead.businessName,
    lead.city,
    lead.nicheLabelRu,
    lead.score,
    lead.bestChannel,
    lead.instagramUrl || '',
    lead.websiteUrl || '',
    lead.lineUrl || '',
    (lead.emails && lead.emails[0]) || '',
    (lead.draftMessage || '').replace(/"/g, '""')
  ].map(v => `"${String(v ?? '')}"`);
  rows.push(values.join(','));
}
const out = path.join(process.cwd(), 'data', 'manual-send-queue.csv');
fs.writeFileSync(out, rows.join('\n'), 'utf8');
console.log(`✅ exported: ${out}`);
