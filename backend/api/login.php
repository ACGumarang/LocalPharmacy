<?php
// CORS headers
header("Access-Control-Allow-Origin: http://localhost:3000");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') exit(0);

header("Content-Type: application/json");

// Include database config
require_once "../config.php";

// Get JSON input
$input = json_decode(file_get_contents("php://input"), true);
if (!$input) {
    echo json_encode(["success" => false, "message" => "No data received"]);
    exit;
}

$email = $input['email'] ?? '';
$password = $input['password'] ?? '';

// Validate inputs
if (empty($email) || empty($password)) {
    echo json_encode(["success" => false, "message" => "Email and password are required"]);
    exit;
}

// Check user exists
$stmt = $conn->prepare("SELECT id, username, firstname, lastname, email, phone, address, dob, password, role FROM pharmacyuser WHERE email = ? OR username = ?");
$stmt->bind_param("ss", $email, $email);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 0) {
    echo json_encode(["success" => false, "message" => "User not found"]);
    exit;
}

$user = $result->fetch_assoc();

// Plain text password comparison (for school project only)
if ($user['password'] === $password) {
    // Remove password from response for security
    unset($user['password']);
    
    // Start PHP session (optional)
    session_start();
    $_SESSION['user_id'] = $user['id'];
    $_SESSION['user_email'] = $user['email'];
    $_SESSION['user_role'] = $user['role'] ?? 'user';
    
    echo json_encode([
        "success" => true,
        "message" => "Login successful",
        "user" => $user
    ]);
} else {
    echo json_encode(["success" => false, "message" => "Invalid password"]);
}

$stmt->close();
$conn->close();
?>