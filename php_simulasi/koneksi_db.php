<?php
// FILE: agendapro_final/php_simulasi/koneksi_db.php

$host = "localhost";
$dbname = "agenda_pro_bersih"; // NAMA DATABASE BARU
$username = "root";         
$password = "";             

try {
    $conn = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8", $username, $password);
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch(PDOException $e) {
    http_response_code(503); 
    die("Koneksi Database Gagal: Harap cek XAMPP (MySQL) dan nama DB. Error: " . $e->getMessage());
}
?>