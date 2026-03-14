# ⚡ Super Admin Dashboard

Visual site builder for your Real Estate website. React + Express + MongoDB.

---

## 🚀 RUN IN 3 STEPS

### Step 1 — Install
```bash
npm install
```

### Step 2 — Set MongoDB in .env
```
MONGODB_URI=mongodb+srv://YOUR_USER:YOUR_PASS@cluster0.xxx.mongodb.net/super_admin_db
```
Free MongoDB → https://cloud.mongodb.com

### Step 3 — Start Everything
```bash
npm run dev
```
Dashboard → http://localhost:5173
Password  → admin123

Both frontend AND backend start together with one command.

---

## ENV VARIABLES (.env file)

| Variable              | What it does                     | Default                    |
|-----------------------|----------------------------------|----------------------------|
| MONGODB_URI           | Your MongoDB connection string   | (required)                 |
| PORT                  | Backend API port                 | 4000                       |
| VITE_ADMIN_PASSWORD   | Dashboard login password         | admin123                   |
| JWT_SECRET            | Security key (make it random)    | (required)                 |
| CLIENT_URL            | Dashboard URL (for CORS)         | http://localhost:5173      |
| VITE_SITE_URL         | Your real estate site URL        | http://localhost:5174      |
| VITE_API_BASE_URL     | API base URL                     | http://localhost:4000      |

---

## CONNECT TO YOUR REAL SITE

Open CONNECT-TO-WEBSITE.md — copy the prompt inside and paste it to Claude.
It tells Claude exactly how to wire your real estate site to this admin backend.

---

## PANELS

| Panel           | What you can do                                      |
|-----------------|------------------------------------------------------|
| Overview        | Stats dashboard, quick links                         |
| Page Manager    | Add / delete / reorder / hide pages                  |
| Visual Builder  | Drag sections, edit text/colors/images, device views |
| Media Library   | Upload images & videos, copy URLs for builder        |
| Form Builder    | Edit contact/visit form fields live                  |
| Submissions     | Read all visitor form entries                        |
| SEO Manager     | Edit meta title, description, slug per page          |
| Site Settings   | Colors, fonts, logo, social links                    |
