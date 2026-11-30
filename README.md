# ROLEX — Luxury Watch E-Commerce Showcase

## 1. Telegram Bot Creation & Token Setup
1. Open Telegram and search for **@BotFather**.
2. Send `/newbot` and follow prompts to name your bot.
3. Copy the generated **Bot Token** (`TELEGRAM_BOT_TOKEN`).
4. Open a chat with your newly created bot and send `/start` so the bot is permitted to message you.
5. Obtain your **Chat ID** (`TELEGRAM_CHAT_ID`) via `@userinfobot` or by calling `https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getUpdates` after sending `/start`.

## 2. Where Tokens & Chat IDs Are Used
- **NEVER** place `TELEGRAM_BOT_TOKEN` or `TELEGRAM_CHAT_ID` in `index.html`, `style.css`, or `script.js`.
- `api/order.js` and `api/contact.js` read `process.env.TELEGRAM_BOT_TOKEN` and `process.env.TELEGRAM_CHAT_ID` on the server.

## 3. Local Setup
1. All 40 watch images are already placed in `assets/images/watch/` (`saot10.png` ... `soat40.png`).
2. Install dependencies and run with Vercel CLI:
   ```bash
   npm install
   npx vercel dev
   ```

## 4. Push to GitHub
```bash
git init
git add .
git commit -m "Initial ROLEX luxury e-commerce project"
git branch -M main
git remote add origin https://github.com/<your-username>/rolex-luxury-ecommerce.git
git push -u origin main
```

## 5. Deploy to Vercel & Set Environment Variables
1. Go to **Vercel Dashboard** -> **Add New Project** -> Import your GitHub repository.
2. Open **Settings** -> **Environment Variables**.
3. Add `TELEGRAM_BOT_TOKEN` with your bot token value.
4. Add `TELEGRAM_CHAT_ID` with your chat ID value.
5. Click **Save**.
6. Go to **Deployments** and click **Redeploy** so serverless functions pick up the new environment variables.
7. Open the deployed URL, add a watch to the cart, submit the checkout form, and verify the order arrives in Telegram.
