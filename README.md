# Balcha Venkata Kamalesh — Aurora Command Portfolio

Single-page responsive personal portfolio built with **React + Vite**, **HTML5**, **CSS3**, and **Lucide Icons**, designed with an innovative **Aurora Command** glassmorphic UI/UX and ready for **GitHub** and **Vercel**.

## Highlights
- **Floating Glass Island Nav & `Ctrl+K` Command Palette:** Jump directly to any section, toggle **Dark / Light** mode, copy email, or open the printable Resume sheet.
- **Engineer Telemetry Hero & Impact Bento Strip:** Rotating role indicator, live availability pulse, Gaint Pro & KL University telemetry gauges, and 4 highlight bento tiles.
- **About & Experience Switcher:** Interactive `Internships (5)` / `Education (3)` switcher alongside strengths and languages.
- **Interactive Project Studio:** Selectable project cards, Problem → Architecture → Impact stepper, live terminal/architecture sandbox, and full Case Study modal.
- **Searchable Skills Matrix:** Category filter pills + live keyword search across Programming & Web, Databases & Platforms, Networking, and Methodologies.
- **Career Stepper Track & Credential Vault:** Interactive 6-node milestone timeline (`2020–2027`) and verified certification cards.
- **Contact Hub & Email Composer:** One-click email/phone actions plus an interactive mail draft composer.

## Customize Your Links & Photo
Open `src/data/resumeData.js` to update:
- `linkedinUrl` and `githubUrl`
- Certificate verification URLs in `CERTIFICATIONS`
- Optional portrait photo at `public/profile.jpg`

## Local Development (Windows)
```powershell
npm.cmd install
npm.cmd run dev
```

## Production Build
```powershell
npm.cmd run build
```

## Push to GitHub & Deploy on Vercel
1. Initialize git and push to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial Aurora Command portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. Go to [vercel.com](https://vercel.com), click **Add New Project**, import your GitHub repository, keep the auto-detected **Vite** preset (`npm run build` / output `dist`), and click **Deploy**.
