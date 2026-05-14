# MediQuick Diagnostics & Clinic 🏥

A premium healthcare landing page built from a Google Stitch design — enhanced with full interactivity, animations, and responsive layout.

## 🚀 Deploy to GitHub Pages (Step-by-Step)

### Option A — GitHub.com (no Git required)

1. Go to [github.com](https://github.com) and sign in (or create a free account).
2. Click **+** → **New repository**.
3. Name it `mediquick` (or anything you like).
4. Set it to **Public**, then click **Create repository**.
5. Click **uploading an existing file** (shown on the empty repo page).
6. Drag and drop these three files:
   - `index.html`
   - `style.css`
   - `app.js`
7. Click **Commit changes**.
8. Go to **Settings** → **Pages** (left sidebar).
9. Under **Source**, choose **Deploy from a branch** → `main` → `/ (root)`.
10. Click **Save**.
11. Wait ~60 seconds, then visit:
    ```
    https://YOUR_USERNAME.github.io/mediquick/
    ```

### Option B — Git CLI

```bash
# 1. Clone / initialise
git init
git add .
git commit -m "Initial MediQuick site"

# 2. Create repo on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/mediquick.git
git branch -M main
git push -u origin main

# 3. Enable GitHub Pages in repo Settings → Pages → Deploy from main / root
```

---

## 📁 Project Structure

```
mediquick/
├── index.html   # Full single-page site
├── style.css    # All styles (CSS variables, responsive, animations)
├── app.js       # Interactivity: nav, modal, forms, counters, scroll fx
└── README.md    # This file
```

## ✨ Features

- **Sticky glass nav** with mobile hamburger
- **Hero** with animated floating cards and blob background
- **Services** — 6 cards with hover lift
- **Appointment booking** form (inline + modal) with validation
- **Doctors** grid with live status badges
- **Health packages** with featured card highlight
- **Testimonials** section
- **Contact** section with glassmorphic form
- **Animated counters** (50k+ patients, 100+ doctors…)
- **Scroll-reveal animations** via IntersectionObserver
- **Toast notifications** on form submit
- **WhatsApp FAB**
- Fully **responsive** (mobile-first)

## 🎨 Design System

- **Colors**: Primary blue `#2563eb` · Secondary teal `#006a61` · Dark `#0b1c30`
- **Fonts**: Syne (headings) + DM Sans (body) — Google Fonts
- **Radius**: Cards `24px` · Buttons `9999px` pill
- **Shadows**: Ambient 4-level elevation system

## 📝 Customisation

| What             | Where                          |
|------------------|-------------------------------|
| Brand name       | `index.html` → `.logo`        |
| Colors           | `style.css` → `:root` vars    |
| Phone / email    | `index.html` contact section  |
| Prices           | `index.html` packages section |
| Doctor images    | Replace Unsplash URLs         |
| WhatsApp number  | `index.html` `.whatsapp-fab`  |
