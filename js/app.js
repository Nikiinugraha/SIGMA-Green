// ============================================================
// SIGMA-Green — Logika Interaktif, Kalkulator DSS & LocalStorage
// File: js/app.js
// ============================================================

const STORAGE_KEY = 'sigma_green_v21_report';
// Ganti nomor WhatsApp di bawah dengan nomor tim konsultan aktif (format 62...)
const CONSULTANT_WA_NUMBER = '6281234567890';

const bizTypeSelect = document.getElementById('biz-type');
const weightInfoText = document.getElementById('weight-info-text');
const activeModuleTag = document.getElementById('active-module-tag');
const questionsContainer = document.getElementById('questions-container');

// Render Kuesioner Spesifik Berdasarkan Kategori Usaha
function renderQuestions() {
  const selectedSector = bizTypeSelect.value;
  const moduleData = sectorModules[selectedSector];
  const currentWeights = moduleData.weights;

  weightInfoText.innerHTML = moduleData.desc;
  activeModuleTag.textContent = moduleData.moduleTag;

  questionsContainer.innerHTML = '';

  moduleData.pillars.forEach(pillar => {
    const w = currentWeights[pillar.pillarId];
    const isPriority = w > 1.0;

    const section = document.createElement('div');
    section.className = 'space-y-4';

    const header = document.createElement('div');
    header.className = 'flex flex-wrap items-center justify-between gap-2 bg-emerald-500/10 px-4 py-2.5 rounded-xl border border-emerald-500/25';
    header.innerHTML = `
      <h3 class="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-emerald-300">${pillar.pillarName}</h3>
      <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold ${isPriority ? 'bg-emerald-500 text-slate-950' : 'bg-white/10 text-zinc-300'}">
        Bobot Sektor: ${w}x ${isPriority ? '(Prioritas)' : ''}
      </span>
    `;
    section.appendChild(header);

    pillar.questions.forEach(q => {
      const qBox = document.createElement('div');
      qBox.className = 'p-4 rounded-xl border border-white/10 bg-black/25 space-y-3';
      qBox.innerHTML = `
        <p class="text-sm font-medium text-zinc-100 leading-snug">${q.text}</p>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div>
            <input type="radio" name="${q.id}" id="${q.id}_0" value="0" class="hidden option-radio" required>
            <label for="${q.id}_0" class="option-label block cursor-pointer text-center py-2 px-3 rounded-lg text-xs font-medium transition">
              Belum Diterapkan (0)
            </label>
          </div>
          <div>
            <input type="radio" name="${q.id}" id="${q.id}_1" value="1" class="hidden option-radio">
            <label for="${q.id}_1" class="option-label block cursor-pointer text-center py-2 px-3 rounded-lg text-xs font-medium transition">
              Sebagian / Uji Coba (1)
            </label>
          </div>
          <div>
            <input type="radio" name="${q.id}" id="${q.id}_2" value="2" class="hidden option-radio">
            <label for="${q.id}_2" class="option-label block cursor-pointer text-center py-2 px-3 rounded-lg text-xs font-medium transition">
              Sudah Konsisten (2)
            </label>
          </div>
        </div>
      `;
      section.appendChild(qBox);
    });

    questionsContainer.appendChild(section);
  });
}

bizTypeSelect.addEventListener('change', renderQuestions);
renderQuestions();

// Tombol Isi Demo Cepat (Menyesuaikan Sektor yang Sedang Aktif)
document.getElementById('fill-demo-btn').addEventListener('click', () => {
  const selectedSector = bizTypeSelect.value;
  const moduleData = sectorModules[selectedSector];
  const demo = moduleData.demoSample;

  document.getElementById('biz-name').value = demo.name;
  document.getElementById('biz-location').value = demo.location;

  let i = 0;
  moduleData.pillars.forEach(pillar => {
    pillar.questions.forEach(q => {
      const val = demo.answers[i % demo.answers.length];
      const radio = document.getElementById(`${q.id}_${val}`);
      if (radio) radio.checked = true;
      i++;
    });
  });
});

