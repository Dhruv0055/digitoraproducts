# DIGITORA — Creative Technology & Digital Solutions

Website for **DIGITORA**, an independent digital agency offering website development, design, AI automation, and custom software solutions.

---

## 1. Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## 2. Contact Form Setup (`digitoraproducts@gmail.com`)

The inquiry form submits to `POST /api/contact` (`src/app/api/contact/route.ts`). It validates inputs with Zod, checks a honeypot field, applies per-IP rate limiting, and only reports success when email or webhook delivery succeeds.

### Gmail SMTP Setup
1. Enable 2-Step Verification on `digitoraproducts@gmail.com`.
2. Create a 16-character **App Password** in Google Account Security.
3. Add the following to `.env.local` (and in Vercel → Project Settings → Environment Variables):

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=digitoraproducts@gmail.com
SMTP_PASS=your-16-char-app-password
CONTACT_FROM_EMAIL="DIGITORA Website <digitoraproducts@gmail.com>"
CONTACT_TO_EMAIL=digitoraproducts@gmail.com
```

### Optional Webhook Setup (n8n / Make / CRM)
Set `INQUIRY_WEBHOOK_URL` (and optionally `INQUIRY_WEBHOOK_SECRET`) to forward validated inquiries as JSON.

---

## 3. Content & Project Configuration

- **Contact & Navigation**: `src/config/site.ts`
- **Services**: `src/config/services.ts`
- **Portfolio Projects**: `src/config/projects.ts` (screenshots in `public/images/screenshots/`)
- **Process & FAQ**: `src/config/process.ts` and `src/config/faq.ts`

---

## 4. Deployment (Vercel)

1. Push the repository to GitHub/GitLab/Bitbucket.
2. Import into Vercel and configure the environment variables from `.env.example`.
3. Deploy (`npm run build`).
"# digitoraproducts" 
