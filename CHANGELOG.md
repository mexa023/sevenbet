# O‘zgarishlar tarixi

Versiya — `package.json` dagi `version`, yig‘ilish — Android `versionCode`.

## 1.8 · yig‘ilish 17 — O‘yin tartiblari

Spinbetter’dagi mos o‘yinlarning qoidalari (DEMO bor joyda demo o‘yin, qolganlarida faqat “O‘yin qoidalari” oynasi) o‘rganildi va o‘z o‘yinlarimizning tartibi shunga moslandi. Rasm va bezak o‘zimizniki.

- Oltin tanga: tomonni tanlash → Tashlash; Oddiy va Ikki barobar (davom etish yoki olish) rejimlari.
- Uch stakan: 1 shar ×2.91 yoki 2 shar ×1.45 → Aralashtirish → stakan tanlash.
- Yuqori-past: to‘rt kartadan birini tanlash, Yuqori/Past tugmalarida ehtimolga qarab koeffitsiyent, istalgan payt olish.
- Mina maydoni: 2–24 mina tanlash, O‘yinni boshlash, joriy va keyingi koeffitsiyent, Yutuqni olish.
- Kubik dueli: qizil (siz) va qora (raqib) kubiklar.
- Karta jangi: G‘alaba ×2 va/yoki Durrang ×12; tenglikda Urush ×3 yoki Taslim ×0.5.
- Toj va langar: bir necha belgi, garov teng bo‘linadi.
- Andar Bahar: 1-raund Joker tusi ×3.7 (olish yoki davom etish), 2-raund Andar ×2 / Bahar ×2.1.
- Dvigatel yutuqni aniq koeffitsiyent bo‘yicha hisoblaydi (`kit.finishX`).

## 1.7 · yig‘ilish 16 — O‘yin dizayni

- Yangi 8 o‘yinning muqovalari Gemini bilan matnli tavsif asosida yaratildi (`media/covers2.webp`, 4×2 sprite). Spinbetter rasmlari namuna sifatida ishlatilmadi.
- Har bir o‘yinning o‘z taxtasi: ranglar `data/games.js` → `themes`, taxta orqasida o‘yin muqovasi xira fon sifatida.
- Haqiqiy ko‘rinishdagi kartalar: burchakda qiymat va belgi, yopiq karta naqshli.
- Natija taxta ustida lenta ko‘rinishida (YUTUQ yoki OMADSIZLIK), holat plitasida TABRIKLAYMIZ! yoki YANA BIR BOR URINIB KO‘RING!; pastda garov tugmalari va Play qaytadi.

## 1.6 · yig‘ilish 15 — O‘yinlar

- O‘yin endi o‘yin oldi taxtasining o‘zida o‘ynaladi: sarlavha va demo balans ko‘rinib turadi, taxtada holat, o‘yin maydoni va garov, pastda o‘yin tugmalari; yakunda natija taxtada va katta “Yana o‘ynash” tugmasi.
- 8 ta yangi o‘yin (o‘z nomlari bilan): Oltin tanga, Uch stakan, Yuqori-past, Mina maydoni, Kubik dueli, Karta jangi, Toj va langar, Andar Bahar. Jami 24 ta o‘yin.
- Yangi o‘yinlar `features/games/titles/` da alohida modullar: `init`, `view`, `move`. Dvigatel ularga `kit` yordamchilarini beradi.
- Sinov: yangi o‘yinlarning har biri yakunlanadi, Mina maydonida olish (cash out) tekshiriladi.

## 1.5 · yig‘ilish 14 — Arxitektura

