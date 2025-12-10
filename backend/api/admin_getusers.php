<?php
// admin_getusers.php
error_reporting(E_ALL);
ini_set('display_errors', 1);

// CORS headers
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// config.php is in parent directory (backend folder)
require_once __DIR__ . '/../config.php';

try {
    // Check connection
    if (!isset($conn) || $conn->connect_error) {
        throw new Exception("Database connection failed: " . ($conn->connect_error ?? "Unknown error"));
    }
    
    $search = isset($_GET['search']) ? trim($_GET['search']) : '';
    
    // Build query
    $sql = "SELECT id, firstname, lastname, username, email, phone, address, dob, role 
            FROM pharmacyuser 
            WHERE 1=1";
    
    if (!empty($search)) {
        $search_term = $conn->real_escape_string($search);
        $sql .= " AND (
            firstname LIKE '%$search_term%' 
            OR lastname LIKE '%$search_term%' 
            OR username LIKE '%$search_term%' 
            OR email LIKE '%$search_term%' 
            OR phone LIKE '%$search_term%'
            OR role LIKE '%$search_term%'
        )";
    }
    
    $sql .= " ORDER BY id DESC";
    
    $result = $conn->query($sql);
    
    if ($result === false) {
        throw new Exception("Query failed: " . $conn->error);
    }
    
    $users = [];
    while($row = $result->fetch_assoc()) {
        if (!empty($row['dob']) && $row['dob'] !== '0000-00-00') {
            $row['dob'] = date('Y-m-d', strtotime($row['dob']));
        }
        $users[] = $row;
    }
    
    echo json_encode([
        'success' => true,
        'users' => $users,
        'count' => count($users)
    ]);
    
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Error: ' . $e->getMessage(),
        'users' => [],
        'count' => 0
    ]);
}

if (isset($conn)) {
    $conn->close();
}
?>