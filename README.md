# Proper O'quv Markazi — AI Operator va Admin Boshqaruv Tizimi (Node.js + Render 24/7)

Ushbu tizim **Proper o'quv markazi** uchun mo'ljallangan sun'iy intellekt operatori va boshqaruv tizimi bo'lib, **Gemini Hydrogen (`gemini-4-hydrogen`)**, **Gemini Helium (`gemini-helium`)** va **Gemini Carbon (`gemini-4-carbon`)** modellarida ishlaydi.

## Asosiy Imkoniyatlar
- **Tabiiy AI Operator (GramJS MTProto + Bot API):** O'quvchilar bilan inson operator kabi samimiy o'zbek tilida muloqot qiladi, darsga kelmaslik va vazifa bajarmaslik sabablarini hamda shikoyatlarini aniqlaydi.
- **Faol va Nofaol O'quvchilar Nazorati:** Guruhlardagi faollikni kuzatib boradi va TOP shikoyatlar reytingini Admin guruhga chiqaradi.
- **Guruh Qo'shish va Interaktiv Kartochkalar:** Admin guruhda guruh linki (`https://t.me/...` yoki `https://t.me/+...`) tashlanganda yoki bot guruhning o'ziga qo'shilganda (`/ulash`) avtomatik Interaktiv Guruh Kartochkasi hosil qiladi.
- **5 ta Maxsus Admin Forum Topigi:**
  1. `👨‍🏫 O'qituvchilar haqida`
  2. `🎓 O'quvchilar va shikoyatlar`
  3. `📊 Guruhlar haqida ma'lumot`
  4. `🤖 AI bilan suhbat va topshiriqlar`
  5. `⚙️ Sozlamalar va Muammolar (Carbon AI)` — `gemini-4-carbon` orqali loglarni tahlil qilish va avto-tuzatish.
- **UntiSleep (`src/services/antiSleep.js`):** Render Free tarifida xizmat 15 daqiqadan keyin o'chib (spin-down bo'lib) qolmasligi uchun `0.0.0.0:$PORT` HTTP Web Server (`/`, `/health`, `/ping`, `/untisleep`) va har 10 daqiqalik ikki qatlamli (`setInterval` + `node-cron`) avto-ping tizimi.

## Render.com da Ishga Tushirish (Free Tier)
1. Ushbu repozitoriyni Render Dashboard -> **New + -> Web Service** (yoki **Blueprint**) orqali ulang.
2. **Build Command:** `npm install`
3. **Start Command:** `npm start`
4. **Instance Type:** `Free`
5. **Environment Variables** bo'limiga `TELEGRAM_BOT_TOKEN` va `GEMINI_API_KEY` (hamda kerakli guruh ID larini) kiriting.
6. Render xizmatga avtomatik `RENDER_EXTERNAL_URL` beradi va `untisleep()` funksiyasi har 10 daqiqada `/ping` manziliga murojaat qilib serverni uyg'oq saqlaydi.
