import { buildFirstMessage, buildBackupMessage } from '../outreach/message-generator.js';
import { scoreLead } from '../scoring/score-lead.js';
import { DEFAULT_LIMITS } from '../config/markets.js';
import { saveManualQueue } from '../lib/store.js';

export function buildManualQueue(leads) {
  const queue = leads
    .map((lead) => {
      const scoring = scoreLead(lead);
      return {
        ...lead,
        score: scoring.totalScore,
        bestChannel: scoring.bestChannel,
        qualifies: scoring.qualifies,
        draftMessage: buildFirstMessage({ ...lead, bestChannel: scoring.bestChannel }),
        backupMessage: buildBackupMessage(lead),
        operatorStatus: scoring.qualifies ? 'ready_for_manual_send' : 'skipped_low_score'
      };
    })
    .filter((lead) => lead.qualifies)
    .sort((a, b) => b.score - a.score)
    .slice(0, DEFAULT_LIMITS.maxManualLeadsPerDay);

  saveManualQueue(queue);
  return queue;
}
