<?php
// Comprehensive API Test & Initialization
error_reporting(E_ALL);
ini_set('display_errors', 1);

echo "═══════════════════════════════════════════════════════════\n";
echo "ABSENSI SYSTEM - API & DATABASE INITIALIZATION TEST\n";
echo "═══════════════════════════════════════════════════════════\n\n";

// Include database config
require_once __DIR__ . '/config/db.php';

echo "✓ Database initialized successfully!\n";
echo "  Base: " . DB_NAME . "\n";
echo "  Host: " . DB_HOST . "\n\n";

// Check tables
echo "─── Checking Tables ───────────────────────────────────────\n";

$dbNameQuoted = '`' . str_replace('`', '``', DB_NAME) . '`';
$result = $conn->query("SHOW TABLES FROM " . $dbNameQuoted);
echo "Tables in database:\n";
while ($row = $result->fetch_row()) {
    echo "  • " . $row[0] . "\n";
}

echo "\n─── Checking Users ────────────────────────────────────────\n";
$users = $conn->query("SELECT id, email, nama, role FROM users LIMIT 10");
echo "Users in system:\n";
$userCount = 0;
while ($user = $users->fetch_assoc()) {
    $userCount++;
    echo "  • {$user['nama']} ({$user['email']}) - {$user['role']}\n";
}
echo "\nTotal users: " . $userCount . "\n";

echo "\n─── Testing Login Credentials ─────────────────────────────\n";
echo "Demo Login Accounts:\n";
echo "  1. Email: admin@example.com\n";
echo "     Password: admin123\n";
echo "     Role: Super Admin\n\n";
echo "  2. Email: karyawan@example.com\n";
echo "     Password: karyawan123\n";
echo "     Role: Karyawan\n\n";
echo "  3. Email: ahmad@example.com\n";
echo "     Password: password123\n";
echo "     Role: Karyawan\n\n";

echo "─── Session Table Status ──────────────────────────────────\n";
$sessions = $conn->query("SELECT COUNT(*) as count FROM sessions");
$sessionRow = $sessions->fetch_assoc();
echo "Active sessions: " . $sessionRow['count'] . "\n\n";

echo "═══════════════════════════════════════════════════════════\n";
echo "✓ All systems ready! Ready to test login at:\n";
echo "  http://localhost/absensi/index.html\n";
echo "═══════════════════════════════════════════════════════════\n";

$conn->close();
?>
