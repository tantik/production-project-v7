import { loadEnv } from '../lib/env.js';
import { captureTokyoLeads } from '../capture/capture-manager.js';
import { buildManualQueue } from '../operator/manual-queue.js';

loadEnv();
const result = await captureTokyoLeads();
const queue = buildManualQueue(result.captures);
console.log(`✅ demo seeded: ${queue.length} leads in manual queue`);
