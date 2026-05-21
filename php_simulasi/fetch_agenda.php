<?php
// FILE: agendapro_final/php_simulasi/fetch_agenda.php

header('Content-Type: application/json');
require 'koneksi_db.php'; 

try {
    $sql = "SELECT id, raw_input, jenis_kegiatan, lokasi, waktu_mulai, peserta 
            FROM agenda_master 
            ORDER BY waktu_mulai ASC"; 
    
    $stmt = $conn->query($sql);
    $agendas = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode($agendas);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Gagal mengambil data dari database: ' . $e->getMessage()]);
}

$conn = null;
?>