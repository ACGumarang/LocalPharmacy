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

$firstname = $input['firstname'];
$lastname  = $input['lastname'];
$email     = $input['email'];
$phone     = $input['phone'];
$address   = $input['address'];
$dob       = $input['dob'];
$password  = $input['password'];
$role      = "user";
$username  = $email;

// Check for duplicate email or phone
$stmt = $conn->prepare("SELECT id FROM pharmacyuser WHERE email=? OR phone=?");
$stmt->bind_param("ss", $email, $phone);
$stmt->execute();
$stmt->store_result();

if ($stmt->num_rows > 0) {
    echo json_encode(["success" => false, "message" => "Email or phone already exists"]);
    exit;
}
$stmt->close();

// Insert new user
$stmt = $conn->prepare("INSERT INTO pharmacyuser (username, firstname, lastname, email, phone, address, dob, password, role) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)");
$stmt->bind_param("sssssssss", $username, $firstname, $lastname, $email, $phone, $address, $dob, $password, $role);

if ($stmt->execute()) {
    echo json_encode(["success" => true, "message" => "Registered successfully"]);
} else {
    echo json_encode(["success" => false, "message" => "Registration failed"]);
}

$stmt->close();
$conn->close();
?>