- Marshrutlash: `core/routes.js` xaritasi. Katta `switch` lar (`core/pages.js`, `features/account/pages.js`, `render.js`) bo‘limlar bo‘yicha modullarga bo‘lindi: `account/help`, `inbox`, `access`, `wallet`, `promo`; `sports/pages`, `builder`, `event`; `tickets/pages`, `scanner`; `games/pages`; `settings/pages`; `search/pages`.
- Ma’lumotlar qatlami: `data/sports.js`, `data/games.js`, `data/payments.js`, `data/navigation.js`, `data/app.js`. Funksiyalar ichidagi katalog qiymatlari shu yerga ko‘chirildi.
- Sahifa qoliplari `ui/layout.js` da (`view`, `info`, `listPage`, `entry`).
- Versiyaning yagona manbai `package.json`. Manifest va ilova ichidagi versiya yozuvlari avtomatik yangilanadi (`tools/version.mjs`).
- Amallar zanjiri `core/events.js` da aniq ro‘yxat ko‘rinishida.
- `home`, `menu`, `favorites`, `search` o‘z papkalariga ko‘chirildi.
- Yangi `routes` sinovi barcha 61 sahifani ikkala mavzu va uch tilda ochib tekshiradi. U topgan xato tuzatildi: qoralamasiz ochilgan kupon tuzish sahifasi.
- npm skriptlari: `check`, `build`, `build:test`, `test`, `apk`, `sync-version`, `clean`. `tests/run.py` tanlangan to‘plamlarni ishga tushiradi.
- Voqea sahifasi: market guruhlari (Barcha marketlar, O‘yinchilar, Ommabop), qidiruv, tagiga chizilgan bo‘lim yorliqlari, Liniya voqeasi uchun taymer, yig‘ilgan qo‘shimcha marketlar (Total, Fora, Keyingi gol, Aniq hisob).
- Saralanganlar sarlavhasiga qidiruv tugmasi qo‘shildi.

## 1.4 · yig‘ilish 13 — O‘yin garovi

- O‘yin oldi ekrani: demo balans, “GAROV TIKING” taxtasi, garov, MIN / X2 / X/2 / MAX, garov tanlash, Play.
- Demo garov kamida 3 000 сўм; yakunda ochkoga qarab demo yutuq.

## 1.4 · yig‘ilish 12 — Menyu va profil

- Menyu, profil va Sozlashlar asl ilova bilan solishtirildi; matnlar tuzatildi.
- Betkonstruktor: sport chiplari, Liniya uchrashuvlari, “Jamoaga qo‘shish”, jamlanma.
- Kuponlar skaneri: kod maydoni, Skanerlash va Tekshirish.

## 1.4 · yig‘ilish 11 — Games

- Demo djekpot banneri, Games → Barchasi sahifasi (toifa chiplari, filtr, DEMO/BEST, “Yutuq quyidagicha”, o‘yinlar menyusi), o‘yin yuklanish ekrani.

## 1.4 · yig‘ilish 10 — Kazino va Esports

- Kazino: Promo (turnirlar, sovg‘alar, promo kod), Saralanganlar/Ko‘rildi, My casino bloklari.
- Esports: o‘yin bo‘yicha guruhlangan TOP LIVE va Liniya, Virtual Sport, Turnirlar LIVE va Liniya; uchta kibersport Liniya voqeasi.

## 1.4 · yig‘ilish 9 — Sport, Top va demo to‘ldirish

- Sport: chempionat kartalari, LIVE va Liniya chempionatlari, “Soon” taymeri, Kun ekspressi bloklari.
- Top: Kazino, Games va Esports bloklari.
- Demo hisobni to‘ldirish sahifasi (karta ma’lumoti so‘ralmaydi); balans yetmasa o‘yin to‘ldirishga yo‘naltiradi.

## 1.4 · yig‘ilish 6–8 — Modullar va tarjima

- Kod 44 modulga ajratildi, esbuild yig‘ish va Chrome sinovlari.
- Ingliz va rus tillari, tor ekranlar va klaviatura moslashuvi.

## 1.1–1.4 — Dastlabki versiyalar

- 1.1: Sport, LIVE, Liniya, chempionatlar, mavzular, yuklanish animatsiyasi.
- 1.2: Sevenbet nomi, Games va Kazino, 16 mini-o‘yin.
- 1.3: Profil, menyu, sozlamalar, xavfsizlik.
- 1.4: Saralanganlar, Kupon va Tarix.
