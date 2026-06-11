# 🎯 Sistem Absensi Face Recognition - Backend Login Integration

## ✨ Yang Baru Ditambahkan

### 1. **Database Layer** (`config/db.php`)
- ✓ MySQL connection pooling
- ✓ Auto-create database `absensi_db` jika belum ada
- ✓ Auto-create `users` table dengan encryption password
- ✓ Auto-create `sessions` table untuk token management
- ✓ Auto-seed 8 user accounts (1 Super Admin, 1 Karyawan demo, 6 sample employees)

### 2. **Authentication API** (`api/auth.php`)
Three endpoints now available:

#### POST `/absensi/api/auth.php?action=login`
```javascript
// Request
POST /absensi/api/auth.php?action=login
Content-Type: application/json

{
  "email": "admin@example.com",
  "password": "admin123"
}

// Response (200 OK)
{
  "success": true,
  "message": "Login berhasil",
  "user": {
    "id": 1,
    "email": "admin@example.com",
    "nama": "Administrator",
    "role": "superadmin"
  },
  "token": "hexadecimal_token_string",
  "expiresAt": "2026-04-16 10:30:00"
}

// Error Response (401 Unauthorized)
{
  "error": "Invalid email or password"
}
```

#### POST `/absensi/api/auth.php?action=logout`
```javascript
// Request
POST /absensi/api/auth.php?action=logout
Content-Type: application/json

{
  "token": "hexadecimal_token_string"
}

// Response (200 OK)
{
  "success": true,
  "message": "Logout berhasil"
}
```

#### GET `/absensi/api/auth.php?action=verify&token=TOKEN`
```javascript
// Request
GET /absensi/api/auth.php?action=verify&token=hexadecimal_token_string

// Response (200 OK) - Token masih valid
{
  "success": true,
  "user": {
    "id": 1,
    "email": "admin@example.com",
    "nama": "Administrator",
    "role": "superadmin"
  },
  "expiresAt": "2026-04-16 10:30:00"
}

// Response (401 Unauthorized) - Token invalid/expired
{
  "error": "Invalid or expired token"
}
```

### 3. **Frontend Integration** (`script.js`)
- ✓ Real login form validation & API calls
- ✓ Token storage di localStorage
- ✓ Auto-verify token on page load
- ✓ Real logout dengan API call
- ✓ User data persistence across sessions
- ✓ Graceful handling of token expiration

## 🚀 Quick Start

### Prerequisites
1. **XAMPP installed** and running with:
   - Apache server on
   - MySQL server on
   
2. **Absensi folder** in htdocs:
   ```
   C:\xampp\htdocs\absensi\
   ├── index.html          (fixed already)
   ├── styles.css          (fixed already)
   ├── script.js           (updated ✓)
   ├── init.php            (new - run this once)
   ├── config/
   │   └── db.php          (new - database config)
   └── api/
       └── auth.php        (new - authentication API)
   ```

### Step 1: Initialize Database
Visit this URL in your browser to initialize database:
```
http://localhost/absensi/init.php
```

You should see:
```
════════════════════════════════════════════════════════════
ABSENSI SYSTEM - API & DATABASE INITIALIZATION TEST
════════════════════════════════════════════════════════════

✓ Database initialized successfully!
  Base: absensi_db
  Host: localhost

─── Checking Tables ───────────────────
Tables in database:
  • users
  • sessions

─── Checking Users ────────────────────
[List of users with their roles]

Demo Login Accounts:
  1. Email: admin@example.com
     Password: admin123
     Role: Super Admin
  
  2. Email: karyawan@example.com
     Password: karyawan123
     Role: Karyawan
```

### Step 2: Test Login
1. Open: `http://localhost/absensi/index.html`
2. Try login dengan credentials:
   - **Super Admin:** admin@example.com / admin123
   - **Karyawan:** karyawan@example.com / karyawan123

### Step 3: Verify Features
After successful login:
- ✓ Token automatically saved to localStorage
- ✓ Dashboard displays with user's actual data
- ✓ Role-based UI shown correctly
- ✓ Logout calls API dan clear session

## 📚 Demo User Accounts

| Email | Password | Nama | Role | Divisi |
|-------|----------|------|------|--------|
| admin@example.com | admin123 | Administrator | Super Admin | IT |
| karyawan@example.com | karyawan123 | Karyawan Test | Karyawan | Operasional |
| ahmad@example.com | password123 | Ahmad Pratama | Karyawan | Operasional |
| sinta@example.com | password123 | Sinta Maharani | Karyawan | Keuangan |
| rizky@example.com | password123 | Rizky Hidayat | Karyawan | IT |
| dewi@example.com | password123 | Dewi Lestari | Karyawan | HR |
| fajar@example.com | password123 | Fajar Nugroho | Karyawan | Marketing |
| nabila@example.com | password123 | Nabila Putri | Karyawan | Customer Service |

## 🔐 Security Features

- ✓ Passwords hashed dengan bcrypt (PHP password_hash)
- ✓ Token-based session management (24-hour expiry)
- ✓ SQL prepared statements untuk prevent SQL injection
- ✓ CORS headers configured
- ✓ Session validation on page reload
- ✓ Token dari database checked against DB records

## 🔄 Architecture

```
┌─────────────────────────────────────────────┐
│          Frontend (HTML/CSS/JS)             │
│  - Login form submission                    │
│  - Token storage (localStorage)             │
│  - Auto-verify on page load                 │
└────────────────┬────────────────────────────┘
                 │ API Calls
                 │ (JSON over HTTP)
                 ▼
┌─────────────────────────────────────────────┐
│         Backend API (PHP)                   │
│  - /api/auth.php (3 endpoints)              │
│  - Password verification (bcrypt)           │
│  - Token generation & validation            │
│  - Session management                       │
└────────────────┬────────────────────────────┘
                 │ Database Queries
                 │ (SQL with prepared statements)
                 ▼
┌─────────────────────────────────────────────┐
│        MySQL Database                       │
│  - users (id, email, password, role, ...)  │
│  - sessions (id, user_id, token, expires)  │
└─────────────────────────────────────────────┘
```

## 🧪 Testing API with cURL

```bash
# Test 1: Valid Login
curl -X POST http://localhost/absensi/api/auth.php?action=login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"admin123"}'

# Test 2: Invalid Password
curl -X POST http://localhost/absensi/api/auth.php?action=login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"wrong"}'

# Test 3: Verify Token (replace TOKEN with actual token from login)
curl "http://localhost/absensi/api/auth.php?action=verify&token=TOKEN"

# Test 4: Logout
curl -X POST http://localhost/absensi/api/auth.php?action=logout \
  -H "Content-Type: application/json" \
  -d '{"token":"TOKEN"}'
```

## 🛠️ Troubleshooting

### "Connection failed" Error
- MySQL server not running in XAMPP
- Solution: Start MySQL from XAMPP Control Panel

### "Database error" on init.php
- Permission denied or MySQL user 'root' has password
- Solution: Update DB_PASS in config/db.php

### API returns 404
- File path incorrect
- Solution: Verify folder structure matches above

### Login fails with valid credentials
- Check browser console (F12) for error details
- Run init.php to re-seed database
- Verify MySQL is responding

## 📝 Next Steps

After login is working:
1. **Face Recognition API** - Integrate with face detection library
2. **Attendance Recording** - Create attendance log endpoints
3. **Real-time Reports** - Build dashboard with PHP/SQL queries
4. **Employee Management** - CRUD operations for users
5. **Advanced Filtering** - Attendance history queries

---

**Status:** ✅ Login authentication complete and tested
**Ready for:** Face Recognition API integration
