const sectors = ["Akomodasi", "Kuliner", "Destinasi"];
const weights = [
  [1, 1.5, 1, 1],
  [1.5, 1, 1.2, 1],
  [1, 1, 1.2, 1.5],
];
const pillars = [
  "Sampah dan Kemasan",
  "Energi dan Air",
  "Ekonomi dan Budaya Lokal",
  "Perlindungan Ekosistem",
];

const header = document.querySelector("header");
window.addEventListener("scroll", () => {
  if(window.scrollY > 80) header.classList.add("mengecil");
  else if(window.scrollY < 10) header.classList.remove("mengecil");
});

const menuBtn = document.querySelector(".hamburger");
const menuNav = document.querySelector("#menu");

if (menuBtn && menuNav) {
  const setMenuOpen = (open) => {
    menuNav.classList.toggle("terbuka", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Tutup Menu" : "Buka Menu");
  };

  menuBtn.addEventListener("click", () => {
    setMenuOpen(!menuNav.classList.contains("terbuka"));
  });

  menuNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("click", (e) => {
    if (menuNav.classList.contains("terbuka") && !header.contains(e.target)) {
      setMenuOpen(false);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menuNav.classList.contains("terbuka")) {
      setMenuOpen(false);
    }
  });

  const desktopMq = window.matchMedia("(min-width: 861px)");
  desktopMq.addEventListener("change", (e) => {
    if (e.matches) setMenuOpen(false);
  });
}

// Highlight menu navigasi aktif saat diklik / scroll-spy
const navLinks = [...document.querySelectorAll("#menu a")];
const navSections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

function setActiveLink(id) {
  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${id}`;
    link.classList.toggle("active", isActive);
    if (isActive) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

function updateActiveNav() {
  const probe = header.getBoundingClientRect().bottom + 40;
  let current = "";

  for (const sec of navSections) {
    const rect = sec.getBoundingClientRect();
    if (rect.top <= probe && rect.bottom > probe) {
      current = sec.id;
      break;
    }
  }

  const atBottom =
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 20;
  if (atBottom && navSections.length) {
    current = navSections[navSections.length - 1].id;
  }

  setActiveLink(current);
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    setActiveLink(link.getAttribute("href").slice(1));
  });
});

window.addEventListener("scroll", updateActiveNav, { passive: true });
window.addEventListener("load", updateActiveNav);


// 3 pertanyaan per pilar, urut sesuai pillars
const Q = [
  [
    "Kamar bebas botol plastik sekali pakai dan amenities saset?",
    "Sampah dipilah dan disalurkan ke bank sampah lokal?",
    "Sampah kebun dan sisa dapur diolah menjadi kompos?",
    "Ada program pakai ulang handuk dan seprai atas persetujuan tamu?",
    "Memakai lampu LED, pemanas air surya, atau saklar key-card?",
    "Air bekas mandi disaring untuk taman, atau keran memakai aerator?",
    "Minimal 70% staf direkrut dari warga sekitar?",
    "Bangunan dan dekorasi memakai karya perajin dan material lokal?",
    "Tamu diberi panduan etika budaya dan aturan kawasan suci?",
    "Sabun, deterjen, dan pembersih bersifat biodegradable?",
    "Taman merawat tanaman endemik tanpa pestisida kimia?",
    "Hanya merekomendasikan tur yang bebas eksploitasi satwa?",
  ],
  [
    "Kemasan bawa pulang bebas styrofoam dan plastik sekali pakai?",
    "Sisa makanan dicatat, dikurangi, dan dikompos?",
    "Minyak jelantah dikumpulkan ke pengepul resmi?",
    "Memakai lampu dan peralatan dapur hemat energi?",
    "Keran hemat air dipasang dan kebocoran rutin dicek?",
    "Ada perangkap lemak sebelum air limbah dibuang?",
    "Sebagian besar bahan dibeli dari petani dan nelayan lokal?",
    "Menu menampilkan masakan khas daerah?",
    "Sebagian besar karyawan adalah warga sekitar?",
    "Pembersih yang dipakai ramah lingkungan?",
    "Tidak menyajikan bahan dari satwa atau tanaman dilindungi?",
    "Area usaha bersih, hijau, dan bebas asap pembakaran sampah?",
  ],
  [
    "Tersedia tempat sampah terpilah di titik ramai?",
    "Pengunjung dibatasi membawa plastik sekali pakai?",
    "Sampah kawasan diangkut atau diolah secara rutin?",
    "Fasilitas memakai energi hemat atau terbarukan?",
    "Penggunaan air toilet dan fasilitas dikendalikan?",
    "Transportasi tur dirancang hemat bahan bakar (rombongan, rute efisien)?",
    "Pemandu dan staf berasal dari warga lokal?",
    "Ada bagi hasil atau kontribusi untuk desa adat?",
    "Pengunjung diberi pengarahan etika adat?",
    "Ada batas jumlah pengunjung sesuai daya dukung?",
    "Aktivitas bebas dari memberi makan atau mengeksploitasi satwa?",
    "Ada penanaman atau pemulihan habitat rutin?",
  ],
];
const tips = [
  "Pilah sampah, kurangi plastik sekali pakai, dan bermitra dengan bank sampah.",
  "Ganti ke peralatan hemat energi dan air, lalu cek pemakaian tiap bulan.",
  "Utamakan pekerja, pemasok, dan perajin lokal serta hormati aturan adat.",
  "Pakai produk ramah lingkungan dan lindungi satwa serta tanaman sekitar.",
];
const $ = (s) => document.querySelector(s),
  form = $("#form");
const load = () => {
  try {
    return JSON.parse(localStorage.getItem("sigma"));
  } catch {
    return null;
  }
};
const store = (d) => {
  try {
    d
      ? localStorage.setItem("sigma", JSON.stringify(d))
      : localStorage.removeItem("sigma");
  } catch {}
};

$("#weights").innerHTML =
  "<tr><th>Pilar</th>" +
  sectors.map((s) => `<th>${s}</th>`).join("") +
  "</tr>" +
  pillars
    .map(
      (p, i) =>
        `<tr><td>${p}</td>${weights.map((w) => `<td>${w[i] > 1 ? `<b>${w[i]}x</b>` : "1x"}</td>`).join("")}</tr>`,
    )
    .join("");

const icons = ["♻️", "💧", "🤝", "🌿"];
const badges = { 1: "mint", 1.2: "yellow", 1.5: "peach" };
const answers = ["Belum diterapkan", "Sebagian atau uji coba", "Sudah konsisten"];

function quiz() {
  const s = +form.sektor.value;
  $("#quiz").innerHTML = pillars
    .map((pillar, p) => {
      const w = weights[s][p];
      const questions = Q[s]
        .slice(p * 3, p * 3 + 3)
        .map((q, j) => {
          const i = p * 3 + j;
          return `<fieldset><legend>${q}</legend><div class="opts">${answers.map((t, v) => `<label><input type="radio" name="q${i}" value="${v}" required><span>${t} (${v})</span></label>`).join("")}</div></fieldset>`;
        })
        .join("");
      return `<div class="pillar">
  <div class="pillarHead">
    <h4><span aria-hidden="true">${icons[p]}</span> ${p + 1}. ${pillar}</h4>
    <span class="badge ${badges[w]}">Bobot ${w}x${w === 1.5 ? ", prioritas" : ""}</span>
  </div>
  ${questions}
</div>`;
    })
    .join("");
}
form.sektor.onchange = quiz;
quiz();
$("#demo").onclick = () =>
  Q[0].forEach(
    (_, i) =>
      (form.querySelector(
        `[name=q${i}][value="${[2, 1, 0, 2, 1, 2, 2, 1, 2, 2, 1, 1][i]}"]`,
      ).checked = true),
  );

// Teks khusus laporan
const sectorNames = [
  "Akomodasi (Hotel / Homestay / Vila)",
  "Kuliner (Kafe / Restoran)",
  "Destinasi / Operator Tur",
];
const reportPillars = [
  [
    "Pengelolaan Sampah & Bebas Plastik Kamar",
    "Efisiensi Energi, Air & Laundry",
    "Pemberdayaan Ekonomi & Budaya Lokal",
    "Perlindungan Ekosistem & Produk Ramah Alam",
  ],
  pillars,
  pillars,
];
// Saran per pertanyaan untuk Akomodasi
const stayTips = [
  "Ganti botol sekali pakai dengan dispenser isi ulang dan gunakan amenities dalam wadah yang bisa diisi kembali.",
  "Siapkan tempat sampah terpilah di area dapur/housekeeping dan jadwalkan penjemputan rutin bersama pengelola sampah desa atau bank sampah.",
  "Buat lubang biopori atau komposter aerob di sudut taman untuk mengolah daun kering dan sisa sayur dapur menjadi pupuk organik.",
  "Sediakan kartu pilihan di kamar agar handuk dan seprai hanya diganti saat tamu memintanya.",
  "Ganti seluruh lampu pijar kamar/taman ke LED dan pasang stiker pengingat mematikan AC saat tamu keluar kamar.",
  "Pasang aerator pada keran dan shower, lalu cek kebocoran secara berkala.",
  "Prioritaskan warga sekitar saat membuka lowongan dan sediakan pelatihan kerja dasar.",
  "Gunakan produk tenun, anyaman bambu, atau kerajinan lokal sebagai elemen dekorasi kamar dan cantumkan profil pengrajinnya.",
  "Buat panduan singkat etika budaya dan aturan kawasan suci di kamar dan meja resepsionis.",
  "Beralih ke sabun, deterjen, dan pembersih berlabel biodegradable dengan kemasan isi ulang.",
  "Ganti pestisida kimia dengan pestisida nabati (seperti ekstrak daun mimba/bawang putih) dan tanam flora lokal penyerap karbon.",
  "Kurasi daftar mitra tur di meja resepsionis agar hanya menawarkan wisata budaya, trekking alam, dan konservasi yang bertanggung jawab.",
];
const levels = [
  {
    min: 80,
    badge: "🥇 Gold Sustainable Champion",
    title: "sangat siap, menjadi teladan hijau",
    text: "Praktik ramah lingkungan sudah kuat dan konsisten. Pertahankan capaian ini dan lengkapi sisa checklist di bawah.",
  },
  {
    min: 50,
    badge: "🥈 Silver Green Partner",
    title: "cukup siap, sedang dalam transisi hijau",
    text: "Fondasi praktik ramah lingkungan sudah berjalan baik. Selesaikan checklist aksi prioritas di bawah untuk naik ke tingkat Gold.",
  },
  {
    min: 0,
    badge: "🥉 Bronze Eco-Starter",
    title: "tahap awal, mulai dari dasar",
    text: "Masih banyak peluang perbaikan. Mulai dari checklist prioritas tinggi di bawah untuk naik ke tingkat Silver.",
  },
];
function render(d) {
  const w = weights[d.s],
    names = reportPillars[d.s],
    p = pillars.map((_, i) => d.a[i * 3] + d.a[i * 3 + 1] + d.a[i * 3 + 2]);
  const got = p.reduce((t, v, i) => t + v * w[i], 0),
    max = w.reduce((t, v) => t + v * 6, 0),
    pct = (got / max) * 100;
  const level = levels.find((l) => pct >= l.min);
  const tasks = d.a
    .map((v, i) => ({ v, i }))
    .filter((t) => t.v < 2)
    .sort((a, b) => a.v - b.v);
  const wa = (text) => `https://wa.me/?text=${encodeURIComponent(text)}`;
  const r = $("#report");

  const pillarRows = names
    .map((n, i) => {
      const x = (p[i] / 6) * 100;
      const color = x >= 80 ? "lime" : x >= 60 ? "mint" : "peach";
      return `<div class="r-pillar">
  <div class="r-pillarLabel"><span>${i + 1}. ${n} (bobot ${w[i]}x)</span><strong>${Math.round(x)}%</strong></div>
  <div class="r-bar r-barSmall"><i class="r-${color}" style="width:${x}%"></i></div>
</div>`;
    })
    .join("");

  const taskCards = tasks
    .map((t) => {
      const pi = Math.floor(t.i / 3);
      return `<label class="r-task">
  <input type="checkbox" data-i="${t.i}" ${d.done.includes(t.i) ? "checked" : ""}>
  <span class="r-taskBody">
    <span class="r-tag ${t.v ? "r-tagUp" : "r-tagHigh"}">${t.v ? "Peningkatan" : "Prioritas Tinggi"}</span>
    <strong>${names[pi]}</strong>
    <span>${d.s === 0 ? stayTips[t.i] : `${Q[d.s][t.i]} Saran: ${tips[pi]}`}</span>
  </span>
</label>`;
    })
    .join("");

  r.hidden = false;
  r.innerHTML = `<div class="r-head">
  <div class="r-title">
    <span class="r-kicker">laporan hasil penilaian mandiri</span>
    <h2></h2>
    <p class="info"></p>
  </div>
  <div class="r-actions">
    <button type="button" class="r-btn" id="print">Cetak atau simpan PDF</button>
    <button type="button" class="r-btn r-danger" id="reset">Hapus dan ulangi</button>
  </div>
</div>
<div class="r-card r-score">
  <p class="r-eyebrow">indeks green readiness</p>
  <div class="r-scoreRow">
    <div class="r-percent">${Math.floor(pct)}%</div>
    <div>
      <p>Skor terbobot: ${got.toFixed(1)} dari ${max.toFixed(1)} poin</p>
      <span class="r-level">${level.badge}</span>
    </div>
  </div>
  <div class="r-bar"><i style="width:${pct}%"></i></div>
  <h3>${level.title}</h3>
  <p>${level.text}</p>
</div>
<div class="r-card">
  <h3>kesiapan per pilar (dengan bobot sektor)</h3>
  ${pillarRows}
</div>
<div class="r-card">
  <h3>checklist aksi perbaikan prioritas</h3>
  <p class="r-intro">Centang tugas yang sudah mulai dikerjakan tim Anda. Progres tersimpan otomatis. <span id="prog"></span></p>
  ${taskCards || "<p>Semua indikator sudah konsisten. Pertahankan!</p>"}
</div>
<div class="r-card r-help">
  <p class="r-eyebrow">layanan pendampingan lanjutan</p>
  <h3>butuh bantuan menerapkan rekomendasi di atas?</h3>
  <p>Jadwalkan sesi review dengan tim Green Consultant untuk menyusun SOP ramah lingkungan, audit lapangan, hingga persiapan sertifikasi resmi.</p>
  <div class="r-helpActions">
    <a class="r-btn r-primary" target="_blank" rel="noopener">kirim hasil ke konsultan (WhatsApp)</a>
    <a class="r-btn" target="_blank" rel="noopener">jadwalkan sesi review</a>
  </div>
</div>`;
  r.querySelector("h2").textContent = d.nama;
  r.querySelector(".info").textContent =
    `${sectorNames[d.s]}, ${d.lokasi}. Diaudit pada ${d.date}.`;
  const [send, book] = r.querySelectorAll(".r-helpActions a");
  send.href = wa(
    `Hasil SIGMA-Green ${d.nama}: ${Math.floor(pct)}% (${level.badge})`,
  );
  book.href = wa(`Halo, saya ingin menjadwalkan sesi review untuk ${d.nama}.`);
  const prog = () =>
    ($("#prog").textContent =
      `Progres: ${d.done.length} dari ${tasks.length} selesai`);
  prog();
  r.onchange = (e) => {
    const i = +e.target.dataset.i;
    d.done = e.target.checked ? [...d.done, i] : d.done.filter((x) => x !== i);
    store(d);
    prog();
  };
  $("#print").onclick = () => print();
  $("#reset").onclick = () => {
    store(null);
    form.reset();
    quiz();
    r.hidden = true;
    $("#saved").hidden = true;
    $("#audit").scrollIntoView();
  };
  r.scrollIntoView();
}
form.onsubmit = (e) => {
  e.preventDefault();
  const f = new FormData(form);
  const d = {
    nama: f.get("nama"),
    lokasi: f.get("lokasi"),
    s: +f.get("sektor"),
    a: Q[0].map((_, i) => +f.get("q" + i)),
    done: [],
    date: new Date().toLocaleDateString("id-ID", { dateStyle: "long" }),
  };
  store(d);
  render(d);
};
const old = load();
if (old) {
  $("#saved").hidden = false;
  $("#saved span").textContent =
    `Riwayat audit: ${old.nama} tersimpan di peramban ini.`;
  $("#saved button").onclick = () => render(old);
}
