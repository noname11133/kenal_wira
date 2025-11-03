function bukaHalaman(id) {
  document.querySelectorAll(".halaman").forEach(h => h.classList.remove("aktif"));
  document.getElementById(id).classList.add("aktif");

  // ubah warna background
  if (id === "halaman1") {
    document.body.style.background = "linear-gradient(135deg, #74ebd5, #acb6e5)";
  } else if (id === "halaman2") {
    document.body.style.background = "linear-gradient(135deg, #b7ff8f, #34e89e)";
  } else if (id === "halaman3") {
    document.body.style.background = "linear-gradient(135deg, #ff9a9e, #fecfef)";
  } else if (id === "halaman5") {
    document.body.style.background = "linear-gradient(135deg, #f6d365, #fda085)";
  } else if (id === "halaman6") {
    document.body.style.background = "linear-gradient(135deg, #a1c4fd, #c2e9fb)";
  }
}

// Tombol "Tidak" kabur
function kabur() {
  const btn = document.getElementById("btnTidak");
  const area = document.querySelector(".container");
  const maxX = area.offsetWidth - btn.offsetWidth - 20;
  const maxY = area.offsetHeight - btn.offsetHeight - 20;
  const x = Math.random() * maxX;
  const y = Math.random() * maxY;
  btn.style.position = "absolute";
  btn.style.left = `${x}px`;
  btn.style.top = `${y}px`;
}

// Simpan jawaban di localStorage
document.getElementById("formPertanyaan").addEventListener("submit", function(e) {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(this).entries());
  localStorage.setItem("jawabanWira", JSON.stringify(data));
  bukaHalaman("halaman6");
});
