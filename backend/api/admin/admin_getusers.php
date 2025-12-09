<?php
// CORS headers
header("Access-Control-Allow-Origin: http://localhost:3000");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') exit(0);

header("Content-Type: application/json");

// Include database config
require_once "../config.php";

// Get all users from pharmacyuser table
$sql = "SELECT id, username, firstname, lastname, email, phone, address, dob, role, created_at, updated_at 
        FROM pharmacyuser 
        ORDER BY created_at DESC";

$result = $conn->query($sql);

if ($result && $result->num_rows > 0) {
    $users = array();
    
    while ($row = $result->fetch_assoc()) {
        // Hide password for security
        unset($row['password']);
        
        // Format dates
        $row['dob'] = $row['dob'] ?? null;
        $row['created_at'] = $row['created_at'] ?? null;
        $row['updated_at'] = $row['updated_at'] ?? null;
        
        $users[] = $row;
    }
    
    echo json_encode($users);
} else {
    echo json_encode([]); // Return empty array if no users
}

$conn->close();
?>