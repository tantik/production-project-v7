import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { loadEnv } from './lib/env.js';
import { getManualQueue, getReplies, getSearchArtifacts, getLeads, writeJson } from './lib/store.js';
import { processManualReply } from './crm/reply-intake.js';

loadEnv();

const publicDir = path.join(process.cwd(), 'public');

function sendJson(res, status, obj) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(obj, null, 2));
}

function sendFile(res, filePath, type) {
  res.writeHead(200, { 'Content-Type': type });
  res.end(fs.readFileSync(filePath));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', c => data += c);
    req.on('end', () => {
      try { resolve(data ? JSON.parse(data) : {}); }
      catch (e) { reject(e); }
    });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (req.method === 'GET' && url.pathname === '/') {
    return sendFile(res, path.join(publicDir, 'index.html'), 'text/html; charset=utf-8');
  }
  if (req.method === 'GET' && url.pathname === '/app.js') {
    return sendFile(res, path.join(publicDir, 'app.js'), 'application/javascript; charset=utf-8');
  }
  if (req.method === 'GET' && url.pathname === '/styles.css') {
    return sendFile(res, path.join(publicDir, 'styles.css'), 'text/css; charset=utf-8');
  }

  if (req.method === 'GET' && url.pathname === '/api/manual-queue') {
    return sendJson(res, 200, getManualQueue());
  }
  if (req.method === 'GET' && url.pathname === '/api/replies') {
    return sendJson(res, 200, getReplies());
  }
  if (req.method === 'GET' && url.pathname === '/api/search-artifacts') {
    return sendJson(res, 200, getSearchArtifacts());
  }

  const sentMatch = url.pathname.match(/^\/api\/leads\/([^/]+)\/mark-sent$/);
  if (req.method === 'POST' && sentMatch) {
    const id = sentMatch[1];
    const leads = getLeads();
    const lead = leads.find(x => x.id === id);
    if (!lead) return sendJson(res, 404, { error: 'Lead not found' });
    lead.operatorStatus = 'sent_manual';
    lead.salesStage = 'sent_manual';
    writeJson('leads.json', leads);
    return sendJson(res, 200, { ok: true });
  }

  const suppressMatch = url.pathname.match(/^\/api\/leads\/([^/]+)\/suppress$/);
  if (req.method === 'POST' && suppressMatch) {
    const id = suppressMatch[1];
    const leads = getLeads();
    const lead = leads.find(x => x.id === id);
    if (!lead) return sendJson(res, 404, { error: 'Lead not found' });
    lead.operatorStatus = 'suppressed';
    lead.salesStage = 'suppressed';
    writeJson('leads.json', leads);
    return sendJson(res, 200, { ok: true });
  }

  if (req.method === 'POST' && url.pathname === '/api/replies/manual') {
    try {
      const body = await readBody(req);
      const result = processManualReply(body);
      return sendJson(res, 200, result);
    } catch (e) {
      return sendJson(res, 400, { error: e.message });
    }
  }

  sendJson(res, 404, { error: 'Not found' });
});

server.listen(Number(process.env.PORT || 3000), () => {
  console.log(`✅ dashboard: http://localhost:${Number(process.env.PORT || 3000)}`);
});
