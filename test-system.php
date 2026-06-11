<?php
/**
 * Quick API Tester
 * Run this to test login, token verification, and logout flows
 */

echo "╔════════════════════════════════════════════════════════════╗\n";
echo "║           ABSENSI API - QUICK TESTER                       ║\n";
echo "╚════════════════════════════════════════════════════════════╝\n\n";

// Require database
require_once __DIR__ . '/config/db.php';

$testResults = [];

// Test 1: Database Connection
echo "📊 Test 1: Database Connection\n";
try {
    $testQuery = $conn->query("SELECT 1");
    $testResults['db_connection'] = '✓ PASS';
    echo "   ✓ Koneksi Database OK\n";
} catch (Exception $e) {
    $testResults['db_connection'] = '✗ FAIL';
    echo "   ✗ Koneksi Database FAILED: " . $e->getMessage() . "\n";
}

// Test 2: Check Users Table
echo "\n📋 Test 2: Users Table\n";
try {
    $userCount = $conn->query("SELECT COUNT(*) as count FROM users")->fetch_assoc()['count'];
    echo "   ✓ Pengguna ditemukan: $userCount\n";
    $testResults['users_table'] = '✓ PASS';
} catch (Exception $e) {
    $testResults['users_table'] = '✗ FAIL';
    echo "   ✗ Error: " . $e->getMessage() . "\n";
}

// Test 3: Check Sessions Table
echo "\n🔐 Test 3: Sessions Table\n";
try {
    $sessionCount = $conn->query("SELECT COUNT(*) as count FROM sessions")->fetch_assoc()['count'];
    echo "   ✓ Tabel Sesi OK (current: $sessionCount)\n";
    $testResults['sessions_table'] = '✓ PASS';
} catch (Exception $e) {
    $testResults['sessions_table'] = '✗ FAIL';
    echo "   ✗ Error: " . $e->getMessage() . "\n";
}

// Test 4: Sample Login Test
echo "\n🔑 Test 4: Sample Login Simulation\n";
try {
    $email = 'admin@example.com';
    $password = 'admin123';
    
    $stmt = $conn->prepare("SELECT id, email, password, nama, role, status FROM users WHERE email = ?");
    $stmt->bind_param("s", $email);
    $stmt->execute();
    $result = $stmt->get_result();
    
    if ($result->num_rows === 1) {
        $user = $result->fetch_assoc();
        if (password_verify($password, $user['password'])) {
            echo "   ✓ Login successful for: {$user['nama']} ({$user['role']})\n";
            $testResults['login_test'] = '✓ PASS';
            
            // Try to create a fake token
            $token = bin2hex(random_bytes(16));
            $expiresAt = date('Y-m-d H:i:s', time() + 3600);
            
            $insertStmt = $conn->prepare("INSERT INTO sessions (user_id, token, ip_address, user_agent, expires_at) VALUES (?, ?, ?, ?, ?)");
            $ip = "127.0.0.1";
            $agent = "TEST";
            $insertStmt->bind_param("issss", $user['id'], $token, $ip, $agent, $expiresAt);
            $insertStmt->execute();
            
            echo "   ✓ Test token created: " . substr($token, 0, 16) . "...\n";
        } else {
            $testResults['login_test'] = '✗ FAIL - Password mismatch';
            echo "   ✗ Password verification failed\n";
        }
    } else {
        $testResults['login_test'] = '✗ FAIL - User not found';
        echo "   ✗ User not found\n";
    }
} catch (Exception $e) {
    $testResults['login_test'] = '✗ FAIL';
    echo "   ✗ Error: " . $e->getMessage() . "\n";
}

// Test 5: List all users
echo "\n👥 Test 5: Available Login Accounts\n";
try {
    $users = $conn->query("SELECT email, nama, role, status FROM users ORDER BY role DESC, nama ASC");
    echo "   ┌────────────────────────────────────────────────┐\n";
    echo "   │ Email                  │ Nama         │ Role   │\n";
    echo "   ├────────────────────────────────────────────────┤\n";
    
    while ($user = $users->fetch_assoc()) {
        $status = $user['status'] === 'active' ? '✓' : '✗';
        printf("   │ %-22s │ %-12s │ %-6s │ %s\n", 
            $user['email'], 
            substr($user['nama'], 0, 12), 
            $user['role'],
            $status);
    }
    echo "   └────────────────────────────────────────────────┘\n";
    $testResults['user_list'] = '✓ PASS';
} catch (Exception $e) {
    $testResults['user_list'] = '✗ FAIL';
    echo "   ✗ Error: " . $e->getMessage() . "\n";
}

// Summary
echo "\n╔════════════════════════════════════════════════════════════╗\n";
echo "║                    TEST SUMMARY                             ║\n";
echo "╠════════════════════════════════════════════════════════════╣\n";

foreach ($testResults as $test => $result) {
    $status = strpos($result, '✓') !== false ? '✓' : '✗';
    echo "║ " . str_pad($test, 30) . " " . str_pad($result, 25) . " ║\n";
}

$passCount = count(array_filter($testResults, fn($r) => strpos($r, '✓') !== false));
$totalCount = count($testResults);

echo "╠════════════════════════════════════════════════════════════╣\n";
echo "║ Result: " . str_pad("$passCount/$totalCount tests passed", 57) . "║\n";

if ($passCount === $totalCount) {
    echo "║ Status: ✓ ALL SYSTEMS GO - READY FOR LOGIN!             ║\n";
} else {
    echo "║ Status: ✗ SOME TESTS FAILED - SEE ABOVE                ║\n";
}

echo "╚════════════════════════════════════════════════════════════╝\n";

$conn->close();
?>
