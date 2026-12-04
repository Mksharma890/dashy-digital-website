# Dashy Digital Marketing Agency Website

Production-ready web application for **Dashy Digital Marketing Agency** (Sector 63, Noida, Uttar Pradesh, India – 201301).

## Tech Stack

- **Frontend:** React 19, Vite, Tailwind CSS v4, Framer Motion, Lucide React, React Router
- **Backend:** Node.js, Express.js (`server/`) with validated lead storage (`server/data/leads.json`) and optional Gmail/SMTP notifications via Nodemailer (`server/services/mailer.js`).

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run both the API server (`http://localhost:5000`) and Vite frontend (`http://localhost:5173`):
   ```bash
   npm run dev
   ```
3. Build and run in production mode:
   ```bash
   npm run build
   NODE_ENV=production npm start
   ```

## Deploying on Render (Free Web Service)

This repository includes a `render.yaml` configuration.

1. Push this project to a GitHub repository.
2. On [Render](https://render.com), click **New → Blueprint** (or **New → Web Service**) and select your GitHub repository.
3. Confirm settings:
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`
   - **Environment Variables:**
     - `NODE_ENV` = `production`
     - `NOTIFY_EMAIL` = `dashydigital20@gmail.com`
     - `SMTP_USER` = `dashydigital20@gmail.com`
     - `SMTP_PASS` = Your 16-character Google **App Password** (generated under Google Account → Security → 2-Step Verification → App passwords)
     - `ADMIN_KEY` = A secret password to inspect saved leads at `GET /api/leads?key=YOUR_ADMIN_KEY`
4. Add your custom domain (`dashy.site`) under **Settings → Custom Domains**.
