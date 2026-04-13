async function api(path, options = {}) {
  const res = await fetch(path, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

function escapeHtml(text = '') {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

async function load() {
  const [queue, replies, artifacts] = await Promise.all([
    api('/api/manual-queue'),
    api('/api/replies'),
    api('/api/search-artifacts')
  ]);

  document.getElementById('stats').innerHTML = `
    <div>Лидов на ручную отправку: <b>${queue.length}</b></div>
    <div>Ответов клиентов: <b>${replies.length}</b></div>
    <div>Yahoo запросов: <b>${(artifacts.yahooQueries || []).length}</b></div>
  `;

  document.getElementById('queue').innerHTML = queue.map((lead) => `
    <div class="card">
      <div class="head">
        <div>
          <div class="title">${escapeHtml(lead.businessName)}</div>
          <div class="meta">${escapeHtml(lead.city)} · ${escapeHtml(lead.nicheLabelRu || '')} · score ${lead.score}</div>
        </div>
        <div class="badge">${escapeHtml(lead.bestChannel)}</div>
      </div>

      <div class="links">
        ${lead.instagramUrl ? `<a target="_blank" href="${lead.instagramUrl}">Открыть Instagram</a>` : ''}
        ${lead.websiteUrl ? `<a target="_blank" href="${lead.websiteUrl}">Открыть сайт</a>` : ''}
        ${lead.contactPage ? `<a target="_blank" href="${lead.contactPage}">Форма контакта</a>` : ''}
        ${lead.lineUrl ? `<a target="_blank" href="${lead.lineUrl}">LINE</a>` : ''}
      </div>

      <textarea readonly id="msg-${lead.id}">${lead.draftMessage || ''}</textarea>
      <div class="buttons">
        <button onclick="copyMessage('${lead.id}')">Скопировать сообщение</button>
        <button onclick="markSent('${lead.id}')">Отметить: отправил</button>
        <button onclick="suppressLead('${lead.id}')">Не писать</button>
      </div>

      <div class="replyBox">
        <label>Если клиент ответил — вставь сюда ответ:</label>
        <textarea id="reply-${lead.id}" placeholder="Вставь ответ клиента"></textarea>
        <button onclick="processReply('${lead.id}')">Обработать ответ</button>
        <div id="reply-result-${lead.id}" class="replyResult"></div>
      </div>
    </div>
  `).join('');

  document.getElementById('yahoo').innerHTML = (artifacts.yahooQueries || []).slice(0, 30).map((item) => `
    <div class="yrow">
      <div>${escapeHtml(item.area)} · ${escapeHtml(item.niche)} · ${escapeHtml(item.query)}</div>
      <a target="_blank" href="${item.url}">Открыть Yahoo! Japan</a>
    </div>
  `).join('');
}

window.copyMessage = async function(id) {
  const el = document.getElementById(`msg-${id}`);
  await navigator.clipboard.writeText(el.value);
  alert('Сообщение скопировано');
};

window.markSent = async function(id) {
  await api(`/api/leads/${id}/mark-sent`, { method: 'POST' });
  alert('Лид отмечен как отправленный');
  load();
};

window.suppressLead = async function(id) {
  await api(`/api/leads/${id}/suppress`, { method: 'POST' });
  alert('Лид помечен как "не писать"');
  load();
};

window.processReply = async function(id) {
  const text = document.getElementById(`reply-${id}`).value.trim();
  if (!text) return alert('Сначала вставь ответ клиента');
  const result = await api('/api/replies/manual', {
    method: 'POST',
    body: JSON.stringify({ leadId: id, text })
  });
  document.getElementById(`reply-result-${id}`).innerHTML = `
    <div><b>Классификация:</b> ${escapeHtml(result.classification.intent)}</div>
    <div><b>Предлагаемый ответ:</b></div>
    <textarea readonly>${escapeHtml(result.suggestedReply)}</textarea>
  `;
};

load().catch((e) => {
  document.getElementById('queue').innerHTML = `<pre>${escapeHtml(e.message)}</pre>`;
});
