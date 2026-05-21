<?php
// FILE: php_simulasi/update_agenda.php

require 'koneksi_db.php'; 

$id = $_POST['id'] ?? null;
$raw_input = $_POST['raw_input'] ?? '';
$jenis_kegiatan = $_POST['jenis_kegiatan'] ?? '';
$lokasi = $_POST['lokasi'] ?? '';
$peserta = $_POST['peserta'] ?? '';

if (!$id) {
    http_response_code(400); 
    die("ID agenda tidak ditemukan.");
}

$sql = "UPDATE agenda_master SET 
            raw_input = :raw_input, 
            jenis_kegiatan = :jenis_kegiatan, 
            lokasi = :lokasi, 
            peserta = :peserta 
        WHERE id = :id";

try {
    $stmt = $conn->prepare($sql);
    
    $stmt->bindParam(':raw_input', $raw_input);
    $stmt->bindParam(':jenis_kegiatan', $jenis_kegiatan);
    $stmt->bindParam(':lokasi', $lokasi);
    $stmt->bindParam(':peserta', $peserta);
    $stmt->bindParam(':id', $id);

    $stmt->execute();

    if ($stmt->rowCount() > 0) {
        echo "Sukses! Agenda ID " . htmlspecialchars($id) . " berhasil diperbarui di database.";
    } else {
        echo "Informasi: Data tidak ada perubahan yang disimpan.";
    }

} catch (PDOException $e) {
    http_response_code(500); 
    echo "Respon Server: Gagal mengupdate data. ERROR SQL: " . $e->getMessage();
}

$conn = null;
?>