# Sevenbet arxitekturasi

Sevenbet — Android WebView ichida ishlaydigan oflayn demo. Ilova bitta HTML sahifadan iborat. Tashqi kutubxona va server yo‘q. Barcha holat qurilmadagi `localStorage` da saqlanadi.

## Qatlamlar

```
web/src/
├── main.js           Kirish nuqtasi: hodisalar, tarjima kuzatuvchisi, ochilish animatsiyasi
├── core/             Holat, marshrutlash, chizish, amallar, tarjima
├── data/             Faqat ma’lumot: katalog, lug‘at, mavzu ranglari, versiya
├── ui/               Umumiy interfeys bo‘laklari va sahifa qoliplari
└── features/         Bo‘limlar: har biri o‘z sahifalari, amallari va uslublari bilan
```

Bog‘lanish yo‘nalishi bir tomonlama:

```
main.js → core → features → ui → data
                     ↘ core/storage, core/session (holat)
```

- `data/` hech narsani import qilmaydi (`lexicon.js` ham, `theme.js` ham).
- `ui/` faqat `data/` va holat modullariga (`core/session.js`, `core/storage.js`) tayanadi. Yagona istisno — `ui/splash.js`: ochilish animatsiyasidan keyin `render()` ni chaqiradi.
- `features/` bir-birining kichik bo‘laklaridan foydalanishi mumkin (masalan, `sports/cards.js` dagi voqea kartasi), lekin aylanma bog‘lanish taqiqlangan. `npm run check` buni tekshiradi (`0 cycles`).

## Sahifa shartnomasi

Har bir sahifa funksiyasi uchlik qaytaradi:

```js
[header, body, footer]
// header — <header> ichidagi HTML
// body   — <main> ichidagi HTML
// footer — true bo‘lsa asosiy pastki menyu, false bo‘lsa menyusiz
```

Tayyor qoliplar `ui/layout.js` da:

| Qolip | Vazifa |
|---|---|
| `view(t, body, right, footer)` | Sarlavha (orqaga tugmasi bilan) va tana |
| `info(t, body, right)` | `view` + panel ichidagi guruhlar |
| `listPage(t, rows, footer)` | Belgili qatorlar ro‘yxati |
| `entry(a, icon, t, d)` | O‘q belgili bitta qator |

## Marshrutlash

`core/routes.js` — sahifa nomidan funksiyaga xarita. Har bir bo‘lim o‘z xaritasini `pages.js` orqali eksport qiladi:

| Bo‘lim | Fayl | Sahifalar |
|---|---|---|
| Bosh sahifa | `features/home/home.js` | `home` (Top, Sport, Esports, Kazino, Games yorliqlari) |
| Sport | `features/sports/pages.js` | `event`, `list`, `leagueView`, `filter`, `builder`, `stream`, `results`, `selectedSport`, `daily`, `localSport` |
| Kupon | `features/tickets/pages.js` | `coupon`, `saved`, `compose`, `history`, `stats`, `scanner` |
| Games va Kazino | `features/games/pages.js` | `media`, `hall`, `browse`, `gamesHub` |
| Akkaunt | `features/account/pages.js` | yordam, xabarlar, xavfsizlik, hamyon, promo, `profile` |
| Sozlamalar | `features/settings/pages.js` | `settings`, `appearance`, `layout`, `bet`, `format`, `push`, `sounds`, `mail`, `widget`, `markets`, `version` |
| Boshqalar | `features/favorites`, `features/menu`, `features/search` | `fav`, `menu`, `search` |

Yangi sahifa qo‘shish:

1. Bo‘lim papkasida sahifa funksiyasini yozing va uni bo‘limning `pages.js` xaritasiga qo‘shing.
2. Unga `data-act="sahifa_nomi"` tugmasi bilan o‘ting. Umumiy ishlovchi noma’lum amalni `nav(nom)` deb qabul qiladi.
3. `tests/routes.py` yangi sahifani avtomatik tekshiradi: ikkala mavzu va uch tilda xatosiz ochilishi kerak.