// Fungsi Render Laporan Hasil Audit
function renderReport(reportData) {
  const resultSection = document.getElementById('audit-result-section');

  document.getElementById('res-biz-name').textContent = reportData.bizName;
  document.getElementById('res-biz-meta').textContent = `${reportData.bizTypeLabel} • ${reportData.bizLocation} • Tanggal Audit: ${reportData.date}`;
  document.getElementById('res-percentage').textContent = `${reportData.finalPercent}%`;
  document.getElementById('res-raw-score').textContent = `Skor Terbobot: ${reportData.weightedScore.toFixed(1)} / ${reportData.maxWeightedScore.toFixed(1)} poin`;

  const badgeEl = document.getElementById('res-tier-badge');
  const titleEl = document.getElementById('res-tier-title');
  const descEl = document.getElementById('res-tier-desc');
  const ctaTag = document.getElementById('consult-cta-tag');
  const ctaTitle = document.getElementById('consult-cta-title');
  const ctaDesc = document.getElementById('consult-cta-desc');

  let tierName = '';

  if (reportData.finalPercent >= 80) {
    tierName = 'GOLD SUSTAINABLE CHAMPION';
    badgeEl.textContent = '🥇 GOLD SUSTAINABLE CHAMPION';
    badgeEl.className = 'inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-extrabold bg-emerald-500/20 border border-emerald-500/40 text-emerald-300';
    titleEl.textContent = 'Sangat Siap & Memenuhi Standar Green Tourism';
    descEl.textContent = 'Unit usaha Anda telah menerapkan prinsip keberlanjutan secara konsisten pada indikator spesifik sektor Anda.';
    ctaTag.textContent = 'Tahap Verifikasi Sertifikasi Resmi';
    ctaTitle.textContent = 'Siap Melangkah ke Audit Lapangan & Sertifikasi?';
    ctaDesc.innerHTML = 'Skor Anda sudah mencapai tingkat <strong>Gold</strong>. Jadwalkan verifikasi lapangan bersama tim <strong>Green Consultant</strong> kami untuk penerbitan sertifikat terverifikasi.';
  } else if (reportData.finalPercent >= 50) {
    tierName = 'SILVER GREEN PARTNER';
    badgeEl.textContent = '🥈 SILVER GREEN PARTNER';
    badgeEl.className = 'inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-extrabold bg-zinc-500/20 border border-zinc-400/40 text-zinc-200';
    titleEl.textContent = 'Cukup Siap — Dalam Tahap Transisi Hijau';
    descEl.textContent = 'Fondasi praktik ramah lingkungan sudah berjalan baik. Selesaikan checklist aksi prioritas di bawah untuk naik ke tingkat Gold.';
    ctaTag.textContent = 'Layanan Pendampingan Lanjutan';
    ctaTitle.textContent = 'Butuh Bantuan Menerapkan Rekomendasi di Atas?';
    ctaDesc.innerHTML = 'Jadwalkan sesi review dengan tim <strong>Green Consultant</strong> kami untuk menyusun SOP ramah lingkungan dan mengejar target tingkat Gold.';
  } else {
    tierName = 'BRONZE ECO-STARTER';
    badgeEl.textContent = '🥉 BRONZE ECO-STARTER';
    badgeEl.className = 'inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-extrabold bg-amber-500/20 border border-amber-500/40 text-amber-300';
    titleEl.textContent = 'Tahap Awal — Membutuhkan Pembenahan Dasar';
    descEl.textContent = 'Usaha Anda baru memulai langkah menuju pariwisata berkelanjutan. Gunakan checklist spesifik sektor di bawah sebagai panduan bertahap.';
    ctaTag.textContent = 'Layanan Pendampingan Lanjutan';
    ctaTitle.textContent = 'Butuh Pendampingan Awal Menuju Standar Hijau?';
    ctaDesc.innerHTML = 'Tim <strong>Green Consultant</strong> kami siap membantu menyusun prioritas perbaikan dasar yang hemat biaya untuk usaha Anda.';
  }

  // Render Breakdown per Pilar
  const breakdownContainer = document.getElementById('pillar-breakdown');
  breakdownContainer.innerHTML = '';
  reportData.pillarResults.forEach(p => {
    const barColor = p.percent >= 80 ? 'bg-emerald-500' : (p.percent >= 50 ? 'bg-amber-400' : 'bg-rose-500');
    breakdownContainer.innerHTML += `
      <div class="p-4 rounded-xl border border-white/10 bg-black/25 space-y-2.5">
        <div class="flex justify-between items-center text-xs font-bold">
          <span class="text-zinc-200">${p.name} <span class="text-emerald-400">(${p.weight}x)</span></span>
          <span class="text-white">${p.percent}%</span>
        </div>
        <div class="w-full h-2 bg-white/10 rounded-full overflow-hidden">
          <div class="h-full ${barColor} rounded-full transition-all duration-500" style="width: ${p.percent}%"></div>
        </div>
      </div>
    `;
  });

  // Render Checklist Rekomendasi Interaktif
  renderChecklist(reportData);

  // Update Link WhatsApp Green Consultant otomatis
  const waMessage = encodeURIComponent(
    `Halo Tim Green Consultant SIGMA-Green,

Saya baru saja melakukan Self-Audit Green Readiness dengan hasil berikut:
` +
    `• Nama Usaha: ${reportData.bizName}
` +
    `• Modul Sektor: ${reportData.bizTypeLabel}
` +
    `• Lokasi: ${reportData.bizLocation}
` +
    `• Skor Kesiapan: ${reportData.finalPercent}% (${tierName})

` +
    `Saya tertarik untuk menjadwalkan sesi review tindak lanjut.`
  );
  document.getElementById('wa-consult-btn').href = `https://wa.me/${CONSULTANT_WA_NUMBER}?text=${waMessage}`;

  resultSection.classList.remove('hidden');
}

