// ===== FITUR 1: Efek teks mengetik =====
const kata = ["Mahasiswa Teknologi Informasi", "Universitas Teuku Umar", "Pembelajar yang Tekun"];
const tempat = document.getElementById("teks-ketik");
let indexKata = 0;
let indexHuruf = 0;
let menghapus = false;

function ketik() {
  const kataSekarang = kata[indexKata];

  if (menghapus) {
    indexHuruf--;
  } else {
    indexHuruf++;
  }
  tempat.textContent = kataSekarang.substring(0, indexHuruf);

  let kecepatan = menghapus ? 50 : 100;

  if (!menghapus && indexHuruf === kataSekarang.length) {
    menghapus = true;
    kecepatan = 1500;
  } else if (menghapus && indexHuruf === 0) {
    menghapus = false;
    indexKata = (indexKata + 1) % kata.length;
    kecepatan = 400;
  }
  setTimeout(ketik, kecepatan);
}
ketik();


// ===== FITUR 2: Tab Pengalaman / Prestasi =====
const semuaTab = document.querySelectorAll(".tab");
const semuaIsiTab = document.querySelectorAll(".isi-tab");

semuaTab.forEach(function (tombol) {
  tombol.addEventListener("click", function () {
    semuaTab.forEach(function (t) { t.classList.remove("aktif"); });
    semuaIsiTab.forEach(function (i) { i.classList.remove("aktif"); });

    tombol.classList.add("aktif");
    document.getElementById(tombol.dataset.tab).classList.add("aktif");
  });
});


// ===== FITUR 3: Filter Portfolio =====
const semuaFilter = document.querySelectorAll(".filter");
const semuaProyek = document.querySelectorAll(".proyek");

semuaFilter.forEach(function (tombol) {
  tombol.addEventListener("click", function () {
    semuaFilter.forEach(function (f) { f.classList.remove("aktif"); });
    tombol.classList.add("aktif");

    semuaProyek.forEach(function (proyek) {
      if (tombol.dataset.kategori === "semua" || proyek.dataset.kategori === tombol.dataset.kategori) {
        proyek.classList.remove("sembunyi");
      } else {
        proyek.classList.add("sembunyi");
      }
    });
  });
});


// ===== FITUR 4: Validasi formulir kontak =====
const form = document.getElementById("form-kontak");
const pesanForm = document.getElementById("pesan-form");

form.addEventListener("submit", function (e) {
  e.preventDefault();   // cegah halaman refresh

  const nama = document.getElementById("input-nama").value.trim();
  const email = document.getElementById("input-email").value.trim();
  const pesan = document.getElementById("input-pesan").value.trim();

  if (nama === "" || email === "" || pesan === "") {
    pesanForm.textContent = "Mohon lengkapi semua kolom.";
    pesanForm.className = "gagal";
  } else if (!email.includes("@")) {
    pesanForm.textContent = "Format email belum benar.";
    pesanForm.className = "gagal";
  } else {
    pesanForm.textContent = "Terima kasih, " + nama + ". Pesan Anda sudah diterima.";
    pesanForm.className = "sukses";
    form.reset();
  }
});


// ===== FITUR 5: Tombol kembali ke atas =====
const tombolAtas = document.getElementById("tombol-atas");

window.addEventListener("scroll", function () {
  if (window.scrollY > 400) {
    tombolAtas.classList.add("tampil");
  } else {
    tombolAtas.classList.remove("tampil");
  }
});

tombolAtas.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});