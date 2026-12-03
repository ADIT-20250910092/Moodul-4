// Fitur pencarian: memfilter alumni berdasarkan nama atau jurusan
const kolomCari = document.getElementById("pencarian");
const semuaAlumni = document.querySelectorAll(".alumni");
const info = document.getElementById("info");

function cariAlumni() {
  const kataKunci = kolomCari.value.toLowerCase();
  let jumlah = 0;

  semuaAlumni.forEach(function (kartu) {
    const nama = kartu.querySelector("h2").textContent.toLowerCase();
    const jurusan = kartu.querySelector(".jurusan").textContent.toLowerCase();

    if (nama.includes(kataKunci) || jurusan.includes(kataKunci)) {
      kartu.style.display = "block";
      jumlah++;
    } else {
      kartu.style.display = "none";
    }
  });

  info.textContent = jumlah === 0
    ? "Alumni tidak ditemukan."
    : "Menampilkan " + jumlah + " alumni.";
}

kolomCari.addEventListener("input", cariAlumni);
cariAlumni();