// Render & Simpan Status Checklist Perbaikan
function renderChecklist(reportData) {
  const recContainer = document.getElementById('recommendations-list');
  const progressBadge = document.getElementById('checklist-progress-badge');
  recContainer.innerHTML = '';

  const recs = reportData.recommendations;
  if (recs.length === 0) {
    progressBadge.textContent = 'Progres: 100% Optimal';
    recContainer.innerHTML = `
      <div class="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-sm text-emerald-300 font-semibold">
        🎉 Selamat! Seluruh indikator pada modul ini telah mencapai skor maksimal.
      </div>
    `;
    return;
  }

  const doneCount = recs.filter(r => r.done).length;
  progressBadge.textContent = `Progres: ${doneCount}/${recs.length} Selesai`;

  recs.forEach((rec, index) => {
    const isHigh = rec.priority === 'Prioritas Tinggi';
    const tagStyle = isHigh
      ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
      : 'bg-amber-500/20 text-amber-300 border border-amber-500/30';

    const itemDiv = document.createElement('label');
    itemDiv.className = `p-4 rounded-xl border ${rec.done ? 'border-emerald-500/30 bg-emerald-500/5' : 'border-white/10 bg-black/25'} flex items-start gap-3.5 cursor-pointer transition hover:border-emerald-500/40`;
    itemDiv.innerHTML = `
      <input type="checkbox" ${rec.done ? 'checked' : ''} data-index="${index}" class="rec-checkbox mt-1 w-4 h-4 rounded accent-emerald-500 cursor-pointer" />
      <div class="space-y-1 flex-1">
        <div class="flex flex-wrap items-center gap-2">
          <span class="px-2.5 py-0.5 rounded-md text-[11px] font-bold ${tagStyle}">${rec.priority}</span>
          <span class="text-xs font-semibold text-zinc-400">${rec.pillar}</span>
        </div>
        <p class="text-sm font-medium ${rec.done ? 'task-done' : 'text-zinc-200'}">${rec.text}</p>
      </div>
    `;
    recContainer.appendChild(itemDiv);
  });

  document.querySelectorAll('.rec-checkbox').forEach(cb => {
    cb.addEventListener('change', (e) => {
      const idx = parseInt(e.target.dataset.index);
      reportData.recommendations[idx].done = e.target.checked;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reportData));
      renderChecklist(reportData);
    });
  });
}

