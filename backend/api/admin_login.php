<?php
// admin_login.php
header("Access-Control-Allow-Origin: http://localhost:3000");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

// Include database configuration
require_once "../config.php";

// Get JSON input
$input = json_decode(file_get_contents("php://input"), true);

if (!$input) {
    echo json_encode([
        "success" => false,
        "message" => "No data received"
    ]);
    exit;
}

// Get username and password from input
$username = trim($input['adminuser'] ?? '');
$password = trim($input['adminpass'] ?? '');

// Validate inputs
if (empty($username) || empty($password)) {
    echo json_encode([
        "success" => false,
        "message" => "Username and password are required"
    ]);
    exit;
}

try {
    // Prepare SQL statement to check admin credentials
    $sql = "SELECT id, username FROM pharmacyadmin WHERE username = ? AND password = ?";
    $stmt = $conn->prepare($sql);
    
    if (!$stmt) {
        throw new Exception("Database error: " . $conn->error);
    }
    
    $stmt->bind_param("ss", $username, $password);
    $stmt->execute();
    $result = $stmt->get_result();
    
    // Check if admin exists
    if ($result->num_rows === 1) {
        $admin = $result->fetch_assoc();
        
        // Start session
        session_start();
        
        // Set session variables
        $_SESSION['admin_id'] = $admin['id'];
        $_SESSION['admin_username'] = $admin['username'];
        $_SESSION['is_admin'] = true;
        
        // Set cookie if needed (optional)
        setcookie('admin_session', session_id(), time() + (86400 * 30), "/"); // 30 days
        
        echo json_encode([
            "success" => true,
            "message" => "Admin login successful",
            "admin" => [
                "id" => $admin['id'],
                "username" => $admin['username']
            ]
        ]);
        
    } else {
        echo json_encode([
            "success" => false,
            "message" => "Invalid admin credentials"
        ]);
    }
    
    $stmt->close();
    
} catch (Exception $e) {
    error_log("Admin login error: " . $e->getMessage());
    echo json_encode([
        "success" => false,
        "message" => "Server error. Please try again later."
    ]);
}

$conn->close();
?>