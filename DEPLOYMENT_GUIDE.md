# Deployment Guide - Sistem Absensi Pengenalan Wajah

## Overview
This guide helps you deploy the attendance system to a live server. The system has been updated to support dynamic configuration for different deployment environments.

## Key Fixes Applied

### 1. **Dynamic API Base URL**
- The API endpoint is now calculated dynamically based on the application's location
- Works with subdirectory deployments (e.g., `example.com/absensi/`)
- **File**: `script.js` - Uses `getApiBase()` function

### 2. **CORS Configuration**
- All API files now allow any origin by default (permissive for published environments)
- For stricter security on production, set the `APP_ALLOWED_ORIGINS` environment variable
- **Files**: All files in `api/` folder
- **Default**: Allows all origins (`Access-Control-Allow-Origin: *`)
- **Secure Mode**: Set `APP_ALLOWED_ORIGINS='https://yourdomain.com,https://www.yourdomain.com'`

### 3. **Database Configuration**
- Database credentials now support environment variables
- **File**: `config/db.php`
- **Default Values** (for local development):
  - DB_HOST: localhost
  - DB_USER: root
  - DB_PASS: (empty)
  - DB_NAME: absensi_db

## Deployment Steps

### Step 1: Upload Files to Server
```bash
# Upload all files to your web server's public directory
# Example: /public_html/ or /htdocs/
```

### Step 2: Configure Environment Variables (Hosting Panel)

Set these environment variables in your hosting control panel (cPanel, Plesk, etc.):

```
DB_HOST=your_database_host
DB_USER=your_database_username
DB_PASS=your_database_password
DB_NAME=your_database_name
APP_ENV=production
APP_ALLOWED_ORIGINS=https://yourdomain.com,https://www.yourdomain.com
```

**Alternative**: Create a `.env` file (if your hosting supports it):
```
DB_HOST=your_database_host
DB_USER=your_database_username
DB_PASS=your_database_password
DB_NAME=your_database_name
APP_ENV=production
APP_ALLOWED_ORIGINS=https://yourdomain.com,https://www.yourdomain.com
```

### Step 3: Verify Permissions
```bash
# Ensure the uploads directory is writable for photos
chmod 755 uploads/
chmod 755 uploads/attendance/
```

### Step 4: Setup Super Admin Account (PENTING!)

Sistem **HARUS** memiliki akun Super Admin untuk mengakses fitur admin. Ada 2 cara setup:

#### Cara A: Menggunakan Web UI (Mudah)
1. Buka di browser: `https://yourdomain.com/setup-admin.php`
2. Isi form "Buat Akun Super Admin Baru"
   - Nama Lengkap: (nama Anda)
   - Email: admin@yourdomain.com
   - Password: (password yang kuat, min 6 karakter)
3. Klik tombol "Buat Super Admin Baru"
4. Catat email dan password yang dibuat
5. **PENTING**: Hapus file `setup-admin.php` setelah selesai!

#### Cara B: Menggunakan Terminal/SSH (Untuk Developer)
```bash
# SSH ke server Anda, lalu jalankan:
cd /public_html/absensi  # atau sesuai path aplikasi Anda
php add-superadmin.php admin@company.com admin123 "Ahmad Wijaya"
```

**Contoh output:**
```
✅ Super Admin berhasil dibuat!
═══════════════════════════════════════════════════
User ID:   1
Email:     admin@company.com
Nama:      Ahmad Wijaya
Role:      superadmin
Status:    active
═══════════════════════════════════════════════════
```

#### Verifikasi Akun Terbuat
Cek file `setup-admin.php` - bagian "Akun Super Admin yang Terdaftar" akan menampilkan list admin.

### Step 5: Test the Application
1. Visit: `https://yourdomain.com/` (or your application URL)
2. Try logging in with test credentials
3. Test the camera/facial recognition feature
4. Test attendance check-in/check-out

### Step 5: Check Browser Console
If attendance is still not working:
1. Open Developer Tools (F12)
2. Go to Console tab
3. Look for errors mentioning failed API calls
4. Check Network tab to see actual API requests

