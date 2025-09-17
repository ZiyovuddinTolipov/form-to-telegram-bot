import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";
import rateLimit from "express-rate-limit";
import cors from "cors";

dotenv.config();

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const CHAT_ID = process.env.CHAT_ID;

// 🌐 CORS sozlamasi – faqat sizning domeningizga ruxsat berish
const allowedOrigins = ["https://tolipovjs.uz"];
app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.indexOf(origin) !== -1) {
            callback(null, true);
        } else {
            callback(new Error("Ruxsat etilmagan domen"));
        }
    }
}));

// ⏱ Rate limiting – 1 soatda 10 ta POST so‘rovdan oshmasin
const limiter = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 soat
    max: 10,
    message: { ok: false, error: "1 soatda 10 ta yuborish limitlangan!" },
});

app.post("/send", limiter, async (req, res) => {
    try {
        const { name, email, message } = req.body;

        // Foydalanuvchi kiritgan matnni HTML uchun escape qilish
        const escapeHtml = (text) => text.replace(/[&<>"']/g, (match) => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;',
        }[match]));

        const text = `📩 Yangi forma yuborildi:\n\n👤 Ism: ${escapeHtml(name)}\n📧 Email: ${escapeHtml(email)}\n📝 Xabar: ${escapeHtml(message)}`;

        await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                chat_id: CHAT_ID,
                text,
                parse_mode: "HTML",
            }),
        });

        res.json({ ok: true, message: "Xabar yuborildi!" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ ok: false, error: "Xatolik yuz berdi" });
    }
});

// Render.com port
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`✅ Server ${PORT}-portda ishlayapti...`);
});
