const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const MAX_CONTACT_REQUESTS = 6;
const contactRateMap = new Map();

function escapeHtml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isRateLimited(ip) {
  const now = Date.now();
  const entry = contactRateMap.get(ip) || { count: 0, start: now };
  if (now - entry.start > RATE_LIMIT_WINDOW_MS) {
    contactRateMap.set(ip, { count: 1, start: now });
    return false;
  }
  entry.count += 1;
  contactRateMap.set(ip, entry);
  return entry.count > MAX_CONTACT_REQUESTS;
}

module.exports = async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST, OPTIONS");
    return res.status(405).json({ success: false, error: "Method not allowed." });
  }

  const clientIp =
    (req.headers["x-forwarded-for"] || "").split(",")[0].trim() ||
    req.socket?.remoteAddress ||
    "unknown";

  if (isRateLimited(clientIp)) {
    return res.status(429).json({ success: false, error: "Too many contact requests." });
  }

  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    return res.status(500).json({ success: false, error: "Telegram configuration missing." });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const message = String(body.message || "").trim();

    if (name.length < 2 || name.length > 100) {
      return res.status(400).json({ success: false, error: "Invalid name." });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ success: false, error: "Invalid email." });
    }
    if (message.length < 5 || message.length > 1500) {
      return res.status(400).json({ success: false, error: "Message too short or too long." });
    }

    const text =
      `✉️ YANGI ALOQA XABARI (ROLEX)\n` +
      `👤 Ism: ${escapeHtml(name)}\n` +
      `📧 Email: ${escapeHtml(email)}\n` +
      `📞 Telefon: ${escapeHtml(phone || "Ko'rsatilmagan")}\n` +
      `💬 Xabar:\n${escapeHtml(message)}`;

    const tgRes = await fetch(
      `https://api.telegram.org/bot${encodeURIComponent(botToken)}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: chatId, text })
      }
    );

    const tgJson = await tgRes.json().catch(() => null);
    if (!tgRes.ok || !tgJson || !tgJson.ok) {
      return res.status(502).json({ success: false, error: "Failed to forward message to Telegram." });
    }

    return res.status(200).json({ success: true });
  } catch (err) {
    return res.status(500).json({ success: false, error: "Server error." });
  }
};
