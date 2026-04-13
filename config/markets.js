export const TARGET_NICHES = [
  { key: 'nail', labelRu: 'Маникюрный салон', keywordsJa: ['ネイルサロン', 'ネイル'] },
  { key: 'eyelash', labelRu: 'Салон наращивания ресниц', keywordsJa: ['まつげサロン', 'アイラッシュサロン', 'まつエク'] },
  { key: 'esthetic', labelRu: 'Косметологический салон', keywordsJa: ['エステサロン', 'フェイシャルサロン'] },
  { key: 'beauty_clinic', labelRu: 'Небольшая клиника красоты', keywordsJa: ['美容クリニック', '美容皮膚科'] },
  { key: 'hair', labelRu: 'Парикмахерская', keywordsJa: ['美容室', 'ヘアサロン'] }
];

export const TARGET_AREAS = [
  'Tokyo',
  'Shibuya',
  'Shinjuku',
  'Ikebukuro',
  'Yokohama'
];

export const DEFAULT_LIMITS = {
  maxManualLeadsPerDay: Number(process.env.MAX_MANUAL_LEADS_PER_DAY || 150),
  minLeadScore: Number(process.env.MIN_LEAD_SCORE || 75)
};