`core/render.js` sahifani chizadi, aylantirish joyini saqlaydi va pastki menyuni tanlaydi: Kazino (`hall`) va Games (`gamesHub`) sahifalarining o‘z menyusi bor.

## Amallar

Tugmalar `data-act="nom:x:y:z"` bilan belgilanadi. `core/events.js` bitta `click` ishlovchisi orqali amalni quyidagi tartibda uzatadi:

1. `features/tickets/actions.js` — kupon, tarix, kupon tuzish
2. `features/account/actions.js` — hamyon, profil, xavfsizlik, Betkonstruktor, skaner
3. `features/games/actions.js` — o‘yin, garov, Games va Kazino sahifalari
4. `core/events.js` dagi `actions()` — sozlamalar va umumiy amallar
5. `handleClick` ichidagi switch — navigatsiya, saralash, koeffitsiyent tanlash, aks holda `nav(nom)`

Ishlovchi amalni bajarsa `true` qaytaradi va zanjir to‘xtaydi.

## Holat va saqlash

| Modul | Vazifa |
|---|---|
| `core/storage.js` | Doimiy holat `db` (`localStorage['soib1']`). Eski profillar uchun yangi maydonlar `??=` bilan qo‘shiladi |
| `core/session.js` | Vaqtinchalik holat: joriy sahifa, argument, bo‘lim, qidiruv, ochiq guruhlar |
| `core/navigation.js` | `nav()` va `back()`; orqaga qaytish uchun `session.trail` stekini yuritadi |

`db` dagi asosiy maydonlar:

| Maydon | Mazmun |
|---|---|
| `pref` | Sozlamalar: til, koeffitsiyent formati, garov miqdori (`stake`), bildirishnomalar |
| `coupon`, `history`, `amount` | Joriy kupon, kuponlar tarixi, kupon miqdori |
| `fav`, `alerts`, `watched`, `leagues`, `media`, `seen` | Saralanganlar, kuzatuvlar, ko‘rilganlar |
| `account` | Demo hisob: `funds` (demo balans), `ledger`, `profile`, `notes`, `log` |
| `arcade` | O‘yin ochkolari, rekordlar, so‘nggi natijalar |
| `builder` | Betkonstruktor jamoalari |

Telefondagi mavjud ma’lumot yo‘qolmasligi uchun kalit nomi (`soib1`) va eski maydonlar o‘zgartirilmaydi.

## Ma’lumotlar

| Fayl | Mazmun |
|---|---|
| `data/sports.js` | Sport turlari, demo voqealar, Liniya boshlanish vaqtlari, ommabop chempionatlar |
| `data/games.js` | 24 ta o‘yin, studiyalar, guruhlar, qoidalar, turnirlar, “Yutuq quyidagicha” ko‘paytuvchilari |
| `data/payments.js` | Demo to‘lov usullari (faqat nom va belgi) va to‘ldirish summalari |
| `data/navigation.js` | Yuqori yorliqlar va pastki menyu |
| `data/lexicon.js` | O‘zbek → ingliz/rus lug‘ati va sonli qoliplar |
| `data/theme.js` | Och va qora mavzu ranglari |
| `data/app.js` | Nom va versiya (yig‘ishda `package.json` dan) |

## Tarjima

Interfeys o‘zbekcha yoziladi. `core/i18n.js` DOM o‘zgarishlarini kuzatadi va matn tugunlarini `data/lexicon.js` bo‘yicha ingliz yoki rus tiliga almashtiradi. `" · "`, `". "`, `" – "`, `", "` bilan ajratilgan qismlar alohida tarjima qilinadi. Sonli matnlar uchun `patterns` ro‘yxatiga qolip qo‘shing. Kupon va tarixda kanonik o‘zbekcha matn saqlanadi, shuning uchun til almashganda yozuvlar buzilmaydi.

