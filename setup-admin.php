<?php
/**
 * SETUP ADMIN ACCOUNT
 * Script untuk membuat/reset akun Super Admin
 * 
 * KEAMANAN: Hapus file ini setelah selesai setup!
 * Akses: http://localhost/absensi/setup-admin.php
 * atau http://yourdomain.com/absensi/setup-admin.php
 */

error_reporting(E_ALL);
ini_set('display_errors', 1);

require_once __DIR__ . '/config/db.php';

// Fungsi untuk hash password
function hashPassword($password) {
    return password_hash($password, PASSWORD_BCRYPT);
}

// Pesan status
$message = '';
$messageType = '';

// Jika form disubmit
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $action = $_POST['action'] ?? '';
    
    if ($action === 'create') {
        $email = trim($_POST['email'] ?? '');
        $password = trim($_POST['password'] ?? '');
        $nama = trim($_POST['nama'] ?? '');
        $no_telepon = trim($_POST['no_telepon'] ?? '');
        
        // Validasi
        if (!$email || !$password || !$nama) {
            $messageType = 'error';
            $message = '❌ Email, password, dan nama tidak boleh kosong';
        } elseif (strlen($password) < 6) {
            $messageType = 'error';
            $message = '❌ Password minimal 6 karakter';
        } else {
            // Cek apakah email sudah ada
            $checkEmail = $conn->prepare("SELECT id FROM users WHERE email = ?");
            $checkEmail->bind_param("s", $email);
            $checkEmail->execute();
            $emailExists = $checkEmail->get_result()->num_rows > 0;
            $checkEmail->close();
            
            if ($emailExists) {
                $messageType = 'error';
                $message = '❌ Email sudah terdaftar. Gunakan email yang berbeda.';
            } else {
                // Buat akun superadmin baru
                $hashedPassword = hashPassword($password);
                $role = 'superadmin';
                $status = 'active';
                
                $stmt = $conn->prepare("
                    INSERT INTO users (email, password, nama, no_telepon, role, status) 
                    VALUES (?, ?, ?, ?, ?, ?)
                ");
                $stmt->bind_param("ssssss", $email, $hashedPassword, $nama, $no_telepon, $role, $status);
                
                if ($stmt->execute()) {
                    $messageType = 'success';
                    $message = "✅ Akun Super Admin berhasil dibuat!\n\n";
                    $message .= "Email: {$email}\n";
                    $message .= "Password: {$password}\n";
                    $message .= "Nama: {$nama}\n\n";
                    $message .= "⚠️ PENTING: Hapus file setup-admin.php setelah selesai!";
                } else {
                    $messageType = 'error';
                    $message = '❌ Gagal membuat akun: ' . $conn->error;
                }
                $stmt->close();
            }
        }
    } elseif ($action === 'reset') {
        $email = trim($_POST['reset_email'] ?? '');
        $password = trim($_POST['reset_password'] ?? '');
        
        if (!$email || !$password) {
            $messageType = 'error';
            $message = '❌ Email dan password tidak boleh kosong';
        } elseif (strlen($password) < 6) {
            $messageType = 'error';
            $message = '❌ Password minimal 6 karakter';
        } else {
            // Update password user yang ada
            $hashedPassword = hashPassword($password);
            $stmt = $conn->prepare("UPDATE users SET password = ? WHERE email = ?");
            $stmt->bind_param("ss", $hashedPassword, $email);
            
            if ($stmt->execute() && $stmt->affected_rows > 0) {
                $messageType = 'success';
                $message = "✅ Password berhasil direset!\n\n";
                $message .= "Email: {$email}\n";
                $message .= "Password baru: {$password}\n\n";
                $message .= "⚠️ PENTING: Hapus file setup-admin.php setelah selesai!";
            } else {
                $messageType = 'error';
                $message = '❌ Email tidak ditemukan atau password sama dengan sebelumnya';
            }
            $stmt->close();
        }
    }
}

