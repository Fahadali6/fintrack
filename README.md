# 💰 FinTrack — Family Expense Manager

A clean, modern expense management app built with **Next.js 14** + **Supabase (PostgreSQL)**.  
Track income and expenses for two separate accounts with a combined dashboard. Data persists in the cloud across all devices.

---

## Features

- ✅ Add, edit, and delete transactions
- 👤 Separate accounts (My Account & Brother's Account)
- 📊 Combined total balance dashboard
- 🗂 Full transaction history with filters
- ☁️ Cloud database via Supabase (data never lost)
- 📱 Responsive design (mobile + desktop)

---

## Project Structure

```
fintrack/
├── app/
│   ├── api/
│   │   └── transactions/
│   │       ├── route.js          # GET all, POST new
│   │       └── [id]/route.js     # PATCH edit, DELETE
│   ├── layout.js
│   ├── page.js                   # Main page (Supabase-connected)
│   └── globals.css
├── components/
│   ├── Header.jsx
│   ├── NavTabs.jsx
│   ├── Dashboard.jsx
│   ├── History.jsx
│   ├── TransactionRow.jsx
│   ├── TransactionModal.jsx
│   └── DeleteModal.jsx
├── lib/
│   ├── supabase.js               # Supabase client
│   ├── constants.js
│   └── utils.js
├── supabase/
│   └── schema.sql                # Run this in Supabase SQL Editor first!
├── .env.local                    # Your Supabase keys (fill this in)
├── jsconfig.json
├── package.json
└── next.config.js
```

---

## Setup Guide

### Step 1 — Create a Supabase project

1. Go to https://supabase.com and sign up (free)
2. Click New Project, give it a name (e.g. fintrack)
3. Wait about 1 minute for the project to be ready

### Step 2 — Create the database table

1. In your Supabase project go to SQL Editor → New Query
2. Copy and paste the full contents of supabase/schema.sql
3. Click Run — this creates the transactions table and seeds sample data

### Step 3 — Get your API keys

1. Go to Project Settings → API
2. Copy your Project URL and anon public key

### Step 4 — Add keys to .env.local

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Step 5 — Install and run

```bash
npm install
npm run dev
```

Open http://localhost:3000 and your app is live with Supabase!

---

## API Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/transactions | Fetch all transactions |
| POST | /api/transactions | Create a new transaction |
| PATCH | /api/transactions/:id | Update a transaction |
| DELETE | /api/transactions/:id | Delete a transaction |

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| Next.js 14 | Framework (App Router) |
| React 18 | UI library |
| Supabase | PostgreSQL cloud database |
| @supabase/supabase-js | Supabase client SDK |
