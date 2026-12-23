// Games va Kazino katalogi: o‘yinlar, studiyalar, guruhlar, qoidalar va promo turnirlar.
const games = [
  'Lucky Seven',
  'Yashin',
  'Sky Basket',
  'Oltin qirol',
  'Kristall',
  'Orbita',
  'Zumrad ajdar',
  'Yulduzlar',
  'Sherlar taxti',
  'Cherry Trio',
  'Royal Spin',
  'Juft kubik',
  'Qora 21',
  'Marlin',
  'Sirli sandiq',
  'Nil lochini',
];
const studios = [
  'Polar Play',
  'NOVA',
  'Sahro',
  'Volt Pixel',
  'Summit',
  'Arc One',
  'Tropic',
  'Lumen',
  'Zar Studio',
  'Jetline',
  'Orbit',
  'Karat',
];
const studioOf = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 0, 6, 3, 2];
const groups = [
  ['Slotlar', [9, 8, 15, 7, 3, 4]],
  ['Narvon', [14, 3, 6, 4, 13]],
  ['Suyaklar', [11, 0, 10, 14]],
  ['Kartali', [12, 4, 6, 15]],
  ['Lotoreyalar', [7, 5, 0, 11, 9]],
  ['Boshqa o‘yinlar', [1, 2, 13, 10, 14, 5]],
  ['Slotlar. Mashhurlar', [5, 9, 8, 15, 4, 3]],
  ['Layv kazino. Mashhurlar', [10, 12, 11, 0, 7]],
  ['Tavsiya etilganlar', [8, 15, 14, 6, 0, 4]],
  ['Barcha o‘yinlar', games.map((_, i) => i)],
  ['Bingo', [7, 0, 15]],
  ['TV o‘yinlar', [1, 6, 7]],
  ['Virtual sportlar', [2, 13, 5]],
  ['Scratch cards', [14, 4, 3]],
  ['Krash-o‘yinlar', [5, 1, 13]],
  ['Keno', [15, 7, 0]],
  ['Ov va baliq ovlash', [13, 6, 8]],
  ['Karta o‘yinlari', [12, 4, 11]],
  ['Mahoratli o‘yinlar', [2, 1, 13, 6, 3]],
];
const cats = [0, 7, 10, 11, 12, 13, 14, 15, 16, 17, 18];
const categoryNames = [
  'Slotlar',
  'Live kazino',
  'Bingo',
  'TV o‘yinlar',
  'Virtual sportlar',
  'Scratch cards',
  'Krash-o‘yinlar',
  'Keno',
  'Ov va baliq ovlash',
  'Karta o‘yinlari',
  'Mahoratli o‘yinlar',
];
const catIcons = [
  'casino',
  'style',
  'grid_view',
  'live_tv',
  'sports_soccer',
  'confirmation_number',
  'rocket_launch',
  'blur_circular',
  'phishing',
  'style',
  'lightbulb',
];
const hubNames = ['Promo', 'Saralanganlar', 'My casino', 'Provayderlar', 'Kategoriyalar'];
const hubIcons = ['confirmation_number', 'star', 'style', 'wallet', 'grid_view'];

// O‘yin qoidalari (games[] bilan bir xil tartibda).
const rules = [
  'G‘ildirakni aylantiring. Yuqoridagi ko‘rsatkich to‘xtagan bo‘lakdagi ochkoni olasiz.',
  'Yashin yonganda darhol bosing. Qancha tez bossangiz, shuncha ko‘p ochko beriladi.',
  'To‘p yashil hududga kirganda oting. Uchta urinish bor.',
  'To‘rtta qatordan yuqoriga chiqing. Har qatorda bitta xavfli tosh bor. Istalgan qadamda ochkoni saqlang.',
  'Bir xil kristallarni juftlab oching. Kamroq urinish bilan ko‘proq ochko oling.',
  'Raketa uchayotganda ochko ortadi. Yoqilg‘i tugashidan oldin qo‘nish tugmasini bosing.',
  'Ajdar yoritgan ranglarni eslab qoling va xuddi shu ketma-ketlikda bosing.',
  'Yulduzni tuting. Har bir to‘g‘ri tanlovdan so‘ng yulduz yangi joyga o‘tadi. 10 soniya vaqt bor.',
  'Uch g‘altakni harakatga keltiring. Bir xil ikki yoki uch belgi ochko beradi.',
  'Har bir ustunni alohida to‘xtating. Ikki yoki uchta bir xil meva yig‘ing.',
  'Rang tanlang. G‘ildirak siz tanlagan rangda to‘xtasa ochko olasiz.',
  'Ikki kubik yig‘indisini taxmin qiling. 7 dan kichik, aynan 7 yoki 7 dan katta.',
  '21 ga yaqinlashing. Qo‘shimcha karta oling yoki to‘xtang. 21 dan oshmang. Tuz 1 yoki 11 bo‘ladi.',
  'Baliq qarmoq ostiga kelganida tuting. Besh urinishda imkon qadar ko‘p baliq tuting.',
  'Uchta sandiqda kalit bor. Xavfli sandiqni ochishdan oldin ochkolarni oling.',
  '1 dan 16 gacha to‘rtta son tanlang. Tasodifiy olti sondan mos kelgan har biri uchun 25 ochko oling.',
];

// Games → Barchasi kartalari: “Yutuq quyidagicha” ko‘paytuvchisi va BEST belgisi.
const winUp = [252, 3080, 2551, 2000, 100, 3000, 2000, 252, 800, 1500, 500, 36, 21, 1000, 5000, 250];
const best = [3, 4, 8, 12, 15];

// Promo sahifasidagi turnirlar: [muqova, sovrin, nom, boshlanish (kun), davomiylik (kun), bosqichli].
const tours = [
  [13, '120 000 ochko', 'Omad uchun kurash', -9, 11, true],
  [9, '50 000 ochko', 'Baxtli soatlar', -2, 3, false],
  [5, '75 000 ochko', 'Yulduzli hafta', -1, 7, true],
];

export {
  games,
  studios,
  studioOf,
  groups,
  cats,
  categoryNames,
  catIcons,
  hubNames,
  hubIcons,
  rules,
  winUp,
  best,
  tours,
};
