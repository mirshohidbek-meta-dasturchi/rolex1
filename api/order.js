const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 8;
const ipRequests = new Map();

const CATALOG_PRICES = {
  "RLX-01": { name: "Submariner Collection No. 01", model: "Submariner Style", price: 12400 },
  "RLX-02": { name: "Datejust Classic No. 02", model: "Datejust Style", price: 9800 },
  "RLX-03": { name: "Cosmograph Chrono No. 03", model: "Daytona Style", price: 18500 },
  "RLX-04": { name: "GMT Dual-Time No. 04", model: "GMT-Master II Style", price: 14200 },
  "RLX-05": { name: "Day-Date President No. 05", model: "Day-Date Style", price: 24900 },
  "RLX-06": { name: "Oyster Perpetual No. 06", model: "Oyster Perpetual Style", price: 7600 },
  "RLX-07": { name: "Submariner Green Bezel No. 07", model: "Submariner Style", price: 13600 },
  "RLX-08": { name: "Datejust fluted Dial No. 08", model: "Datejust Style", price: 10500 },
  "RLX-09": { name: "Daytona Racing Edition No. 09", model: "Daytona Style", price: 19800 },
  "RLX-10": { name: "GMT Navigator No. 10", model: "GMT-Master II Style", price: 14900 },
  "RLX-11": { name: "Day-Date Gold Tone No. 11", model: "Day-Date Style", price: 26400 },
  "RLX-12": { name: "Oyster Minimalist No. 12", model: "Oyster Perpetual Style", price: 7900 },
  "RLX-13": { name: "Submariner Night Edition No. 13", model: "Submariner Style", price: 12900 },
  "RLX-14": { name: "Datejust Jubilee No. 14", model: "Datejust Style", price: 11200 },
  "RLX-15": { name: "Daytona Tachymeter No. 15", model: "Daytona Style", price: 21000 },
  "RLX-16": { name: "GMT World Traveler No. 16", model: "GMT-Master II Style", price: 15400 },
  "RLX-17": { name: "Day-Date Crown Edition No. 17", model: "Day-Date Style", price: 27500 },
  "RLX-18": { name: "Oyster Emerald Dial No. 18", model: "Oyster Perpetual Style", price: 8400 },
  "RLX-19": { name: "Submariner Steel Series No. 19", model: "Submariner Style", price: 11900 },
  "RLX-20": { name: "Datejust Roman Index No. 20", model: "Datejust Style", price: 10800 },
  "RLX-21": { name: "Daytona Platinum Tone No. 21", model: "Daytona Style", price: 22500 },
  "RLX-22": { name: "GMT Horizon No. 22", model: "GMT-Master II Style", price: 15100 },
  "RLX-23": { name: "Day-Date Sovereign No. 23", model: "Day-Date Style", price: 25800 },
  "RLX-24": { name: "Oyster Pure Dial No. 24", model: "Oyster Perpetual Style", price: 7400 },
  "RLX-25": { name: "Submariner Deep Tone No. 25", model: "Submariner Style", price: 13200 },
  "RLX-26": { name: "Datejust Champagne No. 26", model: "Datejust Style", price: 11500 },
  "RLX-27": { name: "Daytona Grand Prix No. 27", model: "Daytona Style", price: 20400 },
  "RLX-28": { name: "GMT Meridian No. 28", model: "GMT-Master II Style", price: 14700 },
  "RLX-29": { name: "Day-Date Royal No. 29", model: "Day-Date Style", price: 28200 },
  "RLX-30": { name: "Oyster Sunburst No. 30", model: "Oyster Perpetual Style", price: 8200 },
  "RLX-31": { name: "Submariner Obsidian No. 31", model: "Submariner Style", price: 12700 },
  "RLX-32": { name: "Datejust Heritage No. 32", model: "Datejust Style", price: 10900 },
  "RLX-33": { name: "Daytona Apex No. 33", model: "Daytona Style", price: 21900 },
  "RLX-34": { name: "GMT Sky Edition No. 34", model: "GMT-Master II Style", price: 15600 },
  "RLX-35": { name: "Day-Date Imperial No. 35", model: "Day-Date Style", price: 29000 },
  "RLX-36": { name: "Oyster Classic No. 36", model: "Oyster Perpetual Style", price: 7700 },
  "RLX-37": { name: "Submariner Marine No. 37", model: "Submariner Style", price: 13400 },
  "RLX-38": { name: "Datejust Elegance No. 38", model: "Datejust Style", price: 11300 },
  "RLX-39": { name: "Daytona Velocity No. 39", model: "Daytona Style", price: 20800 },
  "RLX-40": { name: "GMT Prestige No. 40", model: "GMT-Master II Style", price: 16200 }
};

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
  const entry = ipRequests.get(ip) || { count: 0, start: now };
  if (now - entry.start > RATE_LIMIT_WINDOW_MS) {
    ipRequests.set(ip, { count: 1, start: now });
    return false;
  }
  entry.count += 1;
  ipRequests.set(ip, entry);
  return entry.count > MAX_REQUESTS_PER_WINDOW;
}

