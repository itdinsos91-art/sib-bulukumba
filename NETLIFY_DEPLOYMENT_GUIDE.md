# Panduan Deployment SIB ke Netlify

## 📋 Prerequisites

Sebelum deploy, pastikan Anda memiliki:
- [x] Akun Netlify
- [x] Project Supabase dengan PostgreSQL database
- [x] Akun GitHub/GitLab/Bitbucket (untuk auto-deploy)

---

## 🔧 Step 1: Setup Database (Supabase)

### 1.1 Dapatkan DATABASE_URL

1. Buka [Supabase Dashboard](https://supabase.com/dashboard)
2. Pilih project Anda
3. Klik **Settings** → **Database**
4. Scroll ke **Connection string** section
5. Pilih **URI** tab
6. Copy connection string, formatnya seperti:
   ```
   postgresql://postgres.[PROJECT_REF]:[YOUR_PASSWORD]@aws-0-us-east-1.pooler.supabase.com:5432/postgres
   ```
7. **PENTING:** Ganti `[YOUR_PASSWORD]` dengan password database Anda

### 1.2 Generate Prisma Client di Production

Setelah deploy ke Netlify, jalankan:
```bash
bun run db:generate
bun run db:push
```

---

## 🔐 Step 2: Setup Environment Variables di Netlify

Di Netlify Dashboard (https://app.netlify.com):

### 2.1 Buka Environment Variables

1. Buka site Anda: `https://icafehybridhub.netlify.app`
2. Klik **Site settings**
3. Scroll ke **Environment variables**
4. Klik **Add variable**

### 2.2 Add Variables

Tambahkan environment variables berikut:

| Variable | Value |
|----------|-------|
| `DATABASE_URL` | `postgresql://postgres.[PROJECT_REF]:[YOUR_PASSWORD]@aws-0-us-east-1.pooler.supabase.com:5432/postgres` |
| `NEXTAUTH_SECRET` | `nvh4qBp059jBTWzKvKAbbnrddVRtvWJLNZxQGgzH4OE=` |
| `NEXTAUTH_URL` | `https://icafehybridhub.netlify.app` |
| `NODE_ENV` | `production` |

⚠️ **PENTING:** Ganti `[YOUR_PASSWORD]` dan `[PROJECT_REF]` dengan nilai sebenarnya dari Supabase.

---

## 📦 Step 3: Deploy ke Netlify

### Option A: Deploy via Netlify CLI (Disarankan)

#### 3.1 Install Netlify CLI

```bash
npm install -g netlify-cli
# atau
bun add -g netlify-cli
```

#### 3.2 Login ke Netlify

```bash
netlify login
```

#### 3.3 Initialize Project

```bash
cd /home/z/my-project
netlify init
```

Pilih opsi:
- Create & configure a new site
- Team: pilih team Anda
- Site name: `icafehybridhub`
- Build command: `bun run build`
- Directory to deploy: `.next`

#### 3.4 Deploy

```bash
netlify deploy --prod
```

---

### Option B: Deploy via Git (Disarankan untuk Auto-Deploy)

#### 3.1 Push Code ke Git Repository

```bash
# Jika belum ada git repo
git init
git add .
git commit -m "Initial commit: SIB Bulukumba"

# Push ke GitHub/GitLab/Bitbucket
git remote add origin https://github.com/username/repo.git
git branch -M main
git push -u origin main
```

#### 3.2 Connect Netlify ke Git

1. Buka [Netlify Dashboard](https://app.netlify.com)
2. Klik **Add new site** → **Import an existing project**
3. Pilih GitHub/GitLab/Bitbucket
4. Pilih repository Anda
5. Configure build settings:
   - **Build command:** `bun run build`
   - **Publish directory:** `.next`
6. Klik **Deploy site**

---

## 🔧 Step 4: Post-Deployment Setup

### 4.1 Setup Database di Production

Setelah deploy sukses, Anda perlu setup database:

#### Option A: Via Netlify CLI

```bash
# Generate Prisma Client
netlify exec "bun run db:generate"

# Push schema ke production database
netlify exec "bun run db:push"

# (Optional) Seed database dengan sample data
netlify exec "bun run db:seed"
```

#### Option B: Via Netlify Dashboard Functions

1. Buka **Site Functions** di Netlify Dashboard
2. Klik **Deploy key**
3. Buka terminal dan run:
   ```bash
   # Set environment variables untuk build
   export DATABASE_URL="postgresql://..."
   export NEXTAUTH_SECRET="..."
   export NEXTAUTH_URL="https://icafehybridhub.netlify.app"

   # Generate Prisma Client
   bun run db:generate

   # Push schema
   bun run db:push

   # Seed database
   bun run db:seed
   ```

### 4.2 Verify Deployment

1. Buka https://icafehybridhub.netlify.app
2. Test login dengan akun default:
   - **Admin:** admin@sib.go.id / Admin1234
   - **OPD:** opd@sib.go.id / Opd1234
   - **Penilai:** penilai@sib.go.id / Penilai1234
   - **User:** user@sib.go.id / User1234

---

## 🧪 Step 5: Testing Production

### 5.1 Test Authentication

- [ ] Login dengan berbagai roles
- [ ] Test logout
- [ ] Verify session management

### 5.2 Test Dashboards

- [ ] Admin Dashboard - https://icafehybridhub.netlify.app/dashboard
- [ ] OPD Dashboard - https://icafehybridhub.netlify.app/opd
- [ ] Evaluator Dashboard - https://icafehybridhub.netlify.app/evaluator-dashboard

### 5.3 Test API Routes

- [ ] `/api/statistics`
- [ ] `/api/innovations`
- [ ] `/api/evaluations`
- [ ] `/api/auth/*`

---

## 🐛 Troubleshooting

### Issue 1: Build Error - "Middleware deprecated"

**Solusi:** File `netlify.toml` sudah disiapkan untuk fix ini. Jika masih error, cek `netlify.toml` di root project.

### Issue 2: Database Connection Failed

**Solusi:**
1. Verify DATABASE_URL di Netlify environment variables
2. Pastikan password database Supabase benar
3. Check connection pool settings di Supabase

### Issue 3: Prisma Client Not Found

**Solusi:**
```bash
# Generate Prisma Client
bun run db:generate
```

### Issue 4: Session Not Persisting

**Solusi:**
1. Verify `NEXTAUTH_SECRET` dan `NEXTAUTH_URL` di Netlify
2. Pastikan cookies di-set dengan benar (httpOnly, secure)

---

## 📝 Environment Variables Checklist

Sebelum deploy, pastikan ini sudah di-set:

- [ ] `DATABASE_URL` - Full PostgreSQL connection string dari Supabase
- [ ] `NEXTAUTH_SECRET` - `nvh4qBp059jBTWzKvKAbbnrddVRtvWJLNZxQGgzH4OE=`
- [ ] `NEXTAUTH_URL` - `https://icafehybridhub.netlify.app`
- [ ] `NODE_ENV` - `production`

---

## 🚀 Quick Deploy Command

Jika semua sudah siap, run command ini untuk deploy:

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod
```

---

## 📞 Support

Jika mengalami masalah:
1. Cek Netlify Functions logs
2. Cek browser console untuk errors
3. Verify environment variables di Netlify Dashboard
4. Check database connection di Supabase Dashboard

---

**Last Updated:** 2025-01-XX
**Project:** Sistem Inovasi Bulukumba (SIB)
