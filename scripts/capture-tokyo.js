import { loadEnv } from '../lib/env.js';
import { captureTokyoLeads } from '../capture/capture-manager.js';
import { buildManualQueue } from '../operator/manual-queue.js';

loadEnv();

const result = await captureTokyoLeads();
const queue = buildManualQueue(result.captures);

console.log('=== CAPTURED LEADS ===');
console.log(JSON.stringify(result.captures.slice(0, 10), null, 2));
console.log('=== YAHOO QUERIES ===');
console.log(JSON.stringify(result.yahooQueries.slice(0, 10), null, 2));
console.log('=== MANUAL QUEUE ===');
console.log(JSON.stringify(queue.slice(0, 10), null, 2));
