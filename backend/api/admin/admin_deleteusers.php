<?php
// CORS headers
header("Access-Control-Allow-Origin: http://localhost:3000");
header("Access-Control-Allow-Methods: DELETE, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') exit(0);

header("Content-Type: application/json");

// Include database config
require_once "../config.php";

// Get user ID from query parameters or POST data
$input = json_decode(file_get_contents("php://input"), true);
$id = isset($_GET['id']) ? $_GET['id'] : ($input['id'] ?? null);

if (!$id) {
    echo json_encode(["success" => false, "message" => "User ID is required"]);
    exit;
}

// Optional: Check if user exists first
$checkStmt = $conn->prepare("SELECT id, username FROM pharmacyuser WHERE id = ?");
$checkStmt->bind_param("i", $id);
$checkStmt->execute();
$checkResult = $checkStmt->get_result();

if ($checkResult->num_rows === 0) {
    echo json_encode(["success" => false, "message" => "User not found"]);
    $checkStmt->close();
    $conn->close();
    exit;
}

$checkStmt->close();

// Delete the user
$stmt = $conn->prepare("DELETE FROM pharmacyuser WHERE id = ?");
$stmt->bind_param("i", $id);

if ($stmt->execute()) {
    echo json_encode(["success" => true, "message" => "User deleted successfully"]);
} else {
    echo json_encode(["success" => false, "message" => "Failed to delete user"]);
}

$stmt->close();
$conn->close();
?>