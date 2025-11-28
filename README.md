# GenArt AI - Telegram Mini App

This is a React-based Telegram Mini App (TMA) that uses the **Google Gemini API** (specifically `gemini-2.5-flash-image`) to generate high-quality images.

## 🔑 Required Access & Setup (Доступы)

To fully configure this bot as requested, you need 3 main keys:

### 1. Google Gemini API Key (For Image Generation)
This is the "Deep API" engine that powers the image generation.
*   **How to get:**
    1.  Go to [Google AI Studio](https://aistudio.google.com/).
    2.  Click **"Get API Key"**.
    3.  Create a key in a new or existing Google Cloud project.
*   **Setup:** Add this key to your environment variables as `API_KEY`.
*   **Cost:** Gemini Flash currently has a generous free tier.

### 2. Telegram Bot Token (For the Bot)
This identifies your bot on Telegram.
*   **How to get:**
    1.  Open Telegram and search for **[@BotFather](https://t.me/BotFather)**.
    2.  Send the command `/newbot`.
    3.  Follow the instructions to name your bot.
    4.  BotFather will give you a **HTTP API Token**. Keep this safe.

### 3. Telegram Stars (For Payments)
To sell tokens for "Stars", you must enable payments.
*   **How to get:**
    1.  Open **@BotFather**.
    2.  Send `/mybots` and select your bot.
    3.  Select **Payments**.
    4.  Select **Telegram Stars**.
    5.  (Optional) If you want to test real payments, you may need to connect a payment provider, but Stars are handled natively by Telegram now for digital goods.

## 🚀 Deployment Steps

1.  **Host the Web App:**
    *   Deploy this project to Vercel, Netlify, or similar.
    *   Ensure you have a valid HTTPS URL (e.g., `https://my-genart-app.vercel.app`).

2.  **Connect Web App to Bot:**
    *   Go to **@BotFather**.
    *   Select your bot -> `Menu Button` -> `Configure Menu Button`.
    *   Send the URL of your hosted web app.
    *   Now, when users press "Menu" or "Start" in your bot, this app will open.

## 💳 Payment Logic (Important)
This frontend code **simulates** the payment UI. In a real production app:
1.  The `Shop.tsx` component should trigger `Telegram.WebApp.openInvoice`.
2.  Your **Backend Server** must handle the invoice creation and the `pre_checkout_query` from Telegram to verify the Stars transaction.
3.  Once verified, your backend should update the user's token balance in your database.

## ⚠️ Security Note
Currently, the `API_KEY` is used directly in the frontend (`geminiService.ts`). For a production app with payments, you should move the API calls to a backend server to prevent users from stealing your API key.