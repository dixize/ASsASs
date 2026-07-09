// Netlify Function: /.netlify/functions/send-telegram
// Токен и chat_id берутся из переменных окружения Netlify, а не из кода.
// Настроить: Site settings -> Environment variables -> добавить
//   BOT_TOKEN = токен твоего бота (из @BotFather)
//   CHAT_ID   = твой chat_id (5415190532)

exports.handler = async function (event) {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  const BOT_TOKEN = process.env.BOT_TOKEN;
  const CHAT_ID = process.env.CHAT_ID;

  if (!BOT_TOKEN || !CHAT_ID) {
    return { statusCode: 500, body: JSON.stringify({ error: "Server is not configured" }) };
  }

  try {
    const data = JSON.parse(event.body);
    const text = data.text;

    if (!text || typeof text !== "string" || text.length > 4000) {
      return { statusCode: 400, body: JSON.stringify({ error: "Invalid payload" }) };
    }

    const tgResponse = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: CHAT_ID, text }),
    });

    if (!tgResponse.ok) {
      return { statusCode: 502, body: JSON.stringify({ error: "Telegram API error" }) };
    }

    return { statusCode: 200, body: JSON.stringify({ ok: true }) };
  } catch (err) {
    return { statusCode: 500, body: JSON.stringify({ error: "Server error" }) };
  }
};
