# 🚀 Cara Menambah Akun Super Admin

Sistem absensi memerlukan **minimal 1 akun Super Admin** untuk mengakses fitur admin (manage user, dashboard, dll).

## Masalah Umum
- ❌ Saat publikasi tidak ada akun Super Admin
- ❌ Akun yang ada hanya "administrator" atau "karyawan", bukan "superadmin"
- ❌ Tidak bisa akses menu admin/dashboard

## Solusi: Ada 2 Cara

### 🟢 Cara 1: Pakai Web UI (Paling Mudah - Untuk Semua Orang)

1. **Buka di browser**: 
   ```
   https://yourdomain.com/setup-admin.php
   ```

2. **Isi form "Buat Akun Super Admin Baru"**:
   - Nama: Ahmad Wijaya
   - Email: admin@company.com  
   - Password: admin123456
   - Nomor Telepon: (opsional)

3. **Klik tombol "✓ Buat Super Admin Baru"**

4. **Catat data login yang tertera**

5. **Login ke sistem dengan email/password yang baru dibuat**

6. **Hapus file `setup-admin.php`**:
   - Gunakan FTP, SSH, atau File Manager dari hosting panel
   - File ini adalah security risk jika dibiarkan di production

---

### 🟠 Cara 2: Pakai Terminal/SSH (Untuk Developer/Hosting dengan SSH)

```bash
# Login ke server via SSH, lalu:
cd /path/to/public_html/absensi

# Run script ini:
php add-superadmin.php admin@company.com admin123456 "Ahmad Wijaya"
```

**Contoh output yang akan muncul**:
```
✅ Super Admin berhasil dibuat!
═══════════════════════════════════════════════════════
User ID:   1
Email:     admin@company.com
Nama:      Ahmad Wijaya
Role:      superadmin
Status:    active
═══════════════════════════════════════════════════════
```

**Argumen script**:
```
php add-superadmin.php <email> <password> <nama> [telepon]

Contoh:
php add-superadmin.php admin@example.com admin123 "Direktur Utama" "081234567890"
```

---

## ✅ Verifikasi Akun Sudah Terbuat

**Cara 1: Via Web UI**
- Buka `setup-admin.php` lagi
- Scroll ke bawah → "Akun Super Admin yang Terdaftar"
- Akan menampilkan list semua Super Admin di sistem

**Cara 2: Via Database**
- Buka phpMyAdmin atau MySQL client
- Query: `SELECT * FROM users WHERE role = 'superadmin';`

---

## 🚨 Penting!

| Langkah | Wajib? | Keterangan |
|---------|--------|-----------|
| Membuat Super Admin | ✅ **WAJIB** | Sistem tidak bisa jalan tanpa ini |
| Hapus `setup-admin.php` | ✅ **WAJIB** | Security risk, bisa diakses siapa saja |
| Hapus `add-superadmin.php` | ✅ **WAJIB** | Sama, security risk |
| Ganti password default | ✅ **WAJIB** | Gunakan password yang kuat |

---

## 🔒 Security Checklist

- [ ] Akun Super Admin sudah dibuat
- [ ] Sudah bisa login dengan akun Super Admin
- [ ] File `setup-admin.php` sudah dihapus
- [ ] File `add-superadmin.php` sudah dihapus
- [ ] Password yang digunakan cukup kuat (min 8 karakter, mix huruf+angka+simbol)
- [ ] Hanya Super Admin tertentu yang tahu passwordnya

---

## Troubleshooting

### "Error: Email sudah terdaftar"
- Email yang dimasukkan sudah ada di database
- Gunakan email yang berbeda atau
- Gunakan "Reset Password Admin Existing" untuk reset password akun lama

### "Error: Password minimal 6 karakter"
- Password terlalu pendek
- Gunakan password minimal 6 karakter (lebih baik 8+ dengan mix tipe karakter)

### "Belum ada akun Super Admin!"
- Status OK, lanjutkan dengan membuat akun baru

### Lupa Password Super Admin?
- Buka `setup-admin.php`
- Gunakan form "Reset Password Admin Existing"
- Masukkan email Super Admin dan password baru
- Klik "🔄 Reset Password"

### Tidak bisa akses `setup-admin.php`
- Pastikan URL benar: `https://yourdomain.com/setup-admin.php`
- Pastikan file `setup-admin.php` ada di root folder aplikasi
- Check dengan FTP atau File Manager di hosting panel

---

## Demo/Test Credentials (Jika Ada)

Biasanya untuk development, ada akun demo:
- Email: `admin@example.com`
- Password: `admin123`

**Jangan gunakan untuk production!** Buat akun admin baru Anda sendiri.

---

📚 **Untuk info lebih lengkap**: Baca file `DEPLOYMENT_GUIDE.md` di folder utama
