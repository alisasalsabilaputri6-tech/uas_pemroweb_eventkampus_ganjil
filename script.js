const STORAGE_KEY = "eventkampus_peserta_v1";
let daftarPeserta = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
let kategoriAktif = "Semua";
let eventModalTerpilih = "";

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function tampilNotifikasi(selector, tipe, pesan) {
  const $el = $(selector);
  $el
    .removeClass("hidden alert-success alert-error")
    .addClass(tipe === "success" ? "alert-success" : "alert-error")
    .html(pesan)
    .hide()
    .fadeIn(200);
}

// --- 1. AJAX: Ambil alat.json ---
function muatAlatJSON() {
  $.ajax({
    url: "alat.json",
    method: "GET",
    dataType: "json",
    cache: false,
    success: function (res) {
      const dataAlat = Array.isArray(res.alat) ? res.alat : [];
      $("#statAlat").text(dataAlat.length);

      if (res.meta) {
        $("#metaAlat").text(`Sumber: ${res.meta.sumber} (${res.meta.periode})`);
      }

      let html = "";
      for (let i = 0; i < dataAlat.length; i++) {
        const item = dataAlat[i];
        html += `
          <article class="event-card">
            <div class="card-top">
              <span class="badge">${escapeHTML(item.kategori)}</span>
              <span class="quota-tag">Jumlah: ${escapeHTML(item.jumlah)}</span>
            </div>
            <h3>${escapeHTML(item.nama)}</h3>
            <p class="meta">ID: ${escapeHTML(item.id)} | Lokasi: ${escapeHTML(item.lokasi)}</p>
            <p class="desc">Status: <strong>${escapeHTML(item.status)}</strong></p>
          </article>
        `;
      }

      $("#containerAlat").html(html).hide().fadeIn(250);
      tampilNotifikasi(
        "#pesanAjax",
        "success",
        `Berhasil memuat <strong>${dataAlat.length}</strong> data alat dari <code>alat.json</code>.`
      );
    },
    error: function () {
      tampilNotifikasi(
        "#pesanAjax",
        "error",
        "Gagal memuat <code>alat.json</code>. Jalankan lewat <strong>VS Code Live Server</strong> atau <strong>GitHub Pages</strong>."
      );
    }
  });
}

// --- 2. Filter & Cari Agenda ---
function filterAgenda() {
  const kataKunci = $("#cariAgenda").val().toLowerCase().trim();
  $("#daftarAgenda .event-card").each(function () {
    const kategori = $(this).data("kategori");
    const teks = $(this).text().toLowerCase();
    const cocokKategori = kategoriAktif === "Semua" || kategori === kategoriAktif;
    const cocokKata = teks.includes(kataKunci);
    $(this).toggle(cocokKategori && cocokKata);
  });
}

// --- 3. CRUD Peserta (Array + localStorage) ---
function simpanStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(daftarPeserta));
}

function renderTabelPeserta() {
  const $tbody = $("#tbodyPeserta");
  $tbody.empty();

  $("#statPendaftar").text(daftarPeserta.length);
  $("#totalPeserta").text(daftarPeserta.length);

  if (daftarPeserta.length === 0) {
    $tbody.append(`<tr><td colspan="8" style="text-align:center;">Belum ada data peserta.</td></tr>`);
    return;
  }

  for (let i = 0; i < daftarPeserta.length; i++) {
    const p = daftarPeserta[i];
    $tbody.append(`
      <tr>
        <td>${i + 1}</td>
        <td>${escapeHTML(p.nama)}</td>
        <td>${escapeHTML(p.email)}</td>
        <td>${escapeHTML(p.telepon)}</td>
        <td>${escapeHTML(p.event)}</td>
        <td>${escapeHTML(p.tanggal)}</td>
        <td>${escapeHTML(p.keterangan || "-")}</td>
        <td>
          <button type="button" class="btn btn-danger btn-sm btn-hapus" data-id="${p.id}">
            Hapus
          </button>
        </td>
      </tr>
    `);
  }
}

