// Sport ma’lumotlari: sport turlari, demo voqealar va Liniya jadvali (oflayn namunalar).
// events[i] = [sport, musobaqa, 1-jamoa, 2-jamoa, hisob yoki 'VS', G‘1, X, G‘2]
const names = ['Futbol', 'Tennis', 'Basketbol', 'Xokkey', 'Voleybol', 'Stol tennisi', 'Kibersport'];
const sports = [
  'sports_soccer',
  'sports_tennis',
  'sports_basketball',
  'sports_hockey',
  'sports_volleyball',
  'sports_tennis',
  'sports_esports',
];


const events = [
  [
    0,
    'Angliya Chempionati. Premyer liga',
    'Arsenal',
    'Manchester United',
    '2 : 0',
    '1.03',
    '17',
    '39',
  ],
  [0, 'Germaniya Chempionati. Bundesliga', 'Shalke 04', 'Borussiya', 'VS', '2.32', '3.64', '2.88'],
  [2, 'AQSH. Basketbol ligasi', 'Boston', 'Los Angeles', '82 : 79', '1.72', '12', '2.13'],
  [1, 'Tennis. Madrid Open', 'Alkaras', 'Sinner', '2 : 1', '1.81', '', '2.02'],
  [3, 'Kanada. Xokkey ligasi', 'Toronto', 'Monreal', '3 : 2', '1.95', '4.9', '2.56'],
  [4, 'Italiya. Superliga', 'Milano', 'Verona', '1 : 1', '1.74', '', '2.06'],
  [5, 'WTT. Yakkalik', 'Lin', 'Karlsson', '7 : 6', '1.5', '', '2.63'],
  [6, 'CS 2. Chorak final', 'Inner Circle', 'B8', '4 : 1', '1.45', '', '2.632'],
  [6, 'Dota 2. Guruh bosqichi', 'Falcons', 'Spirit', '0 : 1', '2.1', '', '1.67'],
  [0, 'O‘zbekiston. Superliga', 'Paxtakor', 'Nasaf', 'VS', '2.25', '3.1', '3.45'],
  [0, 'Ispaniya. La Liga', 'Madrid', 'Barselona', 'VS', '2.02', '3.9', '3.5'],
  [6, 'League of Legends · Demo', 'Azure', 'Volt', '1 : 0', '1.76', '', '2.21'],
  [6, 'Valorant · Demo', 'Summit', 'Orbit', '8 : 6', '1.64', '', '2.36'],
  [6, 'CS 2. Yarim final', 'Nova Five', 'Iron Wolves', 'VS', '1.88', '', '1.92'],
  [6, 'Dota 2. Pley-off', 'Aurora', 'Nexus', 'VS', '2.05', '', '1.74'],
  [6, 'League of Legends · Qishki liga', 'Crimson', 'Zenith', 'VS', '1.66', '', '2.18'],
];
const ids = events.map((e, i) => i);

const sportOrder = [
  0, 1, 2, 3, 4, 5, 7, 8, 6, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22,
];
names.push(
  'Badminton',
  'Beysbol',
  'Polo',
  'Kriket',
  'Plyaj voleyboli',
  'Snuker',
  'Futzal',
  'AQSh saylovi',
  'Piklbol',
  'RC Car Racing',
  'Rock Paper Scissors',
  'Aeroxokkey',
  'Alternativ tennisi',
  'Altimat',
  'Amerika futboli',
  'Armrestling',
);
sports.push(
  'sports_tennis',
  'sports_baseball',
  'sports_kabaddi',
  'sports_cricket',
  'beach_access',
  'sports',
  'sports_soccer',
  'how_to_vote',
  'sports_tennis',
  'directions_car',
  'pan_tool',
  'sports_hockey',
  'sports_tennis',
  'sports_rugby',
  'sports_football',
  'fitness_center',
);

sports[5] = 'pingpong';

// Liniya voqealari boshlanadigan soat [soat, daqiqa] va “15 daqiqa” kabi filtrlar uchun qolgan daqiqalar.
const kickoffs = { 1: [23, 30], 9: [21, 30], 10: [22, 45], 13: [22, 0], 14: [23, 15], 15: [21, 0] };
const startsIn = { 1: 15, 9: 45, 10: 120, 13: 60, 14: 180, 15: 30 };
// Olov belgisi bilan ko‘rsatiladigan ommabop chempionatlar.
const hotLeagues = [0, 1, 2, 7, 9];

export { names, sports, sportOrder, events, ids, kickoffs, startsIn, hotLeagues };
