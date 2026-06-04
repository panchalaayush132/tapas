# Tapas Devlabs — Ultra Premium Website

This is a minimal Next.js starter for Tapas Devlabs. It includes:

- Static marketing pages (hero, services, pricing, roadmap)
- Contact form with `/api/contact` (stores leads and optionally sends email via SMTP)

Setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env` from `.env.example` and set mail credentials (optional):

3. Run development server:

```bash
npm run dev
```

The site will run on http://localhost:3000

Deploying to GitHub + Vercel
1. Create a GitHub repository (for example: `panchalaayush132/tapas`) and push this workspace to the repo:

```bash
git init
git add .
git commit -m "Initial Tapas Devlabs site"
git branch -M main
git remote add origin https://github.com/<your-username>/tapas.git
git push -u origin main
```

2. On Vercel (https://vercel.com) — Import Project → select the GitHub repo `panchalaayush132/tapas`.

3. Set the Framework Preset to **Next.js**. Build command: `npm run build`. Output directory: (leave default).

4. Add Environment Variables (if you want outbound email): copy values from your `.env` into the Vercel dashboard as `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, and `ADMIN_EMAIL`.

5. Enable Automatic Deploys. Vercel will build and publish on each push to `main`.

If you want me to push this code to `panchalaayush132/tapas`, grant repository access or tell me the remote URL to use and I'll prepare the push command text for you.

