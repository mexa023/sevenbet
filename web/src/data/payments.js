// Demo to‘lov usullari: faqat nom va belgi, hech qanday to‘lov ma’lumoti olinmaydi.
const payMethods = [
  [
    'BANK KARTALARI',
    [
      ['credit_card', 'Xalqaro karta'],
      ['credit_card', 'Mahalliy karta'],
      ['bolt', 'Tezkor o‘tkazma'],
    ],
  ],
  [
    'ELEKTRON HAMYONLAR',
    [
      ['qr_code_2', 'QR to‘lov'],
      ['account_balance_wallet', 'Elektron hamyon'],
      ['smartphone', 'Mobil hamyon'],
    ],
  ],
  [
    'KRIPTOVALYUTALAR',
    [
      ['currency_bitcoin', 'Bitcoin'],
      ['toll', 'USDT'],
      ['diamond', 'Ethereum'],
      ['token', 'Litecoin'],
    ],
  ],
];
const depositAmounts = [10000, 50000, 100000, 500000];

export { payMethods, depositAmounts };
