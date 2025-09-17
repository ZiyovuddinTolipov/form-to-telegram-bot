# Telegram Form Sender Backend

Bu loyiha Node.js va Express yordamida tayyorlangan backend bo‘lib, foydalanuvchilardan olingan formalarni Telegram botiga yuboradi. Loyihada xavfsizlikni ta’minlash uchun **faqat ruxsat berilgan domenlardan kelgan so‘rovlar qabul qilinadi** va **rate-limiting** orqali bir IP 1 soatda maksimal 10 marta xabar yuborishi mumkin.

---

## 📌 Texnologiyalar

* Node.js
* Express.js
* Node-Fetch (Telegram API bilan ishlash uchun)
* dotenv (Environment variables)
* express-rate-limit (so‘rovlar sonini cheklash)
* CORS (faqat ruxsat berilgan domenlarni qabul qilish)

---

## 🤖 Telegram Bot Haqida

Bu backend ishlashi uchun sizga **Telegram Bot** kerak bo‘ladi:

1. Telegramda [@BotFather](https://t.me/BotFather) orqali bot yaratish.
2. Bot tokenini olish (`BOT_TOKEN`).
3. Telegramdagi xabarlarni qabul qiluvchi chat ID olish (`CHAT_ID`).

.env faylida quyidagicha saqlang:

```env
TELEGRAM_BOT_TOKEN=your_bot_token_here
CHAT_ID=your_chat_id_here
```

---

## ⚡ Run qilish

1. Loyiha klonlang:

```bash
git clone https://github.com/ZiyovuddinTolipov/form-to-telegram-bot.git
cd form-to-telegram-bot
```

2. Dependensiyalarni o‘rnatish:

```bash
npm install
```

3. `.env` faylini yarating va yuqoridagi ma’lumotlarni kiriting.

4. Serverni ishga tushiring:

```bash
npm start
```

5. Brauzer yoki Postman orqali endpointni tekshiring:

```
POST http://localhost:3000/send
Content-Type: application/json

{
  "name": "Ism Familiya",
  "email": "email@example.com",
  "message": "Salom, bu test xabar!"
}
```

Agar hammasi to‘g‘ri bo‘lsa, Telegramga xabar yuboriladi.

---

## 🌐 Render.com ga deploy qilish

1. Render.com saytida **account** yarating va **New Web Service** tanlang.
2. GitHub repozitoriyangizni bog‘lang.
3. Build va Start komandalarni kiriting:

* **Build Command:** `npm install`
* **Start Command:** `npm start`

4. Environment variables qo‘shing (`TELEGRAM_BOT_TOKEN` va `CHAT_ID`).
5. Deploy tugmasini bosing. Render sizning backend’ni ishga tushiradi.
6. Render tomonidan berilgan domain orqali endpointni ishlatishingiz mumkin:

```
POST https://your-service.onrender.com/send
```

---

## 🔒 Xavfsizlik

* Faqat `https://tolipovjs.uz` domenidan kelgan so‘rovlar qabul qilinadi (CORS orqali).
* Bir IP 1 soatda maksimal 10 ta xabar yuborishi mumkin (rate-limit orqali).
* HTML injection xavfi `escapeHtml` yordamida kamaytirildi.

---

## ✅ Natija

* Telegramga forma ma’lumotlarini xavfsiz va cheklangan tarzda yuborish.
* Oddiy backend, deploy qilish oson, Render.com bilan mos.
