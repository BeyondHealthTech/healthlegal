// 医療機関・薬局から、システムを提供している事業者へ送る依頼文のひな形（/clinic-check/#vendor-request）。
// 出所: 厚生労働省「医療機関・薬局におけるサイバーセキュリティ対策チェックリストマニュアル」令和8年6月
//       Ⅰ-1〜3（事業者ごとの送付・回収、「いいえ」の目標日、「対象外」の責任分界）、Ⅱ-2-②（外部接続点の通知）、Ⅱ-2-③（MDS/SDS の回収）。

export const VENDOR_FORM_URL = 'https://www.mhlw.go.jp/content/10808000/001716188.xlsx'
export const VENDOR_GUIDE_URL = 'https://healthlegal.beyondht.jp/articles/vendor-checklist-r8-answer-guide/'

export const VENDOR_REQUEST_SUBJECT =
  'サイバーセキュリティ対策チェックリスト（事業者確認用）のご記入と MDS/SDS ご提出のお願い'

export function vendorRequestBody({ facilityName, includeGuide }: { facilityName: string; includeGuide: boolean }) {
  const facility = facilityName.trim() || '【施設名】'
  const lines = [
    '【事業者名】 ご担当者様',
    '',
    `いつもお世話になっております。${facility}の【担当者名】です。`,
    '',
    '厚生労働省「医療機関・薬局におけるサイバーセキュリティ対策チェックリスト（令和8年6月）」にもとづく点検のため、ご提供いただいている下記のシステムについて、次の3点をお願いいたします。',
    '',
    '対象のシステム: 【システム名】',
    'ご返送の期限: 【　月　日】',
    '',
    '1. 「事業者確認用」チェックリストのご記入',
    '　様式（厚生労働省・Excel）: ' + VENDOR_FORM_URL,
    '　・事業者名と、すべての項目の確認日・回答をご記入ください。',
    '　・「いいえ」の項目は、令和8年度中の対応目標日をご記入ください。',
    '　・「対象外」の項目は、契約上の根拠と、当方で対応が必要な内容を備考欄にご記入ください。内容を確認し、認識に違いがあればご相談いたします。',
    '',
    '2. 医療情報セキュリティ開示書（MDS/SDS）のご提出',
    '',
    '3. リモートメンテナンス（保守）に使う機器の有無と、外部接続点のご連絡',
    '　・詳細の送付方法にご指定があれば、お知らせください。',
    '',
    '当方との間に運用・管理・保守に関する契約が無い場合は、その旨をお知らせください。',
  ]
  if (includeGuide) {
    lines.push('', '参考: 事業者確認用の答え方の解説（HealthLegal）', VENDOR_GUIDE_URL)
  }
  lines.push('', 'お手数をおかけしますが、よろしくお願いいたします。')
  return lines.join('\n')
}
