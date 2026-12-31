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


// 3 pertanyaan per pilar, urut sesuai pillars (disesuaikan dengan draft/pertanyaan green sigmaboy.docx)
const Q = [
  [
    "Apakah fasilitas kamar dan area tamu sudah mengganti botol air minum plastik sekali pakai dengan dispenser/galon isi ulang atau botol kaca/ulang pakai?",
    "Apakah perlengkapan mandi (amenities) sekali pakai dalam kemasan sachet kecil telah diganti dengan dispenser isi ulang atau alternatif ramah lingkungan?",
    "Apakah tersedia pemilahan sampah (organik, anorganik/daur ulang, dan B3) di area operasional dan kamar/publik serta dikelola sesuai alurnya?",
    "Apakah pencahayaan di kamar, koridor, dan area umum sudah menggunakan lampu LED hemat energi atau sensor/pengatur waktu?",
    "Apakah sudah diterapkan program penggunaan ulang handuk dan seprai (towel/linen reuse) atas persetujuan tamu serta pengaturan suhu AC/ventilasi yang efisien?",
    "Apakah keran, shower, dan flush toilet menggunakan fitur hemat air (seperti aerator atau dual-flush), serta air bekas pakai/limbah cair (greywater) dikelola secara aman?",
    "Apakah sebagian besar staf operasional (resepsionis, housekeeping, keamanan, kebun/perawatan) direkrut dari warga lokal sekitar?",
    "Apakah desain bangunan, furnitur, dekorasi, atau produk suvenir/fasilitas memanfaatkan karya pengrajin lokal serta bahan yang berkelanjutan?",
    "Apakah tersedia informasi atau panduan bagi tamu mengenai etika budaya setempat, adat istiadat, dan kawasan suci/sensitif?",
    "Apakah produk pembersih, deterjen laundry, dan perawatan taman menggunakan bahan yang biodegradable serta aman bagi tanah dan badan air?",
    "Apakah area taman atau lanskap mempertahankan tanaman lokal/endemik dan menghindari penggunaan pestisida kimia sintetis secara berlebihan?",
    "Apakah penginapan memastikan tidak ada penjualan atau penggunaan produk yang berasal dari satwa liar dilindungi maupun praktik eksploitatif?",
  ],
  [
    "Apakah usaha sudah menerapkan langkah pencegahan sisa makanan (food waste), seperti penyesuaian porsi, manajemen stok (FIFO), atau pengolahan sisa bahan pangan?",
    "Apakah kemasan bawa pulang (takeaway), sedotan, wadah, dan kantong belanja sudah mengurangi plastik sekali pakai dan beralih ke opsi guna ulang atau ramah lingkungan?",
    "Apakah sampah dapur (sisa makanan/organik) dipisahkan dari sampah kemasan/anorganik dan diolah (misalnya komposting atau kerja sama pengelola sampah terpilah)?",
    "Apakah peralatan masak, pendingin (kulkas/freezer), dan pencahayaan di dapur serta ruang makan dirawat rutin dan digunakan secara hemat energi?",
    "Apakah pencucian bahan makanan dan peralatan makan menggunakan teknik/peralatan yang menghemat air serta dilengkapi penyaring lemak (grease trap) agar saluran air tidak tersumbat?",
    "Apakah tersedia akses air minum layak konsumsi (seperti refill station atau gelas guna ulang) untuk mengurangi ketergantungan pada air kemasan sekali pakai?",
    "Apakah bahan baku pangan (sayur, buah, rempah, hasil laut/ternak) banyak dipasok langsung dari petani, nelayan, atau produsen lokal di sekitar usaha?",
    "Apakah menu atau penyajian mengangkat kuliner tradisional, resep khas daerah, atau cerita budaya lokal secara autentik dan menghargai hak/kearifan setempat?",
    "Apakah tenaga kerja di bagian dapur, pelayanan, dan manajemen melibatkan warga lokal serta diberikan pelatihan keselamatan pangan dan praktik ramah lingkungan?",
    "Apakah minyak jelantah dikumpulkan secara terpisah dan diserahkan kepada pihak pengolah resmi/bersertifikat (bukan dibuang ke saluran air atau tanah)?",
    "Apakah sabun cuci piring dan pembersih permukaan dapur menggunakan formula yang ramah lingkungan dan mudah terurai?",
    "Apakah pemilihan bahan baku laut atau komoditas pangan mempertimbangkan keberlanjutan sumber daya dan menghindari spesies terancam/dilindungi?",
  ],
  [
    "Apakah tersedia tempat sampah terpilah di titik-titik strategis kawasan serta jadwal pengangkutan/pengelolaan sampah yang rutin agar tidak menumpuk?",
    "Apakah pengelola memantau dan mengatur kapasitas kunjungan (carrying capacity) atau alur kunjungan agar tidak terjadi kepadatan berlebih di zona sensitif?",
    "Apakah dilakukan edukasi/imbauan aktif kepada pengunjung untuk membawa kembali sampah (pack-in, pack-out) dan meminimalkan plastik sekali pakai di kawasan?",
    "Apakah penerangan jalur, papan informasi, dan fasilitas umum di destinasi menggunakan sistem hemat energi (seperti LED atau tenaga surya bila memungkinkan)?",
    "Apakah penyediaan air bersih dan fasilitas sanitasi (toilet umum, tempat cuci tangan) dikelola dengan baik, hemat air, dan tidak mencemari lingkungan sekitar?",
    "Apakah jalur akses, parkir, dan infrastruktur wisata dirancang agar meminimalkan pembukaan lahan baru, erosi, dan kerusakan permukaan tanah?",
    "Apakah masyarakat lokal dilibatkan secara aktif dalam pengelolaan, pemanduan wisata, keamanan, atau penyediaan jasa/UMKM di dalam atau sekitar destinasi?",
    "Apakah nilai budaya, situs sejarah, tradisi, dan kearifan lokal dijaga kelestariannya serta diinformasikan kepada pengunjung dengan cara yang menghormati masyarakat setempat?",
    "Apakah sebagian manfaat ekonomi dari aktivitas wisata memberi dampak nyata bagi kesejahteraan warga atau program sosial/lingkungan di komunitas sekitar?",
    "Apakah flora, fauna, dan habitat alami (seperti hutan, pantai, terumbu karang, sungai, atau lahan basah) dilindungi melalui zonasi, batas jalur, atau aturan kunjungan yang jelas?",
    "Apakah dilakukan pemantauan kondisi lingkungan secara berkala (misalnya kualitas air, kondisi vegetasi, satwa liar, atau titik rawan erosi/abrasi)?",
    "Apakah terdapat larangan tegas terhadap perburuan, penangkapan satwa, pengambilan tanaman liar, serta gangguan kebisingan atau pakan sembarangan yang merusak satwa?",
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

const reportPillars = [
  [
    "Pengelolaan Sampah & Bebas Plastik",
    "Efisiensi Energi, Air & Laundry",
    "Pemberdayaan Ekonomi & Budaya Lokal",
    "Perlindungan Ekosistem & Produk Ramah Alam",
  ],
  [
    "Pengelolaan Sampah, Sisa Makanan & Kemasan",
    "Efisiensi Energi, Air & Operasional Dapur",
    "Pemberdayaan Ekonomi & Budaya Lokal",
    "Perlindungan Ekosistem & Produk Ramah Alam",
  ],
  [
    "Pengelolaan Sampah & Daya Dukung Kawasan",
    "Efisiensi Energi, Air & Infrastruktur Kawasan",
    "Pemberdayaan Ekonomi & Budaya Lokal",
    "Perlindungan Ekosistem & Konservasi",
  ],
];

function quiz() {
  const s = +form.sektor.value;
  $("#quiz").innerHTML = reportPillars[s]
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
// Saran per pertanyaan untuk Akomodasi (urut sesuai Q[0])
const stayTips = [
  "Ganti botol air minum plastik sekali pakai di kamar dan area tamu dengan dispenser/galon isi ulang atau botol kaca guna ulang.",
  "Ganti amenities kemasan sachet sekali pakai dengan dispenser isi ulang atau alternatif ramah lingkungan.",
  "Sediakan tempat sampah terpilah (organik, anorganik/daur ulang, dan B3) di area operasional dan publik serta kelola sesuai alurnya.",
  "Ganti pencahayaan kamar, koridor, dan area umum ke lampu LED hemat energi serta pertimbangkan sensor gerak atau pengatur waktu.",
  "Sediakan kartu pilihan penggunaan ulang handuk/seprai untuk tamu dan atur suhu AC serta ventilasi secara efisien.",
  "Pasang aerator atau dual-flush pada keran, shower, dan toilet, serta kelola air limbah cair (greywater) secara aman.",
  "Prioritaskan warga lokal sekitar dalam rekrutmen staf operasional dan sediakan pelatihan kerja dasar.",
  "Gunakan karya pengrajin lokal serta material berkelanjutan untuk desain bangunan, furnitur, dekorasi, dan suvenir.",
  "Sediakan informasi atau panduan singkat bagi tamu mengenai etika budaya setempat, adat istiadat, dan kawasan suci/sensitif.",
  "Beralih ke produk pembersih, deterjen laundry, dan perawatan taman berbahan biodegradable yang aman bagi tanah dan badan air.",
  "Pertahankan tanaman lokal/endemik di area taman dan kurangi penggunaan pestisida kimia sintetis.",
  "Pastikan penginapan tidak menjual atau memakai produk dari satwa liar dilindungi maupun mendukung praktik eksploitatif.",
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