Yangi matn qo‘shganda lug‘atga ham qator qo‘shing. `tests/i18n.py` ingliz va rus rejimida o‘zbekcha belgilar qolmaganini tekshiradi.

## O‘yinlar

`features/games/engine.js` o‘yin jarayonini boshqaradi: garovni yechadi, o‘yin taxtasini chizadi, natija va yutuqni hisoblaydi. Birinchi 16 o‘yin dvigatel ichida, yangilari `features/games/titles/` da alohida modul sifatida yoziladi:

```js
export default {
  init(g, k) {},              // boshlang‘ich holat
  view(g, k) {                 // { info, board, controls } — HTML bo‘laklari
    return { info: '…', board: '…', controls: k.button(0, 'Tugma') };
  },
  move(g, n, k) {},            // round:n tugmasi bosilganda; yakun: k.finish(ochko, matn)
};
```

`k` — dvigatel beradigan yordamchilar: `rand`, `shuffle`, `seq`, `grid`, `button`, `cards`, `label`, `finish`, `later`, `draw`. Modul dvigatelni import qilmaydi. Yangi o‘yin qo‘shish: modulni `titles/index.js` reestriga yozing, `data/games.js` da nom, studiya, qoida, guruh va `winUp` qo‘shing, muqovani `media/covers2.webp` sprite’iga (4×2, har katak 512 px) qo‘shing va `data/games.js` dagi `themes` ga taxta ranglarini yozing.

## Demo pul qoidalari

- Hamma summa faqat `account.funds` dagi demo balans. Tarmoqqa so‘rov yuborilmaydi.
- To‘ldirish sahifasi karta, hamyon yoki SMS ma’lumotini so‘ramaydi.
- O‘yin garovi (`features/games/stake.js`) kamida 3 000 сўм. Garov o‘yin boshida yechiladi, yakunda ochkoga qarab yutuq qaytadi: 25 ochko — garov, 50 ochko — ikki baravar.
- Demo balans garovdan kam bo‘lsa, demo to‘ldirish sahifasi ochiladi.

## Android qismi

| Fayl | Vazifa |
|---|---|
| `app/src/main/java/.../Main.java` | WebView, mavzu ranglari, orqaga tugmasi (`window.back`) |
| `app/src/main/java/.../DeviceBridge.java` | Kupon raqamini nusxalash, ilova tavsifini ulashish, keshni tozalash |
| `app/src/main/AndroidManifest.xml` | Paket `uz.soibbetter.demo`. Versiya `tools/version.mjs` orqali yoziladi |

APK ga faqat `build/web` kiradi. Sinov boshqaruvlari (`__TEST__`) faqat `build/test-web` da bo‘ladi.

## Yig‘ish va versiya

- Versiyaning yagona manbai — `package.json`: `version` (masalan `1.5.0`) va `sevenbet.build` (Android `versionCode`).
- `npm run build` veb fayllarni yig‘adi va manifestni versiyaga moslaydi.
- `npm run apk` imzolangan APK yaratadi. Telefondagi ma’lumotni saqlab yangilash uchun avvalgi kalit `-KeyStore` bilan beriladi (README ga qarang).

## Sinovlar

| To‘plam | Nimani tekshiradi |
|---|---|
| `routes` | Har bir marshrut ikkala mavzu va uch tilda xatosiz ochiladi |
| `navigation` | Yorliqlar, kenglik, kupon, qidiruv, Sport va Esports bloklari, Betkonstruktor, skaner |
| `games` | 16 o‘yin, garov, demo to‘ldirish, Kazino va Games sahifalari |
| `account` | Menyu va akkaunt sahifalaridagi barcha tugmalar, profil, demo hamyon |
| `tickets` | Saralanganlar, kupon, tarix |
| `regression` | Avval tuzatilgan xatolar |
| `i18n` | Tarjima, 320–412 dp kengliklar, klaviatura |