function setCorsHeaders(res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
}

module.exports = async function handler(req, res) {
  setCorsHeaders(res);

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST, OPTIONS");
    return res.status(405).json({
      success: false,
      error: "Method not allowed. Use POST."
    });
  }

  const clientIp =
    (req.headers["x-forwarded-for"] || "").split(",")[0].trim() ||
    req.socket?.remoteAddress ||
    "unknown";

  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      success: false,
      error: "Too many requests. Please try again later."
    });
  }

  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    return res.status(500).json({
      success: false,
      error: "Server Telegram configuration is missing."
    });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
    const customer = body.customer || {};
    const items = Array.isArray(body.items) ? body.items : [];

    const fullName = String(customer.fullName || "").trim();
    const phone = String(customer.phone || "").trim();
    const email = String(customer.email || "").trim();
    const address = String(customer.address || "").trim();

    if (fullName.length < 2 || fullName.length > 120) {
      return res.status(400).json({ success: false, error: "Invalid customer full name." });
    }
    if (!/^[+\d][\d\s()-]{6,25}$/.test(phone)) {
      return res.status(400).json({ success: false, error: "Invalid phone number format." });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ success: false, error: "Invalid email address." });
    }
    if (address.length < 5 || address.length > 300) {
      return res.status(400).json({ success: false, error: "Invalid delivery address." });
    }
    if (items.length === 0 || items.length > 50) {
      return res.status(400).json({ success: false, error: "Order must contain between 1 and 50 items." });
    }

    let calculatedTotal = 0;
    const verifiedItems = [];

    for (const rawItem of items) {
      const productId = String(rawItem.id || "").trim();
      const quantity = Number(rawItem.quantity);
      const catalogEntry = CATALOG_PRICES[productId];

      if (!catalogEntry) {
        return res.status(400).json({
          success: false,
          error: `Unknown product ID: ${escapeHtml(productId)}`
        });
      }

      if (!Number.isInteger(quantity) || quantity < 1 || quantity > 50) {
        return res.status(400).json({
          success: false,
          error: `Invalid quantity for product ${escapeHtml(productId)}.`
        });
      }

      const lineTotal = catalogEntry.price * quantity;
      calculatedTotal += lineTotal;

      verifiedItems.push({
        id: productId,
        name: catalogEntry.name,
        model: catalogEntry.model,
        unitPrice: catalogEntry.price,
        quantity,
        lineTotal
      });
    }

    const orderId = `RLX-${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`;
    const timestamp = new Date().toISOString().replace("T", " ").slice(0, 19) + " UTC";

    const itemsText = verifiedItems
      .map(
        (item) =>
          `- ${escapeHtml(item.name)} (${escapeHtml(item.model)})\n` +
          `  • Miqdori: ${item.quantity} dona\n` +
          `  • Narxi: $${item.unitPrice.toLocaleString("en-US")} (Jami: $${item.lineTotal.toLocaleString("en-US")})`
      )
      .join("\n");

    const telegramMessage =
      `🛍 YANGI ROLEX BUYURTMASI\n` +
      `🆔 Buyurtma: #${escapeHtml(orderId)}\n` +
      `👤 Mijoz: ${escapeHtml(fullName)}\n` +
      `📞 Telefon: ${escapeHtml(phone)}\n` +
      `📧 Email: ${escapeHtml(email)}\n` +
      `📍 Manzil: ${escapeHtml(address)}\n` +
      `⌚ Mahsulotlar:\n` +
      `${itemsText}\n` +
      `💰 Jami summa: $${calculatedTotal.toLocaleString("en-US")}\n` +
      `🕒 Sana: ${escapeHtml(timestamp)}\n` +
      `✅ Yangi buyurtma qabul qilindi!`;

    const tgResponse = await fetch(
      `https://api.telegram.org/bot${encodeURIComponent(botToken)}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: telegramMessage
        })
      }
    );

    const tgData = await tgResponse.json().catch(() => null);

    if (!tgResponse.ok || !tgData || !tgData.ok) {
      return res.status(502).json({
        success: false,
        error: "Failed to deliver order notification to Telegram.",
        details: tgData?.description || "Telegram API error"
      });
    }

    return res.status(200).json({
      success: true,
      order: {
        orderId,
        customer: { fullName, phone, email, address },
        items: verifiedItems,
        totalAmount: calculatedTotal,
        createdAt: timestamp
      }
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: "Internal server error while processing order."
    });
  }
};