// Ambil daftar user super admin yang ada
$superAdmins = $conn->query("SELECT id, email, nama, role FROM users WHERE role = 'superadmin'");
$superAdminCount = $superAdmins->num_rows;
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Setup Admin - Sistem Absensi</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Sora', sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }
        
        .container {
            background: white;
            border-radius: 12px;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
            max-width: 600px;
            width: 100%;
            padding: 40px;
        }
        
        h1 {
            color: #333;
            margin-bottom: 10px;
            font-size: 28px;
        }
        
        .subtitle {
            color: #666;
            margin-bottom: 30px;
            font-size: 14px;
        }
        
        .message {
            padding: 15px;
            border-radius: 8px;
            margin-bottom: 25px;
            font-size: 14px;
            line-height: 1.6;
            white-space: pre-line;
        }
        
        .message.success {
            background: #d4edda;
            color: #155724;
            border-left: 4px solid #28a745;
        }
        
        .message.error {
            background: #f8d7da;
            color: #721c24;
            border-left: 4px solid #f5222d;
        }
        
        .section {
            margin-bottom: 35px;
        }
        
        .section-title {
            background: #f0f2f5;
            padding: 12px 15px;
            border-radius: 6px;
            margin-bottom: 15px;
            font-weight: 600;
            color: #333;
            border-left: 4px solid #667eea;
        }
        
        .form-group {
            margin-bottom: 15px;
        }
        
        label {
            display: block;
            margin-bottom: 6px;
            color: #333;
            font-weight: 500;
            font-size: 14px;
        }
        
        input[type="email"],
        input[type="text"],
        input[type="password"] {
            width: 100%;
            padding: 10px 12px;
            border: 1px solid #ddd;
            border-radius: 6px;
            font-size: 14px;
            transition: border-color 0.3s;
        }
        
        input[type="email"]:focus,
        input[type="text"]:focus,
        input[type="password"]:focus {
            outline: none;
            border-color: #667eea;
            box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
        }
        
        button {
            background: #667eea;
            color: white;
            padding: 10px 20px;
            border: none;
            border-radius: 6px;
            font-size: 14px;
            font-weight: 600;
            cursor: pointer;
            transition: background 0.3s;
            width: 100%;
        }
        
        button:hover {
            background: #5568d3;
        }
        
        button:active {
            transform: scale(0.98);
        }
        
        .info-box {
            background: #e7f3ff;
            border-left: 4px solid #1890ff;
            padding: 12px 15px;
            border-radius: 6px;
            margin-bottom: 20px;
            font-size: 13px;
            color: #003a6b;
            line-height: 1.5;
        }
        
        .warning-box {
            background: #fff7e6;
            border-left: 4px solid #faad14;
            padding: 12px 15px;
            border-radius: 6px;
            margin-bottom: 20px;
            font-size: 13px;
            color: #6d4400;
            line-height: 1.5;
        }
        
        .current-admins {
            background: #f9f9f9;
            padding: 15px;
            border-radius: 6px;
            margin-top: 15px;
        }
        
        .current-admins h4 {
            color: #333;
            margin-bottom: 10px;
            font-size: 14px;
        }
        
        .admin-list {
            font-size: 13px;
        }
        
        .admin-item {
            padding: 8px;
            background: white;
            border-radius: 4px;
            margin-bottom: 8px;
            border-left: 3px solid #52c41a;
        }
        
        .admin-item strong {
            color: #333;
        }
        
        .admin-item em {
            color: #999;
            font-style: italic;
        }
        
        .no-admins {
            color: #d9534f;
            font-weight: 600;
        }
        
        hr {
            border: none;
            border-top: 1px solid #eee;
            margin: 30px 0;
        }
        
        .footer-note {
            text-align: center;
            color: #999;
            font-size: 12px;
            margin-top: 25px;
            padding-top: 15px;
            border-top: 1px solid #eee;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>⚙️ Setup Akun Super Admin</h1>
        <p class="subtitle">Buat atau reset akun Super Admin untuk sistem absensi</p>
        
        <?php if ($message): ?>
            <div class="message <?php echo $messageType; ?>">
                <?php echo htmlspecialchars($message); ?>
            </div>
        <?php endif; ?>
        
        <!-- SECTION 1: Buat Admin Baru -->
        <div class="section">
            <div class="section-title">📝 Buat Akun Super Admin Baru</div>
            
            <div class="warning-box">
                ⚠️ Pastikan email belum terdaftar di sistem
            </div>
            
            <form method="POST">
                <input type="hidden" name="action" value="create">
                
                <div class="form-group">
                    <label for="nama">Nama Lengkap *</label>
                    <input type="text" id="nama" name="nama" placeholder="Misal: Ahmad Wijaya" required>
                </div>
                
                <div class="form-group">
                    <label for="email">Email *</label>
                    <input type="email" id="email" name="email" placeholder="admin@company.com" required>
                </div>
                
                <div class="form-group">
                    <label for="no_telepon">Nomor Telepon (opsional)</label>
                    <input type="text" id="no_telepon" name="no_telepon" placeholder="081234567890">
                </div>
                
                <div class="form-group">
                    <label for="password">Password *</label>
                    <input type="password" id="password" name="password" placeholder="Minimal 6 karakter" required>
                </div>
                
                <button type="submit">✓ Buat Super Admin Baru</button>
            </form>
        </div>
        
        <hr>
        
        <!-- SECTION 2: Reset Password Admin Lama -->
        <div class="section">
            <div class="section-title">🔐 Reset Password Admin Existing</div>
            
            <div class="info-box">
                ℹ️ Gunakan ini jika sudah ada akun admin tapi lupa password
            </div>
            
            <form method="POST">
                <input type="hidden" name="action" value="reset">
                
                <div class="form-group">
                    <label for="reset_email">Email Admin *</label>
                    <input type="email" id="reset_email" name="reset_email" placeholder="admin@company.com" required>
                </div>
                
                <div class="form-group">
                    <label for="reset_password">Password Baru *</label>
                    <input type="password" id="reset_password" name="reset_password" placeholder="Minimal 6 karakter" required>
                </div>
                
                <button type="submit">🔄 Reset Password</button>
            </form>
        </div>
        
        <!-- CURRENT ADMINS -->
        <div class="current-admins">
            <h4>👤 Akun Super Admin yang Terdaftar</h4>
            <div class="admin-list">
                <?php if ($superAdminCount > 0): ?>
                    <?php while ($admin = $superAdmins->fetch_assoc()): ?>
                        <div class="admin-item">
                            <strong><?php echo htmlspecialchars($admin['nama']); ?></strong>
                            <br>
                            <em><?php echo htmlspecialchars($admin['email']); ?></em>
                        </div>
                    <?php endwhile; ?>
                <?php else: ?>
                    <div class="no-admins">⚠️ Belum ada akun Super Admin!</div>
                    <p style="color: #666; font-size: 12px; margin-top: 8px;">Gunakan form di atas untuk membuat satu.</p>
                <?php endif; ?>
            </div>
        </div>
        
        <div class="footer-note">
            <strong>⚠️ PENTING:</strong> Hapus file <code>setup-admin.php</code> setelah selesai setup!<br>
            File ini adalah security risk jika dibiarkan di production.
        </div>
    </div>
</body>
</html>
