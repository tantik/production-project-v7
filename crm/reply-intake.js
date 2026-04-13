import { getLeads, getReplies, saveReplies, writeJson } from '../lib/store.js';

export function classifyReply(text) {
  const t = (text || '').trim();
  if (!t) return { intent: 'unknown', confidence: 0.1 };
  if (/(詳しく|教えて|どんな|内容|イメージ)/.test(t)) {
    return { intent: 'interested', confidence: 0.88 };
  }
  if (/(今は|忙しい|また今度|タイミング)/.test(t)) {
    return { intent: 'later', confidence: 0.8 };
  }
  if (/(不要|結構です|大丈夫です)/.test(t)) {
    return { intent: 'not_interested', confidence: 0.9 };
  }
  return { intent: 'unclear', confidence: 0.5 };
}

export function nextReplySuggestion(intent) {
  switch (intent) {
    case 'interested':
      return 'ありがとうございます。今のご予約導線を大きく変えずに、DMやサイト導線をもう少し分かりやすく整えるイメージです。必要でしたら、拝見した範囲で2〜3点だけ簡単にお伝えできます。';
    case 'later':
      return '承知しました。お忙しいところ失礼いたしました。もしタイミングが合いましたら、短く分かりやすくご案内できますので、その際はお気軽にお知らせください。';
    case 'not_interested':
      return 'ご返信ありがとうございます。承知いたしました。また何かの機会がありましたら、その際はどうぞよろしくお願いいたします。';
    default:
      return 'ありがとうございます。差し支えない範囲で、現在のご予約導線やお問い合わせ対応について簡単に状況を伺えれば、より合った形でお伝えできます。';
  }
}

export function processManualReply({ leadId, text, channel = 'manual' }) {
  const leads = getLeads();
  const lead = leads.find((x) => x.id === leadId);
  const classification = classifyReply(text);
  const suggestion = nextReplySuggestion(classification.intent);

  const replies = getReplies();
  replies.push({
    id: `reply_${Date.now()}`,
    leadId,
    channel,
    text,
    classification,
    suggestedReply: suggestion,
    createdAt: new Date().toISOString()
  });
  saveReplies(replies);

  if (lead) {
    lead.operatorStatus = 'replied';
    lead.salesStage = classification.intent === 'interested' ? 'qualified' : 'replied';
    writeJson('leads.json', leads);
  }

  return { classification, suggestedReply: suggestion };
}
