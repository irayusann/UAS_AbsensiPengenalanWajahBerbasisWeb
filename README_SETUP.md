# Sistem Absensi Pengenalan Wajah Berbasis Web
## Panduan Setup dan Instalasi

---

## 📋 REQUIREMENTS (Apa yang Harus Diinstall)

Sebelum menjalankan sistem ini, pastikan sudah memiliki:

### **1. Web Server + PHP**
- **XAMPP** (recommended) - Download dari https://www.apachefriends.org
  - Include: Apache, MySQL/MariaDB, PHP
  - Versi minimum: XAMPP 7.4+ (PHP 7.4+)
  - Atau bisa menggunakan **WAMPServer** atau **Laragon** (alternatif)

### **2. Database**
- **MySQL/MariaDB** (included dalam XAMPP)
- Versi minimum: MySQL 5.7+

### **3. Browser**
- **Google Chrome**, **Firefox**, atau **Microsoft Edge** (versi terbaru)
- Harus support: WebRTC, Camera API, JavaScript modern

### **4. Hardware**
- **Webcam/Kamera** (built-in di laptop atau external USB camera)
- Koneksi internet yang stabil

### **5. Software Tambahan (Optional)**
- **Git** - Untuk clone repository
- **Text Editor** - VS Code, Sublime Text, atau Notepad++

---

## 🔧 STEP-BY-STEP INSTALASI

### **Step 1: Install XAMPP**

1. Download XAMPP dari https://www.apachefriends.org
2. Pilih versi Windows (installer .exe)
3. Jalankan installer, next-next hingga selesai
4. Install ke folder default: `C:\xampp`
5. Setelah selesai, buka **XAMPP Control Panel**
   - Start **Apache** module
   - Start **MySQL** module
   - Pastikan status keduanya berwarna hijau

### **Step 2: Setup Sistem Absensi**

#### **Opsi A: Download File Zip**
1. Extract file `absensi-system.zip` ke folder:
   ```
   C:\xampp\htdocs\absensi
   ```

2. Folder struktur harus seperti ini:
   ```
   C:\xampp\htdocs\absensi\
   ├── api/
   ├── assets/
   ├── config/
   ├── scripts/
   ├── uploads/
   ├── index.html
   ├── script.js
   ├── styles.css
   ├── configDB.php
   ├── init.php
   └── ... (file lainnya)
   ```

#### **Opsi B: Clone dari GitHub** (jika sudah di-upload)
```bash
cd C:\xampp\htdocs
git clone https://github.com/username/absensi-system.git absensi
cd absensi
```

### **Step 3: Setup Database**

#### **Method 1: Menggunakan phpMyAdmin (GUI)**

1. Buka browser, ketik: `http://localhost/phpmyadmin`
2. Login dengan:
   - **Username**: `root`
   - **Password**: (kosong/blank - default XAMPP)
3. Klik menu **"SQL"** di tab atas
4. Copy-paste isi file `absensi_db.sql` (berada di folder absensi)
5. Klik **"Go"** untuk execute
6. Tunggu sampai database terbuat

#### **Method 2: Menggunakan Command Line**
```bash
cd C:\xampp\mysql\bin
mysql -u root < C:\xampp\htdocs\absensi\absensi_db.sql
```

### **Step 4: Konfigurasi Koneksi Database**

1. Buka file `C:\xampp\htdocs\absensi\config\db.php` dengan text editor
2. Pastikan konfigurasi seperti ini:
   ```php
   $db_host = "localhost";      // Host database
   $db_user = "root";            // Username MySQL
   $db_password = "";            // Password (kosong default XAMPP)
   $db_name = "absensi_system";  // Nama database
   ```
3. **Jangan ubah** jika menggunakan XAMPP default
4. Simpan file

### **Step 5: Setup Super Admin (Pengguna Pertama)**

1. Buka browser: `http://localhost/absensi/setup-admin.php`
2. Isi form:
   - **Nama Admin**: (nama lengkap)
   - **Email**: (email admin)
   - **Username**: (untuk login)
   - **Password**: (minimal 6 karakter)
3. Klik **"Create Super Admin"**
4. Jika berhasil, akan muncul pesan: *"Super admin created successfully"*

---

## 🚀 MENJALANKAN SISTEM

### **Cara 1: Akses via Browser (Recommended)**

1. Buka **XAMPP Control Panel**
   - Pastikan Apache dan MySQL sudah **START** (berwarna hijau)

2. Buka browser, ketik:
   ```
   http://localhost/absensi/
   ```

3. Halaman login akan muncul
   - **Username**: (sesuai yang dibuat di Step 5)
   - **Password**: (sesuai yang dibuat di Step 5)

### **Cara 2: Akses dari Komputer Lain (Localhost)**

