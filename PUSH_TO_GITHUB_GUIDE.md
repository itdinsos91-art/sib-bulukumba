# Panduan Push Code ke GitHub

## 📝 Cara Push Code (Pilih Salah Satu)

---

### Option 1: Menggunakan Personal Access Token (PAT) - REKOMENDASI

#### Step 1: Generate Personal Access Token di GitHub

1. Buka https://github.com/settings/tokens
2. Klik **Generate new token** → **Generate new token (classic)**
3. **Note:** `SIB Bulukumba Deployment`
4. **Expiration:** Pilih `No expiration` atau pilih tanggal jauh di masa depan
5. **Scopes:** Check box:
   - ✅ `repo` (Full control of private repositories)
   - ✅ `workflow` (Update GitHub Action workflows)
6. Klik **Generate token**
7. **COPY TOKEN ini!** (Contoh: `ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`)
   - ⚠️ **Simpan token ini, tidak akan muncul lagi!**

#### Step 2: Push Code

Buka terminal di komputer Anda (bukan terminal di server ini) dan run:

```bash
# Masuk ke project directory
cd /home/z/my-project

# Push ke GitHub (akan diminta username dan password/token)
git push -u origin main

# Username: GitHub username Anda (itdinsos91-art)
# Password: Personal Access Token yang baru dibuat
```

---

### Option 2: Menggunakan GitHub CLI - Paling Mudah

#### Step 1: Install GitHub CLI

Di komputer Anda:

**Windows:**
```bash
winget install GitHub.cli
```

**Mac:**
```bash
brew install gh
```

**Linux:**
```bash
sudo apt install gh
```

#### Step 2: Login ke GitHub

```bash
gh auth login
```

Follow instruksi:
1. What account? → `GitHub.com`
2. What is your preferred protocol? → `HTTPS`
3. Authenticate? → `Login with a web browser`
4. Browser akan terbuka, authorize GitHub CLI

#### Step 3: Push Code

```bash
cd /home/z/my-project
git push -u origin main
```

---

### Option 3: Menggunakan SSH Key - Lebih Aman

#### Step 1: Generate SSH Key

```bash
ssh-keygen -t ed25519 -C "itdinsos91-art@github.com"
```

Press Enter untuk semua default.

#### Step 2: Copy SSH Public Key

```bash
cat ~/.ssh/id_ed25519.pub
```

Copy output yang ditampilkan.

#### Step 3: Add SSH Key ke GitHub

1. Buka https://github.com/settings/keys
2. Klik **New SSH key**
3. **Title:** `SIB Bulukumba`
4. **Key:** Paste SSH public key dari Step 2
5. Klik **Add SSH key**

#### Step 4: Change Remote URL dan Push

```bash
cd /home/z/my-project
git remote set-url origin git@github.com:itdinsos91-art/sib-bulukumba.git
git push -u origin main
```

---

## 🚀 Quick Summary: Cara Paling Cepat

Gunakan **Option 2 (GitHub CLI)** jika Anda ingin cara paling cepat:

1. Install GitHub CLI
2. Run: `gh auth login`
3. Push: `git push -u origin main`

---

## ✅ Verifikasi Push Berhasil

Setelah push sukses, buka:
https://github.com/itdinsos91-art/sib-bulukumba

Anda harus melihat semua file project sudah muncul di GitHub.

---

## 📝 GitHub Repository Info

- **URL:** https://github.com/itdinsos91-art/sib-bulukumba.git
- **Owner:** itdinsos91-art
- **Name:** sib-bulukumba

---

## ❓ Butuh Bantuan?

Jika mengalami error saat push:

### Error: "Permission denied (publickey)"
**Solusi:** Gunakan Option 2 (GitHub CLI) atau Option 3 (SSH Key)

### Error: "Authentication failed"
**Solusi:**
1. Generate Personal Access Token baru (Option 1)
2. Pastikan token memiliki scope `repo`
3. Gunakan token sebagai password saat diminta

### Error: "Repository not found"
**Solusi:**
1. Pastikan URL remote benar: `git remote -v`
2. Pastikan repository sudah dibuat di GitHub
3. Pastikan Anda punya akses ke repository

---

**Next Step Setelah Push Berhasil:**
Hubungkan Netlify ke GitHub (STEP 2)
