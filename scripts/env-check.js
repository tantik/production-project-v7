import { loadEnv, envSummary } from '../lib/env.js';
loadEnv();
console.log(JSON.stringify(envSummary(), null, 2));
