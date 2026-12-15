# Caliber Platforms — Internal iOS App (@caliberinc.co)

An iOS-optimized Progressive Web App (PWA) for Caliber's platform working groups (**YouTube, LinkedIn, Meta, TikTok, Substack, Beehiiv**) governed by **Justin Goldberg** and **Becca Hutson**, restricted to `@caliberinc.co` users and wired directly to the **Asana REST API**.

## 1. Set Up Your Asana Project (2 Minutes)
1. In Asana, create a new project named **`Caliber Platforms Intelligence`**.
2. Copy the **Project GID** from the URL (`https://app.asana.com/0/<PROJECT_GID>/list`).
3. Generate a **Personal Access Token (PAT)** in Asana (`My Settings -> Apps -> Manage Developer Apps -> Create new token`).

## 2. Deploy the Web App (Vercel / Netlify)
1. Unzip this folder and run:
   ```bash
   npm install
   npm run build
   ```
2. Drag the generated `dist/` folder into [Netlify Drop](https://app.netlify.com/drop) or deploy via Vercel (`npx vercel --prod`).
   *(Optional: enable Vercel Password Protection or Cloudflare Access restricted to `@caliberinc.co` for network-level SSO in addition to the app's built-in `@caliberinc.co` domain gate).*

## 3. Install on iPhone (iOS Home Screen)
1. Open your deployed URL in **Safari** on iOS.
2. Sign in with your `@caliberinc.co` email address.
3. Tap the **Share** icon (`square with upward arrow`) -> **Add to Home Screen**.
4. Open the **Caliber Platforms** icon from your Home Screen, go to the **Asana Sync** tab, and paste your Asana PAT and Project GID.
