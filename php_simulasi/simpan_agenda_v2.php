<?php
// FILE: agendapro_final/php_simulasi/simpan_agenda_v2.php 
require 'koneksi_db.php'; 

$nama_pengisi = $_POST['pengisi_nama'] ?? 'Tim'; 
$raw_input = $_POST['raw_input'] ?? '';
$jenis_kegiatan = $_POST['jenis_kegiatan'] ?? '';
$lokasi = $_POST['lokasi'] ?? '';
$waktu_mulai_raw = $_POST['waktu_mulai'] ?? ''; 
$peserta = $_POST['peserta'] ?? '';
$status_konflik = $_POST['status_konflik'] ?? 'Clear';
$waktu_submit = date('Y-m-d H:i:s'); 

// KRITIS: Penanganan format waktu_mulai
$waktu_mulai = null; 
if (!empty($waktu_mulai_raw)) {
    $waktu_mulai = str_replace('T', ' ', $waktu_mulai_raw) . ':00';
}

if (empty($waktu_mulai)) {
    http_response_code(400);
    die("Respon Server: Gagal menyimpan data. ERROR VALIDASI: Waktu Mulai wajib diisi secara lengkap.");
}

$sql = "INSERT INTO agenda_master (pengisi_nama, raw_input, jenis_kegiatan, lokasi, waktu_mulai, peserta, status_konflik, waktu_submit) 
        VALUES (:nama, :raw, :jenis, :lokasi, :mulai, :peserta, :konflik, :submit)"; 

try {
    $stmt = $conn->prepare($sql);
    $stmt->bindParam(':nama', $nama_pengisi);
    $stmt->bindParam(':raw', $raw_input);
    $stmt->bindParam(':jenis', $jenis_kegiatan);
    $stmt->bindParam(':lokasi', $lokasi);
    $stmt->bindParam(':mulai', $waktu_mulai); 
    $stmt->bindParam(':peserta', $peserta);
    $stmt->bindParam(':konflik', $status_konflik);
    $stmt->bindParam(':submit', $waktu_submit);

    $stmt->execute();
    echo "Sukses! Agenda berhasil disimpan ke database: Zero-Error tercapai.";

} catch (PDOException $e) {
    http_response_code(500); 
    echo "Respon Server: Gagal menyimpan data. ERROR SQL: " . $e->getMessage();
}

$conn = null;
?>