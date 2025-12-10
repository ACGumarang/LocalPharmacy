<?php
// admin_deleteuser.php
error_reporting(E_ALL);
ini_set('display_errors', 1);

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// config.php is in parent directory
require_once __DIR__ . '/../config.php';

// Get JSON input
$input = json_decode(file_get_contents("php://input"), true);

if (!$input) {
    echo json_encode(["success" => false, "message" => "No data received"]);
    exit;
}

$username = $input['username'] ?? '';

if (empty($username)) {
    echo json_encode(["success" => false, "message" => "Username is required"]);
    exit;
}

try {
    // Check connection
    if (!isset($conn) || $conn->connect_error) {
        throw new Exception("Database connection failed");
    }
    
    // First check if user exists
    $check_stmt = $conn->prepare("SELECT id, role FROM pharmacyuser WHERE username = ?");
    $check_stmt->bind_param("s", $username);
    $check_stmt->execute();
    $check_result = $check_stmt->get_result();
    
    if ($check_result->num_rows === 0) {
        echo json_encode(["success" => false, "message" => "User not found"]);
        exit;
    }
    
    $user = $check_result->fetch_assoc();
    $check_stmt->close();
    
    // Prevent deleting admin users
    if ($user['role'] === 'admin') {
        echo json_encode(["success" => false, "message" => "Cannot delete admin users"]);
        exit;
    }
    
    // Delete user
    $delete_stmt = $conn->prepare("DELETE FROM pharmacyuser WHERE username = ?");
    $delete_stmt->bind_param("s", $username);
    
    if ($delete_stmt->execute()) {
        if ($delete_stmt->affected_rows > 0) {
            echo json_encode(["success" => true, "message" => "User deleted successfully"]);
        } else {
            echo json_encode(["success" => false, "message" => "Failed to delete user"]);
        }
    } else {
        echo json_encode(["success" => false, "message" => "Error deleting user: " . $conn->error]);
    }
    
    $delete_stmt->close();
    
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["success" => false, "message" => "Server error: " . $e->getMessage()]);
}

if (isset($conn)) {
    $conn->close();
}
?>