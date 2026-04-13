import fs from 'node:fs';
import path from 'node:path';

const dataDir = path.join(process.cwd(), 'data');

function ensureDir() {
  fs.mkdirSync(dataDir, { recursive: true });
}

function file(name) {
  ensureDir();
  return path.join(dataDir, name);
}

export function readJson(name, fallback) {
  const f = file(name);
  if (!fs.existsSync(f)) return structuredClone(fallback);
  try {
    return JSON.parse(fs.readFileSync(f, 'utf8'));
  } catch {
    return structuredClone(fallback);
  }
}

export function writeJson(name, value) {
  const f = file(name);
  fs.writeFileSync(f, JSON.stringify(value, null, 2), 'utf8');
}

export function upsertLead(lead) {
  const leads = readJson('leads.json', []);
  const idx = leads.findIndex(x => x.id === lead.id);
  if (idx >= 0) leads[idx] = { ...leads[idx], ...lead, updatedAt: new Date().toISOString() };
  else leads.push({ ...lead, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
  writeJson('leads.json', leads);
  return lead;
}

export function getLeads() {
  return readJson('leads.json', []);
}

export function saveManualQueue(queue) {
  writeJson('manual-send-queue.json', queue);
}

export function getManualQueue() {
  return readJson('manual-send-queue.json', []);
}

export function saveReplies(replies) {
  writeJson('replies.json', replies);
}

export function getReplies() {
  return readJson('replies.json', []);
}

export function saveSearchArtifacts(obj) {
  writeJson('search-artifacts.json', obj);
}

export function getSearchArtifacts() {
  return readJson('search-artifacts.json', { yahooQueries: [], captures: [] });
}