Jika ingin akses dari komputer/HP lain di jaringan yang sama:

1. Cari IP Address komputer server:
   ```bash
   ipconfig
   ```
   Lihat IPv4 Address (misal: 192.168.1.100)

2. Dari komputer lain, akses:
   ```
   http://192.168.1.100/absensi/
   ```

---

## 📊 LOGIN CREDENTIALS (Username & Password)

### **Super Admin Account**
- **Username**: (yang dibuat di Step 5)
- **Password**: (yang dibuat di Step 5)

### **Default Account (jika ada)**
Periksa file `SETUP_SUPERADMIN.md` untuk detail lebih lanjut.

---

## ✅ TESTING SISTEM

Setelah login berhasil:

### **Test Fitur Absensi**

1. **Absensi Karyawan**
   - Buka page "Absensi"
   - Klik tombol "Ambil Foto"
   - Izinkan akses kamera browser
   - Sistem akan deteksi wajah otomatis
   - Klik "Konfirmasi Absensi"
   - Seharusnya muncul "Absensi berhasil"

2. **Monitoring Admin**
   - Buka page "Monitoring"
   - Lihat list absensi hari ini dengan foto

3. **Riwayat Absensi**
   - Buka page "Riwayat"
   - Filter berdasarkan tanggal/karyawan
   - Lihat detail dengan foto

### **Test API (Optional)**

Jalankan test script:
```bash
bash C:\xampp\htdocs\absensi\test-api.sh
```

Atau buka file `test-system.php`:
```
http://localhost/absensi/test-system.php
```

---

## 🔐 KEAMANAN & TIPS

1. **Ubah Default Password**
   - Jangan gunakan password yang mudah ditebak
   - Minimal 8 karakter (gabung huruf, angka, simbol)

2. **Backup Database Regularly**
   - Export database via phpMyAdmin setiap minggu
   - Simpan di lokasi aman

3. **Izin Akses Kamera**
   - Browser akan minta izin akses kamera pertama kali
   - Klik "Allow" untuk lanjutkan
   - Jika blocked, ubah setting browser di Privacy & Security

4. **Koneksi Internet**
   - Sistem butuh internet untuk inisialisasi pertama
   - Setelah itu bisa run offline (jika sudah lokal)

---

## 🐛 TROUBLESHOOTING

### **Masalah: "Database connection failed"**
- Pastikan MySQL di XAMPP sudah **START**
- Cek konfigurasi di `config/db.php`
- Verifikasi nama database: `absensi_system`

### **Masalah: "Halaman blank/error 500"**
- Cek error log: `C:\xampp\apache\logs\error.log`
- Pastikan PHP versi 7.4+
- Enable PHP extensions: `curl`, `gd`, `fileinfo`

### **Masalah: "Kamera tidak terdeteksi"**
- Cek setting browser privacy: Allow kamera access
- Gunakan HTTPS untuk produksi (localhost OK untuk testing)
- Test di browser lain (Chrome recommended)

### **Masalah: "Foto tidak tersimpan"**
- Pastikan folder `uploads/` ada dan writable
- Linux/Mac: `chmod 755 uploads/`
- Windows: Check folder properties > Security

### **Masalah: "Error 403 - Access Forbidden"**
- Cek file permissions di folder `htdocs/absensi/`
- Delete `.htaccess` jika ada dan cause issue
- Restart Apache

---

## 📞 SUPPORT & DOCUMENTATION

- **Backend API Docs**: `api/` folder - lihat file PHP untuk endpoint
- **Frontend Code**: `assets/`, `script.js` - JavaScript untuk fitur kamera
- **Database Schema**: `absensi_db.sql` - struktur tabel

---

## ⚙️ TEKNOLOGI STACK

| Komponen | Teknologi |
|----------|-----------|
| Backend | PHP 7.4+ |
| Database | MySQL 5.7+ |
| Frontend | HTML5, CSS3, JavaScript |
| Kamera API | WebRTC / Camera API |
| Server | Apache (via XAMPP) |

---

## 📝 CATATAN PENTING

1. **Localhost Setup**: Sistem ini sudah siap untuk running di localhost/lokal network
2. **Produksi**: Untuk production/internet public, butuh:
   - VPS/Hosting dengan SSL certificate
   - Domain name
   - Konfigurasi additional security

3. **Backup Penting**:
   - Backup folder `uploads/` (tempat simpan foto)
   - Backup database via phpMyAdmin/export

4. **Performance**:
   - Untuk 100+ karyawan: pertimbangkan upgrade ke dedicated server
   - Monitor database size regularly

---

**Last Updated**: 2026-06-11
**Version**: 1.0

Jika ada pertanyaan lebih lanjut, silakan hubungi support atau dokumentasi di folder project ini.
