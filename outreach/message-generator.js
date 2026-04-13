export function buildFirstMessage(lead) {
  const name = lead.businessName || 'ご担当者様';
  const observation = lead.nicheLabelJa || 'お店';
  if (lead.bestChannel === 'instagram') {
    return `${name}様のInstagramを拝見し、雰囲気づくりがとても丁寧で素敵だと感じました。ご予約導線を今の世界観のままもう少し分かりやすく整えるお手伝いができるかもしれないと思い、ご参考までにご連絡しました。`;
  }
  if (lead.bestChannel === 'website') {
    return `${name}様のWebサイトを拝見し、${observation}としての世界観がとても丁寧だと感じました。ご予約やお問い合わせの導線を、今の雰囲気のままもう少し分かりやすく整えるお手伝いができるかもしれないと思い、ご連絡しました。`;
  }
  if (lead.bestChannel === 'line') {
    return `${name}様のご案内を拝見し、LINEでのご予約導線をより分かりやすく整えるお手伝いができるかもしれないと思い、ご参考までにご連絡しました。`;
  }
  return `${name}様のご案内を拝見し、お客様からのご予約やお問い合わせ導線をやわらかく整えるお手伝いができるかもしれないと思い、ご連絡しました。`;
}

export function buildBackupMessage(lead) {
  const name = lead.businessName || 'ご担当者様';
  return `${name}様、突然のご連絡失礼いたします。今の雰囲気を崩さずに、ご予約導線を少し分かりやすくできる余地があるかもしれないと思い、ご参考までにご連絡しました。`;
}
