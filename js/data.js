// ============================================================
// SIGMA-Green — Database Pertanyaan & Bobot Sektor (Rule-Based)
// File: js/data.js
// Catatan: Anggota 1 (PM) dapat mengedit teks pertanyaan & rekomendasi di sini
// ============================================================

const sectorModules = {
  akomodasi: {
    label: "Akomodasi (Hotel / Homestay / Vila)",
    moduleTag: "Langkah 2 dari 2 • Modul Akomodasi",
    desc: "Modul Aktif: <strong>Akomodasi</strong> — Fokus pada efisiensi energi kamar, pengelolaan air/laundry, dan pengurangan sampah plastik tamu (Bobot Prioritas: <em>Energi & Air 1.5x</em>).",
    demoSample: {
      name: "Eco-Vila Tirta Bambu",
      location: "Ubud, Gianyar",
      answers: [2, 1, 0, 2, 1, 2, 2, 1, 2, 2, 1, 1]
    },
    weights: { waste: 1.0, energy: 1.5, local: 1.0, nature: 1.0 },
    pillars: [
      {
        pillarId: "waste",
        pillarName: "1. Pengelolaan Sampah & Bebas Plastik Kamar",
        questions: [
          {
            id: "ako_q1",
            text: "Apakah fasilitas kamar telah bebas dari botol air mineral plastik sekali pakai dan perlengkapan mandi (amenities) saset?",
            recommendation: "Sediakan teko kaca (water pitcher) dengan dispenser isi ulang di koridor serta ganti sabun/sampo saset ke dispenser keramik isi ulang."
          },
          {
            id: "ako_q2",
            text: "Apakah tersedia pemilahan sampah (organik, anorganik, residu) di area operasional dan bekerja sama dengan bank sampah lokal?",
            recommendation: "Siapkan tempat sampah terpilah di area dapur/housekeeping dan jadwalkan penjemputan rutin bersama pengelola sampah desa atau bank sampah."
          },
          {
            id: "ako_q3",
            text: "Apakah sampah kebun (daun gugur/ranting) dan sisa dapur penginapan diolah menjadi kompos untuk taman properti?",
            recommendation: "Buat lubang biopori atau komposter aerob di sudut taman untuk mengolah daun kering dan sisa sayur dapur menjadi pupuk organik."
          }
        ]
      },
      {
        pillarId: "energy",
        pillarName: "2. Efisiensi Energi, Air & Laundry",
        questions: [
          {
            id: "ako_q4",
            text: "Apakah penginapan menerapkan program penggunaan ulang handuk dan seprai (towel/linen reuse) atas persetujuan tamu?",
            recommendation: "Letakkan kartu informasi ramah lingkungan di kamar agar tamu dapat memilih mengganti handuk/seprai hanya jika diperlukan untuk menghemat air dan deterjen."
          },
          {
            id: "ako_q5",
            text: "Apakah kamar menggunakan pencahayaan LED hemat energi, pemanas air tenaga surya (solar water heater), atau saklar key-card otomatis?",
            recommendation: "Ganti seluruh lampu pijar kamar/taman ke LED dan pasang stiker pengingat mematikan AC saat tamu keluar kamar."
          },
          {
            id: "ako_q6",
            text: "Apakah air limbah bekas mandi/wastafel (greywater) disaring untuk menyiram taman atau menggunakan keran pembatas debit air (aerator)?",
            recommendation: "Pasang keran aerator bertekanan hemat air pada wastafel dan shower kamar tamu untuk menekan konsumsi air harian."
          }
        ]
      },
      {
        pillarId: "local",
        pillarName: "3. Pemberdayaan Ekonomi & Budaya Lokal",
        questions: [
          {
            id: "ako_q7",
            text: "Apakah minimal 70% staf operasional (resepsionis, housekeeping, keamanan, kebun) direkrut dari warga lokal sekitar?",
            recommendation: "Buka lowongan prioritas bagi pemuda desa setempat dan berikan pelatihan bahasa Inggris serta standar hospitality dasar."
          },
          {
            id: "ako_q8",
            text: "Apakah arsitektur bangunan, furnitur, dan dekorasi kamar menggunakan karya pengrajin lokal serta material ramah lingkungan?",
            recommendation: "Gunakan produk tenun, anyaman bambu, atau kerajinan lokal sebagai elemen dekorasi kamar dan cantumkan profil pengrajinnya."
          },
          {
            id: "ako_q9",
            text: "Apakah penginapan menyediakan buku panduan etika budaya lokal dan aturan kawasan suci bagi tamu saat check-in?",
            recommendation: "Sediakan welcome booklet digital atau cetak di kamar yang menjelaskan sopan santun berpakaian dan larangan di area adat sekitar."
          }
        ]
      },
      {
        pillarId: "nature",
        pillarName: "4. Perlindungan Ekosistem & Produk Ramah Alam",
        questions: [
          {
            id: "ako_q10",
            text: "Apakah produk pembersih lantai, deterjen laundry, dan sabun tamu berbahan ramah lingkungan (biodegradable) yang aman bagi tanah/air?",
            recommendation: "Beralih ke deterjen dan cairan pembersih berbasis tumbuhan (plant-based) atau eco-enzyme agar limbah air tidak mencemari tanah."
          },
          {
            id: "ako_q11",
            text: "Apakah area taman penginapan mempertahankan tanaman endemik lokal tanpa penggunaan pestisida kimia sintetis?",
            recommendation: "Ganti pestisida kimia dengan pestisida nabati (seperti ekstrak daun mimba/bawang putih) dan tanam flora lokal penyerap karbon."
          },
          {
            id: "ako_q12",
            text: "Apakah penginapan hanya merekomendasikan tur wisata yang etis (bebas eksploitasi satwa dan mendukung konservasi)?",
            recommendation: "Kurasi daftar mitra tur di meja resepsionis agar hanya menawarkan wisata budaya, trekking alam, dan konservasi yang bertanggung jawab."
          }
        ]
      }
    ]
  },

  kuliner: {
    label: "Kuliner (Kafe / Restoran)",
    moduleTag: "Langkah 2 dari 2 • Modul Kuliner",
    desc: "Modul Aktif: <strong>Kuliner</strong> — Fokus pada pengurangan limbah makanan (food waste), kemasan bebas plastik, dan rantai pasok pangan lokal (Bobot Prioritas: <em>Sampah & Plastik 1.5x</em>).",
    demoSample: {
      name: "Kopi & Dapur Bumi",
      location: "Denpasar, Bali",
      answers: [2, 2, 1, 1, 1, 2, 2, 2, 1, 2, 0, 1]
    },
    weights: { waste: 1.5, energy: 1.0, local: 1.2, nature: 1.0 },
    pillars: [
      {
        pillarId: "waste",
        pillarName: "1. Zero-Waste Dapur, Kemasan & Minyak Jelantah",
        questions: [
          {
            id: "kul_q1",
            text: "Apakah kafe/restoran telah menghentikan penggunaan sedotan plastik, gelas plastik sekali pakai untuk makan di tempat, dan kantong kresek?",
            recommendation: "Gunakan gelas kaca/keramik untuk dine-in, sedotan bambu/stainless/purun, dan kemasan kertas/singkong (cassava bag) untuk takeaway."
          },
          {
            id: "kul_q2",
            text: "Apakah sisa bahan makanan organik dan ampas kopi dikelola menjadi kompos, eco-enzyme, atau disalurkan ke peternak maggot?",
            recommendation: "Pisahkan limbah organik dapur dari plastik sejak di meja persiapan dan bermitra dengan komunitas pengolah kompos atau budidaya maggot."
          },
          {
            id: "kul_q3",
            text: "Apakah minyak goreng bekas (jelantah) dikumpulkan dalam wadah khusus untuk disetor ke pengolah biodiesel (tidak dibuang ke saluran air)?",
            recommendation: "Sediakan jeriken penampungan minyak jelantah di dapur dan hubungi pengepul resmi minyak jelantah untuk daur ulang energi."
          }
        ]
      },
      {
        pillarId: "energy",
        pillarName: "2. Efisiensi Energi Dapur & Konservasi Air",
        questions: [
          {
            id: "kul_q4",
            text: "Apakah area makan memaksimalkan ventilasi udara alami dan pencahayaan matahari pada siang hari untuk mengurangi beban AC dan lampu?",
            recommendation: "Gunakan desain semi-terbuka atau skylight alami pada ruang makan siang hari serta ganti seluruh lampu ke LED hemat daya."
          },
          {
            id: "kul_q5",
            text: "Apakah peralatan pendingin (kulkas/freezer) dan kompor dapur dirawat rutin agar tidak boros listrik/gas?",
            recommendation: "Periksa karet pintu kulkas secara berkala, atur suhu sesuai standar bahan pangan, dan bersihkan burner kompor agar pembakaran efisien."
          },
          {
            id: "kul_q6",
            text: "Apakah area pencucian piring menggunakan teknik hemat air (merendam sebelum membilas) serta dilengkapi perangkap lemak (grease trap)?",
            recommendation: "Pasang grease trap sederhana di bawah bak cuci piring agar minyak dan sisa makanan tidak menyumbat dan mencemari saluran air umum."
          }
        ]
      },
      {
        pillarId: "local",
        pillarName: "3. Rantai Pasok Pangan Lokal (Farm-to-Table)",
        questions: [
          {
            id: "kul_q7",
            text: "Apakah minimal 60% bahan baku (sayur, buah, rempah, kopi, ikan/daging) dibeli langsung dari petani, nelayan, atau pasar lokal?",
            recommendation: "Bangun kemitraan langsung dengan kelompok tani atau koperasi nelayan setempat untuk memangkas rantai distribusi dan jejak karbon transportasi."
          },
          {
            id: "kul_q8",
            text: "Apakah menu restoran mengutamakan bahan pangan musiman dan masakan tradisional lokal daripada bahan impor kemasan?",
            recommendation: "Kembangkan menu unggulan berbasis pangan lokal musiman untuk mendukung ketahanan pangan daerah dan menarik minat wisatawan."
          },
          {
            id: "kul_q9",
            text: "Apakah staf dapur dan pramusaji berasal dari warga lokal dan dilatih mengenai standar kebersihan serta pengurangan sampah?",
            recommendation: "Rekrut tenaga kerja dari lingkungan sekitar dan adakan briefing rutin mengenai pemilahan sampah dapur."
          }
        ]
      },
      {
        pillarId: "nature",
        pillarName: "4. Edukasi Pelanggan & Pencegahan Food Waste",
        questions: [
          {
            id: "kul_q10",
            text: "Apakah restoran menyediakan opsi ukuran porsi (kecil/reguler) atau kebijakan bungkus sisa makanan agar pelanggan tidak menyisakan makanan?",
            recommendation: "Tawarkan pilihan porsi nasi/lauk saat pemesanan dan ingatkan pelanggan secara ramah untuk menghabiskan makanan yang dipesan."
          },
          {
            id: "kul_q11",
            text: "Apakah tersedia stasiun isi ulang air minum (water refill) gratis atau diskon khusus bagi pelanggan yang membawa tumbler sendiri?",
            recommendation: "Berikan potongan harga Rp2.000–Rp5.000 bagi pelanggan yang membawa tumbler/wadah makan sendiri saat membeli minuman atau takeaway."
          },
          {
            id: "kul_q12",
            text: "Apakah menu restoran bebas dari bahan satwa dilindungi atau hasil tangkapan laut yang merusak ekosistem (seperti sirip hiu/penyu)?",
            recommendation: "Pastikan seluruh bahan seafood berasal dari tangkapan ramah lingkungan dan cantumkan komitmen bahan berkelanjutan di buku menu."
          }
        ]
      }
    ]
  },

  destinasi: {
    label: "Destinasi Wisata / Operator Tur",
    moduleTag: "Langkah 2 dari 2 • Modul Destinasi & Tur",
    desc: "Modul Aktif: <strong>Destinasi Wisata</strong> — Fokus pada konservasi ekosistem, daya dukung pengunjung, dan etika kawasan adat (Bobot Prioritas: <em>Ekosistem & Edukasi 1.5x</em>).",
    demoSample: {
      name: "Ekowisata Hutan & Desa Adat Lestari",
      location: "Bangli, Bali",
      answers: [2, 2, 1, 2, 1, 1, 2, 2, 2, 2, 1, 1]
    },
    weights: { waste: 1.0, energy: 1.0, local: 1.2, nature: 1.5 },
    pillars: [
      {
        pillarId: "waste",
        pillarName: "1. Pengendalian Sampah Kawasan Wisata",
        questions: [
          {
            id: "des_q1",
            text: "Apakah diterapkan aturan pemeriksaan barang bawaan berpotensi sampah (seperti botol/kemasan plastik) sebelum wisatawan masuk kawasan?",
            recommendation: "Terapkan sistem 'Bawa Pulang Sampahmu' (Pack In, Pack Out) di pintu masuk jalur trekking, pantai, atau kawasan konservasi."
          },
          {
            id: "des_q2",
            text: "Apakah tersedia titik kumpul sampah terpilah di area gerbang utama yang rutin diangkut keluar kawasan (tidak dibakar atau ditimbun di hutan)?",
            recommendation: "Tempatkan bak sampah terpilah bertutup rapat (aman dari satwa liar) di pos utama dan jadwalkan pengangkutan ke TPS resmi."
          },
          {
            id: "des_q3",
            text: "Apakah pengelola menyediakan fasilitas pengisian ulang air minum (refill station) di titik awal/istirahat wisata?",
            recommendation: "Sediakan galon air minum layak konsumsi di pos registrasi agar wisatawan tidak perlu membeli air botol plastik baru."
          }
        ]
      },
      {
        pillarId: "energy",
        pillarName: "2. Infrastruktur Rendah Emisi & Tata Ruang",
        questions: [
          {
            id: "des_q4",
            text: "Apakah area inti destinasi membatasi kendaraan bermotor dan mendorong wisatawan berjalan kaki, bersepeda, atau memakai kendaraan listrik?",
            recommendation: "Sediakan kantong parkir terpusat di luar zona inti dan bangun jalur pejalan kaki atau jalur sepeda yang aman."
          },
          {
            id: "des_q5",
            text: "Apakah fasilitas umum (pos informasi, toilet, jalur jalan) dibangun menggunakan material alami lokal tanpa merusak kontur tanah/pohon?",
            recommendation: "Gunakan material batu alam, kayu legal, atau bambu untuk papan petunjuk dan gazebo agar menyatu dengan lanskap alam."
          },
          {
            id: "des_q6",
            text: "Apakah penerangan luar ruangan di kawasan wisata menggunakan lampu tenaga surya (solar cell) yang tidak mengganggu satwa malam?",
            recommendation: "Gunakan lampu jalur tenaga surya berintensitas rendah (warm light) agar hemat listrik sekaligus menjaga ritme alami satwa liar."
          }
        ]
      },
      {
        pillarId: "local",
        pillarName: "3. Keterlibatan Masyarakat Adat & Ekonomi Desa",
        questions: [
          {
            id: "des_q7",
            text: "Apakah 100% pemandu wisata lokal (local guide) berasal dari masyarakat desa setempat yang memahami sejarah dan alam kawasan?",
            recommendation: "Wajibkan penggunaan pemandu lokal bagi wisatawan yang masuk ke zona alam/adat serta berikan pelatihan pertolongan pertama dan interpretasi alam."
          },
          {
            id: "des_q8",
            text: "Apakah terdapat mekanisme pembagian hasil tiket masuk yang transparan untuk kas desa adat dan dana pelestarian lingkungan?",
            recommendation: "Alokasikan persentase tetap dari setiap tiket masuk (misal 15–20%) khusus untuk kas pemeliharaan alam dan kegiatan sosial warga."
          },
          {
            id: "des_q9",
            text: "Apakah wisatawan diberikan pengarahan (safety & cultural briefing) mengenai etika kawasan suci, larangan, dan tata krama sebelum tur dimulai?",
            recommendation: "Pasang papan informasi etika wisata di gerbang masuk dan wajibkan pemandu menyampaikan briefing 3 menit sebelum perjalanan dimulai."
          }
        ]
      },
      {
        pillarId: "nature",
        pillarName: "4. Perlindungan Ekosistem & Daya Dukung (Carrying Capacity)",
        questions: [
          {
            id: "des_q10",
            text: "Apakah destinasi menerapkan batas kuota maksimal pengunjung harian (carrying capacity) untuk mencegah kerusakan alam dan overtourism?",
            recommendation: "Tetapkan kuota kunjungan harian berdasarkan luas jalur/ekosistem dan terapkan sistem reservasi jam kunjungan."
          },
          {
            id: "des_q11",
            text: "Apakah atraksi wisata bebas dari aktivitas menyentuh, memberi makan, atau mengurung satwa liar demi konten foto wisatawan?",
            recommendation: "Terapkan kode etik pengamatan satwa jarak aman dan larang keras pemberian makanan manusia kepada satwa liar (seperti monyet/burung)."
          },
          {
            id: "des_q12",
            text: "Apakah wisatawan diajak berpartisipasi dalam aktivitas konservasi nyata (seperti adopsi pohon, bersih jalur, atau edukasi keanekaragaman hayati)?",
            recommendation: "Sediakan paket wisata edukasi berupa penanaman bibit pohon endemik yang tercatat lokasi koordinatnya bagi pengunjung."
          }
        ]
      }
    ]
  }
};