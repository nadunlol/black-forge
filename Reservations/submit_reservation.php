<?php
// Example: Handle AJAX reservation submission

header('Content-Type: application/json');

// Get raw POST data
$data = json_decode(file_get_contents("php://input"), true);

if (!$data) {
  echo json_encode(["success" => false, "message" => "No data received."]);
  exit;
}

// You could store it in a database here
// Example: $conn = new mysqli('localhost', 'root', '', 'blackforge');
// Then run an INSERT query...

// Simulate success response for now
echo json_encode([
  "success" => true,
  "message" => "Reservation received for " . htmlspecialchars($data['name']) . " on " . htmlspecialchars($data['date'])
]);
?>
