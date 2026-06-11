<?php
/**
 * CLI SCRIPT: Tambah Super Admin via Terminal
 * 
 * Cara pakai:
 * php add-superadmin.php email@example.com password123 "Nama Lengkap"
 * 
 * Contoh:
 * php add-superadmin.php admin@company.com admin123 "Ahmad Wijaya"
 */

// Hanya bisa dijalankan dari command line
if (php_sapi_name() !== 'cli') {
    die('⛔ Script ini hanya bisa dijalankan dari terminal/command line');
}

error_reporting(E_ALL);
ini_set('display_errors', 1);

require_once __DIR__ . '/config/db.php';

// Cek argumen
if ($argc < 4) {
    echo "\n";
    echo "╔══════════════════════════════════════════════════════════╗\n";
    echo "║    TAMBAH AKUN SUPER ADMIN - CLI TOOL                    ║\n";
    echo "╚══════════════════════════════════════════════════════════╝\n\n";
    
    echo "Cara pakai:\n";
    echo "  php add-superadmin.php <email> <password> <nama>\n\n";
    
    echo "Contoh:\n";
    echo "  php add-superadmin.php admin@company.com admin123 \"Ahmad Wijaya\"\n";
    echo "  php add-superadmin.php boss@example.com boss123 \"Direktur\"\n\n";
    
    echo "Persyaratan:\n";
    echo "  • Email: format email yang valid (email@domain.com)\n";
    echo "  • Password: minimal 6 karakter\n";
    echo "  • Nama: nama lengkap dalam tanda kutip jika ada spasi\n\n";
    
    exit(0);
}

$email = trim($argv[1]);
$password = trim($argv[2]);
$nama = trim($argv[3]);
$no_telepon = isset($argv[4]) ? trim($argv[4]) : '';

// Validasi
echo "\n📋 Validasi data...\n";

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    die("❌ Email tidak valid: {$email}\n\n");
}

if (strlen($password) < 6) {
    die("❌ Password minimal 6 karakter (saat ini: " . strlen($password) . ")\n\n");
}

if (empty($nama)) {
    die("❌ Nama tidak boleh kosong\n\n");
}

echo "✓ Email: {$email}\n";
echo "✓ Password: " . str_repeat('*', strlen($password)) . "\n";
echo "✓ Nama: {$nama}\n";
if ($no_telepon) {
    echo "✓ Telepon: {$no_telepon}\n";
}
echo "\n";

// Cek email sudah ada
echo "🔍 Mengecek email di database...\n";
$checkEmail = $conn->prepare("SELECT id FROM users WHERE email = ?");
$checkEmail->bind_param("s", $email);
$checkEmail->execute();
$result = $checkEmail->get_result();

if ($result->num_rows > 0) {
    echo "❌ Email sudah terdaftar di sistem\n\n";
    $checkEmail->close();
    exit(1);
}
$checkEmail->close();
echo "✓ Email belum terdaftar\n\n";

// Buat hash password
$hashedPassword = password_hash($password, PASSWORD_BCRYPT);
$role = 'superadmin';
$status = 'active';

// Insert ke database
echo "💾 Menyimpan ke database...\n";
$stmt = $conn->prepare("
    INSERT INTO users (email, password, nama, no_telepon, role, status) 
    VALUES (?, ?, ?, ?, ?, ?)
");
$stmt->bind_param("ssssss", $email, $hashedPassword, $nama, $no_telepon, $role, $status);

if ($stmt->execute()) {
    $userId = $conn->insert_id;
    echo "✅ Super Admin berhasil dibuat!\n\n";
    echo "╔══════════════════════════════════════════════════════════╗\n";
    echo "║ AKUN SUPER ADMIN BERHASIL DIBUAT                         ║\n";
    echo "╠══════════════════════════════════════════════════════════╣\n";
    echo "║                                                          ║\n";
    printf("║ User ID:   %-47d║\n", $userId);
    printf("║ Email:     %-47s║\n", $email);
    printf("║ Nama:      %-47s║\n", $nama);
    echo "║ Role:      superadmin                                   ║\n";
    echo "║ Status:    active                                       ║\n";
    echo "║                                                          ║\n";
    echo "╚══════════════════════════════════════════════════════════╝\n\n";
    
    echo "🔐 Data login:\n";
    echo "   Email: {$email}\n";
    echo "   Password: (sesuai yang Anda masukkan)\n\n";
    
    echo "✅ Siap digunakan! Login ke sistem dan coba super admin features.\n\n";
} else {
    echo "❌ Gagal membuat akun: " . $conn->error . "\n\n";
    exit(1);
}

$stmt->close();
$conn->close();
?>