## Common Issues & Solutions

### Issue 0: "Tidak ada akun Super Admin / Tidak bisa akses menu admin"
**Masalah**: 
- Saat publikasi, akun yang tersedia bukan Super Admin (misalnya administrator/karyawan)
- Tidak bisa mengakses fitur admin

**Solusi**:
- Buka `https://yourdomain.com/setup-admin.php`
- Gunakan form "Buat Akun Super Admin Baru"
- Atau gunakan terminal: `php add-superadmin.php admin@company.com password123 "Nama Admin"`
- Login dengan akun Super Admin yang baru dibuat
- Hapus file `setup-admin.php` setelah selesai

### Issue 1: "API calls not working" / "Network error"
**Solution**:
- Check if `APP_ALLOWED_ORIGINS` is configured correctly
- Verify the server allows CORS requests
- Check API files have correct CORS headers

### Issue 2: "Camera not working after publishing"
**Solution**:
- The application must be served over HTTPS (required for camera access)
- Update your hosting to use SSL certificate
- Some shared hosting providers may block camera access

### Issue 3: "Database connection failed"
**Solution**:
- Verify DB_HOST, DB_USER, DB_PASS environment variables
- Ensure database exists or server can create it
- Check that PHP can connect to database
- Some hosting requires different DB_HOST (not localhost)

### Issue 4: "Photos not uploading"
**Solution**:
- Check `uploads/` directory exists and is writable
- Verify `uploads/attendance/` exists and is writable
- Check server's upload_max_filesize setting

## Environment Variables Reference

| Variable | Default | Description |
|----------|---------|-------------|
| DB_HOST | localhost | Database server address |
| DB_USER | root | Database username |
| DB_PASS | (empty) | Database password |
| DB_NAME | absensi_db | Database name |
| APP_ENV | production | Environment: 'production' or 'development' |
| APP_ALLOWED_ORIGINS | * (all) | Comma-separated list of allowed origins |

## Security Notes

### ⚠️ CRITICAL: Delete Setup Files After Deployment
Setelah berhasil membuat akun Super Admin, **SEGERA HAPUS** file-file ini:
- `setup-admin.php` - Web UI untuk setup admin
- `add-superadmin.php` - CLI tool untuk setup admin

File-file ini adalah **security risk** jika dibiarkan di production!

```bash
# Hapus file setup (lakukan via FTP, SSH, atau file manager hosting)
rm setup-admin.php
rm add-superadmin.php
```

### For Production:
1. **Always use HTTPS** - Required for facial recognition camera access
2. **Set APP_ALLOWED_ORIGINS** - Restrict to your domain(s)
3. **Use strong database passwords** - Don't use default credentials
4. **Keep framework files updated** - Apply PHP security patches
5. **Hide .sql files** - Add to .htaccess to prevent access
6. **Disable debug mode** - Ensure APP_ENV is not 'development'

### Add to .htaccess for security:
```apache
# Deny access to database files
<FilesMatch "\.sql$">
    Order allow,deny
    Deny from all
</FilesMatch>

# Deny access to .env files
<FilesMatch "^\.env">
    Order allow,deny
    Deny from all
</FilesMatch>
```

## Testing Checklist

- [ ] Application loads without errors
- [ ] Login works with test credentials
- [ ] Camera/facial recognition works
- [ ] Can check-in/check-out successfully
- [ ] Photos are saved correctly
- [ ] Attendance history displays properly
- [ ] Admin can manage users
- [ ] Profile editing works
- [ ] Logout functionality works
- [ ] Console shows no errors (F12)

## Support

If you encounter issues:
1. Check browser console (F12) for error messages
2. Check server error logs
3. Verify all environment variables are set
4. Ensure database is accessible
5. Confirm HTTPS is enabled (for camera)

## Quick Troubleshooting Command

Run this in browser console to check API connectivity:
```javascript
fetch('./api/health.php')
  .then(r => r.json())
  .then(d => console.log('API Status:', d))
  .catch(e => console.error('API Error:', e));
```

---

**Last Updated**: April 2026
**Version**: 2.0 (Updated for published deployments)
