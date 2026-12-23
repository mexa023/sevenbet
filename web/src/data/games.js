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
  'Oltin tanga',
  'Uch stakan',
  'Yuqori-past',
  'Mina maydoni',
  'Kubik dueli',
  'Karta jangi',
  'Toj va langar',
  'Andar Bahar',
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
const studioOf = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 0, 6, 3, 2, 9, 1, 5, 10, 8, 0, 7, 11];
const groups = [
  ['Slotlar', [9, 8, 15, 7, 3, 4]],
  ['Narvon', [19, 14, 3, 18, 6, 4, 13]],
  ['Suyaklar', [20, 11, 22, 0, 10, 14]],
  ['Kartali', [21, 12, 23, 18, 4, 6, 15]],
  ['Lotoreyalar', [7, 16, 5, 0, 11, 9]],
  ['Boshqa o‘yinlar', [17, 1, 16, 2, 19, 13, 10, 14, 5]],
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
  ['Karta o‘yinlari', [12, 21, 23, 4, 11]],
  ['Mahoratli o‘yinlar', [2, 19, 1, 13, 6, 3]],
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
  'Tomonni tanlang — Toj yoki Raqam — va “Tashlash”ni bosing. To‘g‘ri tanlov 1.96 barobar. “Ikki barobar” rejimida yutgandan keyin davom etish yoki yutuqni olish mumkin.',
  'Sharlar sonini tanlang: 1 shar — 2.91, 2 shar — 1.45 barobar. Stakanlar aralashtiriladi, keyin shar qaysi stakan ostida ekanini toping.',
  'To‘rt kartadan birini tanlang va keyingi karta yuqori yoki past bo‘lishini toping. Koeffitsiyent tugmada ko‘rsatiladi. Yutuqni istalgan payt oling, xato qilsangiz yutuq kuyadi.',
  'Minalar sonini 2 dan 24 gacha tanlang va o‘yinni boshlang. Kristallarni oching: minalar ko‘p bo‘lsa koeffitsiyent tez o‘sadi. Mina chiqsa garov yutqaziladi.',
  'Qizil kubiklar sizniki, qora kubiklar raqibniki. Yig‘indisi katta bo‘lgan yutadi (1.96 barobar), durangda garov qaytadi.',
  'G‘alaba va/yoki Durrangga garov tiking. G‘alaba 2 barobar. Kartalar teng chiqsa Urush (yutsangiz 3 barobar) yoki Taslim (0.5) tanlanadi. Durrang 12 barobar.',
  'Bir yoki bir nechta belgini tanlang, garov ular orasida teng bo‘linadi. Belgi bitta, ikkita yoki uchta kubikda chiqsa 2, 3 yoki 4 barobar qaytadi.',
  '1-raundda Joker tusini toping (3.7 barobar) yoki o‘tkazib yuboring. 2-raundda Joker bilan bir xil qiymatli karta Andar (2) yoki Bahar (2.1) tomoniga birinchi tushishini toping.',
];

// Games → Barchasi kartalari: “Yutuq quyidagicha” ko‘paytuvchisi va BEST belgisi.
const winUp = [
  252, 3080, 2551, 2000, 100, 3000, 2000, 252, 800, 1500, 500, 36, 21, 1000, 5000, 250, 2, 3, 30, 24, 2, 8, 4, 2,
];
const best = [3, 4, 8, 12, 15, 19, 22];

// O‘yin taxtasi ranglari [yorug‘, to‘q] — har bir o‘yin o‘z muqovasiga mos.
const themes = [
  ['#1f8a7a', '#08332f'],
  ['#6a2bbd', '#170a33'],
  ['#1f5fbf', '#081a3a'],
  ['#b7791f', '#3a1f05'],
  ['#3aa0d8', '#0a2840'],
  ['#3b2a8f', '#0b0825'],
  ['#1f9a5a', '#062a17'],
  ['#7a2fb0', '#1d0833'],
  ['#c4661c', '#3a1606'],
  ['#c2185b', '#3a0418'],
  ['#2e7d32', '#0b2a0d'],
  ['#b71c1c', '#360707'],
  ['#1e4f8f', '#0a1630'],
  ['#0f7fb0', '#052a3d'],
  ['#8e44ad', '#260a33'],
  ['#c79a2e', '#3a2a05'],
  ['#7b3fbf', '#22093a'],
  ['#138a7d', '#05302b'],
  ['#1a5fd0', '#071d45'],
  ['#178a4a', '#05301a'],
  ['#b3261e', '#3a0806'],
  ['#5b2bb5', '#170a3a'],
  ['#1d3f8f', '#08142e'],
  ['#b0233a', '#3a0710'],
];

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
  themes,
};
