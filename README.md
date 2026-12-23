# Sevenbet 1.6 · Android yig‘ilishi 15

Android WebView ichida ishlaydigan oflayn demo. Paket nomi `uz.soibbetter.demo`, saqlash kaliti `soib1`. Ilova o‘zbek, ingliz va rus tillarida ishlaydi. Sport voqealari, hisob, garov va natijalar namunaviy, pul faqat demo balansda.

Arxitektura, sahifa shartnomasi, amallar zanjiri va holat sxemasi: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md). O‘zgarishlar tarixi: [CHANGELOG.md](CHANGELOG.md).

## Talablar

- Node.js 22 va npm (esbuild yig‘uvchisi)
- Python 3.12, Playwright va o‘rnatilgan Google Chrome (sinovlar)
- JDK 17, Android SDK Platform 35 va Build Tools 35.0.0 (APK)

## Buyruqlar

PowerShell’ni shu `Manba` jildida oching.

| Buyruq | Vazifa |
|---|---|
| `npm.cmd ci` | Bog‘liqliklarni o‘rnatish (birinchi marta) |
| `npm.cmd run check` | Modullar orasida aylanma bog‘lanish yo‘qligini tekshirish |
| `npm.cmd run build` | `build/web` ni yig‘ish va manifest versiyasini moslash |
| `npm.cmd run build:test` | Sinov boshqaruvlari bilan `build/test-web` ni yig‘ish |
| `npm.cmd test` | Sinov nusxasini yig‘ib, barcha Chrome sinovlarini o‘tkazish |
| `python tests/run.py games i18n` | Faqat tanlangan sinovlar |
| `npm.cmd run apk` | Imzolangan APK (`build/Sevenbet.apk`) |
| `npm.cmd run sync-version` | Manifestga `package.json` versiyasini yozish |
| `npm.cmd run clean` | `build` ichidagi oraliq fayllarni o‘chirish (APK va skrinshotlar qoladi) |

Sinov muhiti:

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r tests/requirements.txt
```

Tayyor ko‘rinishni brauzerda ochish uchun loyiha ildizidagi `Korish/index.html` ni oching.

## Versiya

Yagona manba — `package.json`: `version` (`1.6.0` → Android `versionName` 1.6) va `sevenbet.build` (`versionCode`). Yangi APK oldidan `sevenbet.build` ni bittaga oshiring. Ilova ichidagi “Sevenbet v.1.6” kabi yozuvlar `data/app.js` orqali avtomatik yangilanadi.

## Imzo

Telefondagi mavjud ilovani ma’lumotlarni yo‘qotmasdan yangilash uchun avvalgi sinov kalitidan foydalaning:

```powershell
$env:SEVENBET_KEYSTORE = "D:\kalitlar\demo.jks"   # avvalgi sinov kalitining yo‘li
.\build.ps1                                       # yoki: .\build.ps1 -KeyStore $env:SEVENBET_KEYSTORE
adb install -r build\Sevenbet.apk
```

Kalit ko‘rsatilmasa, `build/demo.jks` yangi kaliti yaratiladi. Bunday APK eski ilova ustiga o‘rnatilmaydi. Kalit arxivga va papkaga qo‘shilmagan, uni alohida zaxiralang.

## Tuzilma

```
Manba/
├── app/src/main/        Android: manifest, Main.java (WebView), DeviceBridge.java, belgilar
├── web/index.html       Veb qolip
├── web/src/
│   ├── main.js          Kirish nuqtasi
│   ├── core/            Holat (storage, session), marshrutlar (routes), chizish (render), amallar (events), tarjima (i18n)
│   ├── data/            Katalog: sports, games, payments, navigation, lexicon, theme, app
│   ├── ui/              Elementlar, maydonlar, dialoglar, sahifa qoliplari (layout), mavzu, ochilish
│   └── features/        home, sports, tickets, games, account, settings, favorites, menu, search
├── tests/               Playwright sinovlari (run.py hammasini ishga tushiradi)
├── tools/               check (aylanmalar), web (esbuild), version, clean
├── docs/ARCHITECTURE.md Arxitektura qo‘llanmasi
└── build.ps1            Android yig‘ish va imzolash
```

## O‘zgartirish qoidalari

1. Yangi ekranni bo‘lim papkasiga yozing va bo‘limning `pages.js` xaritasiga qo‘shing. Sahifa `[sarlavha, tana, pastki menyu]` qaytaradi, qoliplar `ui/layout.js` da.
2. Tugma uchun `data-act` amalini bo‘limning `actions.js` faylida bajaring. Amal bajarilsa `true` qaytaring.
3. Doimiy maydonlarni `core/storage.js` ga `??=` bilan qo‘shing: eski telefon profillari buzilmasin. Kalit nomini o‘zgartirmang.
4. Ma’lumotni `data/` ga, matnning tarjimasini `data/lexicon.js` ga qo‘shing.
5. `npm.cmd test` dan o‘ting. `routes` sinovi har bir sahifani tekshiradi, `check` aylanma bog‘lanishlarni topadi.
6. Haqiqiy to‘lov, karta ma’lumoti yoki tarmoq so‘rovi qo‘shilmaydi: pul faqat demo balansda.

Bu papka telefonning shaxsiy ma’lumotlari, asl hisob, real to‘lov, jonli ma’lumotlar yoki server qismini o‘z ichiga olmaydi.