function validasiForm(data) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const telpRegex = /^[0-9]{10,14}$/;

  if (data.nama.length < 3) return "Nama lengkap minimal 3 karakter.";
  if (!emailRegex.test(data.email)) return "Format email tidak valid.";
  if (!telpRegex.test(data.telepon)) return "Nomor telepon wajib 10–14 digit angka.";
  if (!data.event) return "Silakan pilih salah satu event.";
  if (!data.tanggal) return "Tanggal kehadiran wajib diisi.";
  return "";
}

// --- 4. Event Handling ---
document.addEventListener("DOMContentLoaded", () => {
  const btnNavToggle = document.getElementById("btnNavToggle");
  const navMenu = document.getElementById("navMenu");
  const formPendaftaran = document.getElementById("formPendaftaran");

  btnNavToggle.addEventListener("click", () => {
    navMenu.classList.toggle("open");
  });

  formPendaftaran.addEventListener("submit", (e) => {
    e.preventDefault();

    const dataBaru = {
      id: Date.now(),
      nama: document.getElementById("namaPeserta").value.trim(),
      email: document.getElementById("emailPeserta").value.trim(),
      telepon: document.getElementById("teleponPeserta").value.replace(/\s+/g, ""),
      event: document.getElementById("eventDipilih").value,
      tanggal: document.getElementById("tanggalKehadiran").value,
      keterangan: document.getElementById("keteranganTambahan").value.trim()
    };

    const error = validasiForm(dataBaru);
    if (error) {
      tampilNotifikasi("#notifikasiForm", "error", error);
      return;
    }

    daftarPeserta.push(dataBaru);
    simpanStorage();
    renderTabelPeserta();
    formPendaftaran.reset();
    tampilNotifikasi("#notifikasiForm", "success", "Pendaftaran berhasil disimpan.");
  });
});

$(function () {
  renderTabelPeserta();
  muatAlatJSON(); // otomatis memuat alat.json saat halaman dibuka

  $("#btnTogglePenyelenggara").on("click", function () {
    $("#panelPenyelenggara").slideToggle(200);
  });

  $(".tab-btn").on("click", function () {
    $(".tab-btn").removeClass("active");
    $(this).addClass("active");
    kategoriAktif = $(this).data("filter");
    filterAgenda();
  });

  $("#cariAgenda").on("keyup input", filterAgenda);

  $("#btnResetCari").on("click", function () {
    $("#cariAgenda").val("");
    kategoriAktif = "Semua";
    $(".tab-btn").removeClass("active").first().addClass("active");
    filterAgenda();
  });

  $("#btnMuatAlat").on("click", muatAlatJSON);

  $("#btnBersihkanAlat").on("click", function () {
    $("#containerAlat").empty();
    $("#pesanAjax").addClass("hidden");
  });

  $(document).on("click", ".btn-detail", function () {
    eventModalTerpilih = $(this).data("judul");
    $("#modalJudul").text(eventModalTerpilih);
    $("#modalKategori").text($(this).data("kategori"));
    $("#modalTanggal").text($(this).data("tanggal"));
    $("#modalLokasi").text($(this).data("lokasi"));
    $("#modalPenyelenggara").text($(this).data("penyelenggara"));
    $("#modalFasilitas").text($(this).data("fasilitas"));
    $("#modalDeskripsi").text($(this).data("deskripsi"));
    $("#modalDetail").removeClass("hidden").hide().fadeIn(180);
  });

  $("#btnTutupModal, #btnTutupModalBawah").on("click", function () {
    $("#modalDetail").fadeOut(150, function () {
      $(this).addClass("hidden");
    });
  });

  $("#btnPilihDariModal").on("click", function () {
    $("#eventDipilih").val(eventModalTerpilih);
    $("#modalDetail").addClass("hidden");
    document.getElementById("pendaftaran").scrollIntoView({ behavior: "smooth" });
  });

  $("#tbodyPeserta").on("click", ".btn-hapus", function () {
    const id = Number($(this).data("id"));
    daftarPeserta = daftarPeserta.filter((item) => item.id !== id);
    simpanStorage();
    $(this).closest("tr").fadeOut(180, function () {
      $(this).remove();
      renderTabelPeserta();
    });
  });

  $("#btnHapusSemua").on("click", function () {
    if (daftarPeserta.length === 0) return;
    daftarPeserta = [];
    simpanStorage();
    renderTabelPeserta();
  });
});