// Submit Form Audit
const auditForm = document.getElementById('audit-form');
auditForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const bizName = document.getElementById('biz-name').value.trim();
  const bizTypeKey = document.getElementById('biz-type').value;
  const moduleData = sectorModules[bizTypeKey];
  const bizTypeLabel = moduleData.label;
  const weights = moduleData.weights;
  const bizLocation = document.getElementById('biz-location').value.trim();

  let weightedScore = 0;
  let maxWeightedScore = 0;
  const weakRecommendations = [];
  const pillarResults = [];

  moduleData.pillars.forEach(pillar => {
    const w = weights[pillar.pillarId];
    let rawPillarScore = 0;
    const rawPillarMax = pillar.questions.length * 2;

    pillar.questions.forEach(q => {
      const selected = document.querySelector(`input[name="${q.id}"]:checked`);
      const val = selected ? parseInt(selected.value) : 0;
      rawPillarScore += val;

      if (val < 2) {
        weakRecommendations.push({
          priority: val === 0 ? 'Prioritas Tinggi' : 'Peningkatan',
          pillar: pillar.pillarName.replace(/^\d+\.\s*/, ''),
          text: q.recommendation,
          done: false
        });
      }
    });

    const pillarWeightedScore = rawPillarScore * w;
    const pillarWeightedMax = rawPillarMax * w;

    weightedScore += pillarWeightedScore;
    maxWeightedScore += pillarWeightedMax;

    pillarResults.push({
      name: pillar.pillarName,
      weight: w,
      percent: Math.round((rawPillarScore / rawPillarMax) * 100)
    });
  });

  const finalPercent = Math.round((weightedScore / maxWeightedScore) * 100);
  weakRecommendations.sort((a, b) => (a.priority === 'Prioritas Tinggi' ? -1 : 1));

  const today = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });

  const reportData = {
    bizName,
    bizTypeKey,
    bizTypeLabel,
    bizLocation,
    date: today,
    weightedScore,
    maxWeightedScore,
    finalPercent,
    pillarResults,
    recommendations: weakRecommendations
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(reportData));

  document.getElementById('saved-banner').classList.remove('hidden');
  document.getElementById('saved-banner-text').textContent = `${bizName} (${finalPercent}%) — Tersimpan di browser ini.`;
  renderReport(reportData);
  document.getElementById('audit-result-section').scrollIntoView({ behavior: 'smooth' });
});

// Tombol Hapus Riwayat & Ulangi Audit
document.getElementById('reset-audit-btn').addEventListener('click', () => {
  localStorage.removeItem(STORAGE_KEY);
  auditForm.reset();
  renderQuestions();
  document.getElementById('audit-result-section').classList.add('hidden');
  document.getElementById('saved-banner').classList.add('hidden');
  document.getElementById('form-audit').scrollIntoView({ behavior: 'smooth' });
});

// Modal Jadwal Konsultasi
const consultModal = document.getElementById('consult-modal');
document.getElementById('open-consult-modal').addEventListener('click', () => {
  document.getElementById('consult-booking-form').classList.remove('hidden');
  document.getElementById('consult-success-msg').classList.add('hidden');
  consultModal.classList.remove('hidden');
});
document.getElementById('close-consult-modal').addEventListener('click', () => {
  consultModal.classList.add('hidden');
});
document.getElementById('consult-booking-form').addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('consult-booking-form').classList.add('hidden');
  document.getElementById('consult-success-msg').classList.remove('hidden');
});

// Cek Data Tersimpan Saat Halaman Dibuka
window.addEventListener('DOMContentLoaded', () => {
  const savedRaw = localStorage.getItem(STORAGE_KEY);
  if (savedRaw) {
    try {
      const savedData = JSON.parse(savedRaw);
      document.getElementById('saved-banner').classList.remove('hidden');
      document.getElementById('saved-banner-text').textContent = `${savedData.bizName} (${savedData.finalPercent}%) — Tersimpan pada ${savedData.date}.`;
      renderReport(savedData);
    } catch (err) {
      localStorage.removeItem(STORAGE_KEY);
    }
  }
});

// ============================================
// Active Nav Link (CSS Native + Vanilla JS)
// ============================================
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('#tentang, #form-audit, #tier-info');

function setActiveLink(id) {
  navLinks.forEach(link => {
    const isMatch = link.getAttribute('href') === `#${id}`;
    link.classList.toggle('active', isMatch);
  });
}

// 1. Langsung pindah saat diklik
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    const targetId = link.getAttribute('href').replace('#', '');
    setActiveLink(targetId);
  });
});

// 2. Otomatis pindah saat user scroll / diam di section tertentu
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setActiveLink(entry.target.id);
      }
    });
  },
  {
    rootMargin: '-30% 0px -60% 0px',
    threshold: 0
  }
);

sections.forEach(section => observer.observe(section));
