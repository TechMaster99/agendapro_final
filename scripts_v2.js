// FILE: scripts_v2.js

document.addEventListener("DOMContentLoaded", function () {
  const agendaForm = document.getElementById("agendaForm");
  const submitBtn = document.getElementById("submitBtn");
  const validationStatus = document.getElementById("validationStatus");
  const tableBody = document.querySelector("#agendaTable tbody");
  const loadingStatus = document.getElementById("loadingStatus");

  // --- LOGIKA FORM INPUT (new_agenda_input.html) ---
  if (agendaForm) {
    // Fungsi untuk mengaktifkan tombol Submit jika semua input required terisi
    function checkFormValidity() {
      const rawInput = document.getElementById("rawInput").value;
      const startTime = document.getElementById("start_time").value;
      const location = document.getElementById("location").value;
      const eventType = document.getElementById("event_type").value;

      if (rawInput && startTime && location && eventType) {
        submitBtn.disabled = false;
        validationStatus.className = "status-bar success";
        validationStatus.innerHTML =
          '<i class="fas fa-check-circle"></i> Semua data wajib terisi. Siap dikirim.';
      } else {
        submitBtn.disabled = true;
        validationStatus.className = "status-bar neutral";
        validationStatus.innerHTML =
          '<i class="fas fa-info-circle"></i> Harap isi semua kolom wajib.';
      }
    }

    // Listener untuk validasi real-time
    agendaForm.addEventListener("input", checkFormValidity);

    // Listener untuk Submit Form
    agendaForm.addEventListener("submit", function (e) {
      e.preventDefault();

      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fas fa-sync fa-spin"></i> Memproses...';

      const formData = new FormData(agendaForm);

      // Panggil PHP untuk menyimpan data
      fetch("/Literasi Teknologi dan Pemanfaatan AI/agendapro_final/php_simulasi/simpan_agenda_v2.php", {
        method: "POST",
        body: formData
      })
        .then((response) => {
          if (!response.ok) {
            // Jika ada error 4xx atau 5xx, throw error agar ditangkap oleh .catch
            throw new Error(
              "Server merespons dengan status: " + response.status
            );
          }
          return response.text();
        })
        .then((data) => {
          // Tampilkan respons sukses atau error SQL dari PHP
          alert(data);

          // Reset form setelah sukses
          if (data.includes("Sukses!")) {
            agendaForm.reset();
            checkFormValidity();
          }

          submitBtn.disabled = false;
          submitBtn.innerHTML =
            '<i class="fas fa-save"></i> Verifikasi & Simpan (Siap Kirim)';
        })
        .catch((error) => {
          // Tangani error koneksi jaringan atau error status
          alert(
            "Respon Server: Gagal menyimpan data. Cek XAMPP atau jaringan. Error: " +
              error.message
          );

          submitBtn.disabled = false;
          submitBtn.innerHTML =
            '<i class="fas fa-save"></i> Verifikasi & Simpan (Siap Kirim)';
        });
    });
  }

  // --- LOGIKA LIST AGENDA & EDIT (list_agenda.html) ---
  if (tableBody) {
    const editModal = document.getElementById("editModal");
    const closeBtn = document.querySelector(".close-btn");
    const editForm = document.getElementById("editForm");
    const saveEditBtn = document.getElementById("saveEditBtn");

    // Fungsi untuk mengambil data dari PHP
    function fetchAgendas() {
      loadingStatus.className = "status-bar neutral";
      loadingStatus.innerHTML =
        '<i class="fas fa-sync fa-spin"></i> Memuat data dari server...';

      // Panggil PHP untuk mengambil data
      fetch("/Literasi Teknologi dan Pemanfaatan AI/agendapro_final/php_simulasi/fetch_agenda.php")
        .then((response) => {
          if (!response.ok) {
            throw new Error(
              "Gagal mengambil data dari PHP. Status: " + response.status
            );
          }
          return response.json();
        })
        .then((data) => {
          tableBody.innerHTML = ""; // Kosongkan tabel
          loadingStatus.style.display = "none";

          if (data.length === 0) {
            tableBody.innerHTML =
              '<tr><td colspan="6" style="text-align:center;">Tidak ada data agenda yang tersimpan.</td></tr>';
            return;
          }

          data.forEach((agenda) => {
            const row = tableBody.insertRow();
            row.insertCell().textContent = agenda.id;
            row.insertCell().textContent = agenda.waktu_mulai;
            row.insertCell().textContent = agenda.jenis_kegiatan;
            row.insertCell().textContent = agenda.lokasi;
            row.insertCell().textContent =
              agenda.raw_input.length > 50
                ? agenda.raw_input.substring(0, 50) + "..."
                : agenda.raw_input;

            // Kolom Aksi
            const actionCell = row.insertCell();
            const editBtn = document.createElement("button");
            editBtn.className = "btn-edit";
            editBtn.innerHTML = '<i class="fas fa-edit"></i> Edit';
            editBtn.onclick = () => openEditModal(agenda);
            actionCell.appendChild(editBtn);
          });
        })
        .catch((error) => {
          console.error("Error fetching data:", error);
          loadingStatus.className = "status-bar error";
          loadingStatus.innerHTML = `<i class="fas fa-times-circle"></i> Gagal memuat data LIVE. Cek koneksi server PHP atau database. (Error ${error.message})`;
          tableBody.innerHTML =
            '<tr><td colspan="6" style="text-align:center;">Gagal memuat data.</td></tr>';
        });
    }

    // Fungsi untuk membuka Modal Edit
    function openEditModal(agenda) {
      document.getElementById("edit_id").value = agenda.id;
      document.getElementById("edit_raw_input").value = agenda.raw_input;
      document.getElementById("edit_location").value = agenda.lokasi;
      document.getElementById("edit_event_type").value = agenda.jenis_kegiatan;
      document.getElementById("edit_attendees").value = agenda.peserta || "";
      editModal.style.display = "block";
    }

    // Tutup Modal ketika tombol (X) diklik
    closeBtn.onclick = function () {
      editModal.style.display = "none";
    };

    // Tutup Modal ketika area luar modal diklik
    window.onclick = function (event) {
      if (event.target == editModal) {
        editModal.style.display = "none";
      }
    };

    // Listener untuk menyimpan perubahan edit
    editForm.addEventListener("submit", function (e) {
      e.preventDefault();

      saveEditBtn.disabled = true;
      saveEditBtn.innerHTML =
        '<i class="fas fa-sync fa-spin"></i> Menyimpan...';

      const formData = new FormData(editForm);

      // Panggil PHP untuk update data
      fetch("/Literasi Teknologi dan Pemanfaatan AI/agendapro_final/php_simulasi/update_agenda.php", {
        method: "POST",
        body: formData
      })
        .then((response) => response.text())
        .then((data) => {
          alert(data);
          editModal.style.display = "none";
          fetchAgendas(); // Muat ulang data setelah sukses

          saveEditBtn.disabled = false;
          saveEditBtn.innerHTML =
            '<i class="fas fa-save"></i> Simpan Perubahan';
        })
        .catch((error) => {
          alert("Gagal mengupdate agenda: Cek server PHP.");

          saveEditBtn.disabled = false;
          saveEditBtn.innerHTML =
            '<i class="fas fa-save"></i> Simpan Perubahan';
        });
    });

    // Panggil fungsi untuk memuat data saat halaman dimuat
    fetchAgendas();
  }
});
