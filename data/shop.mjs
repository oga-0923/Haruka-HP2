// お店の基本情報と公開設定。変更したら `node build.mjs` を実行する。
export const shop = {
  tel: '0538-44-4478',
  lunch: ['11:00', '14:30'],
  dinner: ['17:30', '22:00'],
  mapQuery: '静岡県袋井市大門14-10 インドカレー ハルカ',
  payments: ['PayPay', '楽天ペイ', 'd払い', 'au PAY', 'VISA', 'Mastercard', 'American Express'],
  anjoTel: '0566-74-4626',
  anjoUrl: 'https://www.indiacurry-haruka.com/',
};
export const site = {
  baseUrl: 'https://oga-0923.github.io/Haruka-HP2/',     // 公開URLが決まったら入れる（例 'https://example.com/'）。hreflang・canonical・SNS画像に使う
  noindex: true,   // 提案段階なので検索に出さない。正式公開のときに false にする
};
// お知らせ: [日付, data/i18n.mjs のキー, 表示終了日（この日まで表示。なければ null）]
export const news = [['2026.11.19', 'n1', '2026-12-31'], ['2026.07.08', 'n2', null], ['2026.05.05', 'n3', null]];
