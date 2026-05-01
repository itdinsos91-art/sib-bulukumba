# Quick Deployment Guide - Netlify

## 🔑 Environment Variables yang Dibutuhkan

Buka https://app.netlify.com/sites/icafehybridhub/settings/variables dan tambahkan:

| Variable | Value |
|----------|-------|
| `DATABASE_URL` | `postgresql://postgres.vpfyqdsznakvdyjnvarn:Fs1otxsNq0P9NCLB@db.vpfyqdsznakvdyjnvarn.supabase.co:5432/postgres` |
| `NEXTAUTH_SECRET` | `nvh4qBp059jBTWzKvKAbbnrddVRtvWJLNZxQGgzH4OE=` |
| `NEXTAUTH_URL` | `https://icafehybridhub.netlify.app` |
| `NODE_ENV` | `production` |

---

## 🚀 Cara Deploy (Pilih Salah Satu)

### Option 1: Deploy via Netlify Dashboard (Rekomendasi - Paling Mudah)

#### Step 1: Push Code ke GitHub

```bash
# Jika belum ada Git repo
cd /home/z/my-project
git init
git add .
git commit -m "Initial commit: SIB Bulukumba"

# Push ke GitHub
git remote add origin https://github.com/USERNAME/YOUR-REPO.git
git branch -M main
git push -u origin main
```

#### Step 2: Connect ke Netlify

1. Buka https://app.netlify.com
2. Klik **Add new site** → **Import an existing project**
3. Pilih **GitHub**
4. Authorize Netlify jika diminta
5. Pilih repository yang baru dibuat
6. Configure build settings:
   ```
   Build command: bun run build
   Publish directory: .next
   ```
7. Klik **Deploy site**

#### Step 3: Setup Environment Variables

1. Setelah deploy selesai, buka **Site settings** → **Environment variables**
2. Add variables (lihat tabel di atas)
3. Redeploy: Klik **Deploys** → **Trigger deploy** → **Deploy site**

---

### Option 2: Deploy via Netlify CLI (Di Komputer Anda Sendiri)

#### Step 1: Install Netlify CLI (Di komputer Anda)

```bash
npm install -g netlify-cli
```

#### Step 2: Download Project dan Login

```bash
# Download project dari server/clone dari GitHub
cd /path/to/your/project

# Login ke Netlify
netlify login
```

Browser akan terbuka untuk authorize Netlify.

#### Step 3: Deploy

```bash
netlify deploy --prod
```

---

### Option 3: Manual Upload (Tidak Disarankan)

1. Build project:
   ```bash
   bun run build
   ```
2. Upload folder `.next` dan `public` ke Netlify via drag-and-drop

---

## 📊 Post-Deployment Setup

### Setup Database Production

Setelah deploy sukses, buka terminal di Netlify Functions atau di komputer Anda:

```bash
# Set environment variables (jika via terminal)
export DATABASE_URL="postgresql://postgres.vpfyqdsznakvdyjnvarn:Fs1otxsNq0P9NCLB@db.vpfyqdsznakvdyjnvarn.supabase.co:5432/postgres"
export NEXTAUTH_SECRET="nvh4qBp059jBTWzKvKAbbnrddVRtvWJLNZxQGgzH4OE="
export NEXTAUTH_URL="https://icafehybridhub.netlify.app"
export NODE_ENV="production"

# Generate Prisma Client
bun run db:generate

# Push schema ke production database
bun run db:push

# (Optional) Seed database dengan sample data
bun run db:seed
```

---

## ✅ Testing Production

### Test Authentication

Login dengan akun default:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@sib.go.id | Admin1234 |
| OPD | opd@sib.go.id | Opd1234 |
| Penilai | penilai@sib.go.id | Penilai1234 |
| User | user@sib.go.id | User1234 |

### Test Dashboards

- [ ] Admin Dashboard: https://icafehybridhub.netlify.app/dashboard
- [ ] OPD Dashboard: https://icafehybridhub.netlify.app/opd
- [ ] Evaluator Dashboard: https://icafehybridhub.netlify.app/evaluator-dashboard
- [ ] Login Page: https://icafehybridhub.netlify.app/login

---

## 🐛 Troubleshooting

### Error: "Database connection failed"

**Solusi:**
1. Verify DATABASE_URL di Netlify environment variables
2. Pastikan password database benar: `Fs1otxsNq0P9NCLB`
3. Check Supabase dashboard untuk koneksi database

### Error: "NextAuth session not working"

**Solusi:**
1. Verify NEXTAUTH_SECRET dan NEXTAUTH_URL di Netlify
2. Pastikan NEXTAUTH_URL sama dengan domain: `https://icafehybridhub.netlify.app`

### Error: "Prisma Client not found"

**Solusi:**
```bash
bun run db:generate
```

---

## 📞 Quick Summary

### Environment Variables (Copy-Paste Ready)

```
DATABASE_URL=postgresql://postgres.vpfyqdsznakvdyjnvarn:Fs1otxsNq0P9NCLB@db.vpfyqdsznakvdyjnvarn.supabase.co:5432/postgres
NEXTAUTH_SECRET=nvh4qBp059jBTWzKvKAbbnrddVRtvWJLNZxQGgzH4OE=
NEXTAUTH_URL=https://icafehybridhub.netlify.app
NODE_ENV=production
```

### Deploy Command Summary

```bash
# Via GitHub (Rekomendasi)
git push origin main  # Auto-deploy

# Via Netlify CLI
netlify deploy --prod
```

### Database Setup Command Summary

```bash
bun run db:generate  # Generate Prisma Client
bun run db:push      # Push schema ke production
bun run db:seed      # Seed dengan sample data
```

---

**Deployment Ready! 🚀**
