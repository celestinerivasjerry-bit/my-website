const PORTFOLIO_COLUMNS = [
  {
    title: "Creative & Contest",
    videos: [
      {
        name: "Video Lomba Kreatif",
        duration: "00:50",
        orientation: "portrait",
        driveUrl: "https://drive.google.com/file/d/GANTI_ID_VIDEO_1/view?usp=sharing"
      },
      {
        name: "Visual Concept Edit",
        duration: "00:45",
        orientation: "portrait",
        driveUrl: "https://drive.google.com/file/d/GANTI_ID_VIDEO_2/view?usp=sharing"
      }
    ]
  },
  {
    title: "Educational & Info",
    videos: [
      {
        name: "Video Edukasi & Fakta",
        duration: "01:00",
        orientation: "portrait",
        driveUrl: "https://drive.google.com/file/d/GANTI_ID_VIDEO_3/view?usp=sharing"
      },
      {
        name: "Infografis Penjelasan",
        duration: "00:55",
        orientation: "portrait",
        driveUrl: "https://drive.google.com/file/d/GANTI_ID_VIDEO_4/view?usp=sharing"
      }
    ]
  },
  {
    title: "Event & Sports",
    videos: [
      {
        name: "Recap Event & Acara",
        duration: "01:20",
        orientation: "landscape",
        driveUrl: "https://drive.google.com/file/d/GANTI_ID_VIDEO_5/view?usp=sharing"
      },
      {
        name: "Highlight Sports",
        duration: "00:48",
        orientation: "portrait",
        driveUrl: "https://drive.google.com/file/d/GANTI_ID_VIDEO_6/view?usp=sharing"
      }
    ]
  },
  {
    title: "Motion Graphics",
    videos: [
      {
        name: "Animasi 2D & Teks",
        duration: "00:25",
        orientation: "portrait",
        driveUrl: "https://drive.google.com/file/d/GANTI_ID_VIDEO_7/view?usp=sharing"
      },
      {
        name: "Logo & Intro Bumper",
        duration: "00:15",
        orientation: "landscape",
        driveUrl: "https://drive.google.com/file/d/GANTI_ID_VIDEO_8/view?usp=sharing"
      }
    ]
  },
  {
    title: "Penjualan Product",
    videos: [
      {
        name: "Video Iklan Produk",
        duration: "00:30",
        orientation: "portrait",
        driveUrl: "https://drive.google.com/file/d/GANTI_ID_VIDEO_9/view?usp=sharing"
      },
      {
        name: "Promo UMKM & Brand",
        duration: "00:40",
        orientation: "portrait",
        driveUrl: "https://drive.google.com/file/d/GANTI_ID_VIDEO_10/view?usp=sharing"
      }
    ]
  },
  {
    title: "Short-Form Content",
    videos: [
      {
        name: "TikTok & Reels Cut",
        duration: "00:42",
        orientation: "portrait",
        driveUrl: "https://drive.google.com/file/d/GANTI_ID_VIDEO_11/view?usp=sharing"
      },
      {
        name: "Shorts Hook & Subtitle",
        duration: "00:52",
        orientation: "portrait",
        driveUrl: "https://drive.google.com/file/d/GANTI_ID_VIDEO_12/view?usp=sharing"
      }
    ]
  },
  {
    title: "YouTube & Long-Form",
    videos: [
      {
        name: "Vlog & Storytelling",
        duration: "02:15",
        orientation: "landscape",
        driveUrl: "https://drive.google.com/file/d/GANTI_ID_VIDEO_13/view?usp=sharing"
      },
      {
        name: "Full Episode Highlight",
        duration: "01:45",
        orientation: "landscape",
        driveUrl: "https://drive.google.com/file/d/GANTI_ID_VIDEO_14/view?usp=sharing"
      }
    ]
  }
];

let activeFolderFilter = 'ALL';

function extractDriveFileId(url) {
  if (!url) return "";
  const patterns = [
    /\/file\/d\/([a-zA-Z0-9_-]+)/,
    /[?&]id=([a-zA-Z0-9_-]+)/,
    /\/d\/([a-zA-Z0-9_-]+)/
  ];
  for (const regex of patterns) {
    const match = url.match(regex);
    if (match && match[1]) return match[1];
  }
  return url.trim();
}

function renderFilterBar() {
  const bar = document.getElementById('portfolio-filter-bar');
  if (!bar) return;

  const allBtnClass = activeFolderFilter === 'ALL'
    ? 'bg-limevolt-400 text-cobalt-950 font-extrabold border-limevolt-400 shadow-md scale-[1.03]'
    : 'bg-cobalt-950/60 text-white hover:border-limevolt-400 border-white/20';

  let html = `
    <button onclick="setFolderFilter('ALL')" class="px-4 py-2 rounded-full border text-xs font-bold shrink-0 transition-all duration-200 ${allBtnClass}">
      Semua (${PORTFOLIO_COLUMNS.length} Folder)
    </button>
  `;

  PORTFOLIO_COLUMNS.forEach((col, idx) => {
    const isSelected = activeFolderFilter === idx;
    const btnClass = isSelected
      ? 'bg-limevolt-400 text-cobalt-950 font-extrabold border-limevolt-400 shadow-md scale-[1.03]'
      : 'bg-cobalt-950/60 text-white hover:border-limevolt-400 border-white/20';
    html += `
      <button onclick="setFolderFilter(${idx})" class="px-4 py-2 rounded-full border text-xs font-bold shrink-0 transition-all duration-200 ${btnClass}">
        ${col.title}
      </button>
    `;
  });

  bar.innerHTML = html;
}

function setFolderFilter(filterValue) {
  activeFolderFilter = filterValue;
  renderFilterBar();
  renderSixColumnPortfolio();
  if (window.ScrollTrigger) ScrollTrigger.refresh();
}

function renderSixColumnPortfolio() {
  const grid = document.getElementById('portfolio-6-columns');
  if (!grid) return;

  const isSingle = activeFolderFilter !== 'ALL';
  grid.className = isSingle
    ? 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 items-start'
    : 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-3.5 items-start';

  const columnsToRender = isSingle
    ? [{ col: PORTFOLIO_COLUMNS[activeFolderFilter], originalIdx: activeFolderFilter }]
    : PORTFOLIO_COLUMNS.map((col, idx) => ({ col, originalIdx: idx }));

  if (isSingle) {
    const { col, originalIdx } = columnsToRender[0];
    grid.innerHTML = col.videos.map((vid, vidIndex) => renderVideoCard(vid, originalIdx, vidIndex)).join('');
  } else {
    grid.innerHTML = columnsToRender.map(({ col, originalIdx }) => {
      const itemsHtml = col.videos.map((vid, vidIndex) => renderVideoCard(vid, originalIdx, vidIndex)).join('');
      return `
        <div class="flex flex-col gap-3">
          <div class="px-3.5 py-2.5 rounded-2xl bg-cobalt-950/80 border border-white/20 flex items-center justify-between gap-2">
            <span class="text-xs font-extrabold text-white truncate" title="${col.title}">${col.title}</span>
            <span class="px-2 py-0.5 rounded-full bg-limevolt-400 text-cobalt-950 text-[10px] font-mono font-extrabold shrink-0">${col.videos.length}</span>
          </div>
          <div class="flex flex-col gap-3">
            ${itemsHtml}
          </div>
        </div>
      `;
    }).join('');
  }

  if (window.lucide) {
    try { lucide.createIcons(); } catch (e) {}
  }

  if (window.gsap) {
    gsap.fromTo(
      '#portfolio-6-columns .cobalt-card',
      { y: 22, opacity: 0, scale: 0.96 },
      { y: 0, opacity: 1, scale: 1, duration: 0.45, stagger: 0.035, ease: 'back.out(1.3)', clearProps: 'transform' }
    );
  }
}

function renderVideoCard(vid, colIndex, vidIndex) {
  const fileId = extractDriveFileId(vid.driveUrl);
  const isPlaceholder = !fileId || fileId.startsWith('GANTI_ID');
  const isLandscape = vid.orientation === 'landscape';
  const thumbUrl = isPlaceholder ? '' : `https://drive.google.com/thumbnail?id=${fileId}&sz=w800`;
  const playerBoxId = `gdrive-box-${colIndex}-${vidIndex}`;
  const safeName = vid.name.replace(/'/g, "\'");

  return `
    <div class="cobalt-card rounded-2xl overflow-hidden">
      <div id="${playerBoxId}" class="relative aspect-[9/16] w-full bg-cobalt-950 overflow-hidden group">
        ${thumbUrl ? `
          <img 
            src="${thumbUrl}" 
            alt="${vid.name}" 
            loading="lazy" 
            onerror="this.style.display='none'" 
            class="${isLandscape ? 'rotated-landscape-frame object-cover' : 'w-full h-full object-cover'} opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
          >
        ` : ''}

        <div class="absolute inset-0 -z-10 bg-gradient-to-b from-cobalt-800 to-cobalt-950 flex flex-col items-center justify-center gap-1">
          <span class="text-[10px] font-mono font-bold text-blue-200">9:16 REEL</span>
          ${isLandscape ? '<span class="text-[9px] font-mono font-bold text-limevolt-400">ROTATED 90&deg;</span>' : ''}
        </div>

        ${isLandscape ? `
          <span class="absolute top-2 left-2 z-10 px-2 py-0.5 rounded-full bg-cobalt-950/90 border border-limevolt-400/50 font-mono text-[9px] font-bold text-limevolt-400 pointer-events-none flex items-center gap-1">
            <i data-lucide="rotate-cw" class="w-2.5 h-2.5"></i> 16:9
          </span>
        ` : ''}

        <button 
          onclick="playInlineGdrive('${playerBoxId}', '${fileId}', '${safeName}', '${vid.orientation}')"
          class="absolute inset-0 z-10 flex items-center justify-center bg-cobalt-950/30 hover:bg-cobalt-950/10 transition-colors focus:outline-none"
          aria-label="Putar ${vid.name}">
          <span class="w-12 h-12 rounded-full bg-limevolt-400 text-cobalt-950 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
            <i data-lucide="play" class="w-5 h-5 fill-current ml-0.5"></i>
          </span>
        </button>

        <span class="absolute bottom-2 right-2 z-10 px-2 py-0.5 rounded-full bg-cobalt-950/90 font-mono text-[10px] font-bold text-white pointer-events-none">
          ${vid.duration}
        </span>
      </div>

      <div class="p-2.5 flex items-center justify-between gap-1.5 bg-cobalt-950 border-t border-white/10">
        <p class="text-xs font-bold text-white truncate" title="${vid.name}">${vid.name}</p>
        <div class="flex items-center gap-1 shrink-0">
          ${isLandscape ? `
            <button 
              onclick="toggleCardRotation('${playerBoxId}')"
              class="p-1 rounded-lg text-limevolt-400 hover:bg-white/10 transition-colors"
              title="Putar Rotasi 90° / Normal">
              <i data-lucide="rotate-cw" class="w-3.5 h-3.5"></i>
            </button>
          ` : ''}
          <button 
            onclick="openVideoModal('${fileId}', '${safeName}', '${vid.orientation}')"
            class="p-1 rounded-lg text-blue-200 hover:text-limevolt-400 hover:bg-white/10 transition-colors"
            title="Perbesar">
            <i data-lucide="maximize-2" class="w-3.5 h-3.5"></i>
          </button>
        </div>
      </div>
    </div>
  `;
}

function playInlineGdrive(boxId, fileId, title, orientation) {
  const box = document.getElementById(boxId);
  if (!box) return;

  if (!fileId || fileId.startsWith('GANTI_ID')) {
    box.innerHTML = `
      <div class="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-cobalt-950 text-white space-y-1.5">
        <p class="text-xs font-extrabold text-limevolt-400">Link Video Belum Diisi</p>
        <p class="text-[11px] text-blue-100 leading-relaxed">Tempel link file Google Drive pada <code class="text-limevolt-400">PORTFOLIO_COLUMNS</code> di script.js.</p>
      </div>
    `;
    return;
  }

  const isLandscape = orientation === 'landscape';
  const frameClass = isLandscape
    ? 'rotated-landscape-frame border-0 bg-black'
    : 'w-full h-full border-0 bg-black';

  box.innerHTML = `
    <iframe 
      src="https://drive.google.com/file/d/${fileId}/preview" 
      title="${title}"
      class="${frameClass}"
      allow="autoplay; fullscreen"
      allowfullscreen>
    </iframe>
  `;
}

function toggleCardRotation(boxId) {
  const box = document.getElementById(boxId);
  if (!box) return;
  const target = box.querySelector('.rotated-landscape-frame');
  if (target) target.classList.toggle('unrotated');
}

function openVideoModal(fileId, title, orientation) {
  const modal = document.getElementById('video-modal');
  const dialog = document.getElementById('video-modal-dialog');
  const container = document.getElementById('modal-video-container');
  const titleEl = document.getElementById('modal-video-title');
  if (!modal || !container || !dialog) return;

  const isLandscape = orientation === 'landscape';
  dialog.className = isLandscape
    ? 'relative w-full max-w-3xl rounded-3xl bg-cobalt-900 border-2 border-limevolt-400 overflow-hidden shadow-2xl transition-all modal-pop'
    : 'relative w-full max-w-sm rounded-3xl bg-cobalt-900 border-2 border-limevolt-400 overflow-hidden shadow-2xl transition-all modal-pop';

  container.className = isLandscape
    ? 'w-full aspect-video bg-black'
    : 'w-full aspect-[9/16] bg-black';

  titleEl.textContent = title;
  if (!fileId || fileId.startsWith('GANTI_ID')) {
    container.innerHTML = `<div class="w-full h-full flex items-center justify-center text-xs text-blue-100 p-6 text-center">Isi link file Google Drive di PORTFOLIO_COLUMNS (script.js) terlebih dahulu.</div>`;
  } else {
    container.innerHTML = `
      <iframe 
        src="https://drive.google.com/file/d/${fileId}/preview" 
        class="w-full h-full border-0"
        allow="autoplay; fullscreen"
        allowfullscreen>
      </iframe>
    `;
  }

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeVideoModal() {
  const modal = document.getElementById('video-modal');
  const container = document.getElementById('modal-video-container');
  if (modal) modal.classList.add('hidden');
  if (container) container.innerHTML = '';
  document.body.style.overflow = '';
}

// =========================================================================
// PER-SLIDE SCROLL DECK FOR SERVICES SECTION
// =========================================================================
let servicesScrollTrigger = null;
let currentServiceSlideIndex = 0;

function updateServiceSlideIndicator(index) {
  currentServiceSlideIndex = index;
  const counterEl = document.getElementById('service-slide-current');
  if (counterEl) {
    counterEl.textContent = String(index + 1).padStart(2, '0');
  }
  document.querySelectorAll('.service-dot').forEach((dot, idx) => {
    if (idx === index) {
      dot.classList.add('active');
    } else {
      dot.classList.remove('active');
    }
  });
}

function jumpToServiceSlide(index) {
  if (!servicesScrollTrigger || !window.gsap) return;
  const totalSlides = document.querySelectorAll('.service-slide-card').length;
  const clamped = Math.max(0, Math.min(totalSlides - 1, index));
  const progress = totalSlides > 1 ? clamped / (totalSlides - 1) : 0;
  const targetScroll = servicesScrollTrigger.start + (servicesScrollTrigger.end - servicesScrollTrigger.start) * progress;

  gsap.to(window, {
    scrollTo: { y: targetScroll, autoKill: false },
    duration: 0.55,
    ease: 'power2.out'
  });
}

function stepServiceSlide(delta) {
  jumpToServiceSlide(currentServiceSlideIndex + delta);
}

function initServicesPerSlide() {
  if (!window.gsap || !window.ScrollTrigger) return;
  const pinWrapper = document.getElementById('services-pin-wrapper');
  const slides = gsap.utils.toArray('.service-slide-card');
  if (!pinWrapper || slides.length === 0) return;

  // Initial state: Slide 1 visible, Slides 2-5 positioned off-screen bottom
  slides.forEach((slide, i) => {
    gsap.set(slide, {
      yPercent: i === 0 ? 0 : 108,
      scale: 1,
      opacity: i === 0 ? 1 : 0,
      zIndex: i + 1
    });
  });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: pinWrapper,
      start: 'top 92px',
      end: () => '+=' + (slides.length * 420),
      pin: true,
      scrub: 0.65,
      anticipatePin: 1,
      onUpdate: self => {
        const idx = Math.min(
          slides.length - 1,
          Math.max(0, Math.round(self.progress * (slides.length - 1)))
        );
        updateServiceSlideIndicator(idx);
      }
    }
  });

  servicesScrollTrigger = tl.scrollTrigger;

  // Transition 1 card at a time on scroll
  slides.forEach((slide, i) => {
    if (i === 0) return;
    const prevSlide = slides[i - 1];
    tl.to(prevSlide, {
      scale: 0.93,
      yPercent: -6,
      opacity: 0.28,
      duration: 1,
      ease: 'power2.inOut'
    })
    .to(slide, {
      yPercent: 0,
      opacity: 1,
      duration: 1,
      ease: 'power2.out'
    }, '<');
  });
}

// =========================================================================
// BILINGUAL DICTIONARY (ID / EN)
// =========================================================================
const translations = {
  id: {
    "nav-portfolio": "PORTFOLIO",
    "nav-services": "LAYANAN",
    "nav-process": "PROSES",
    "nav-about": "TENTANG",
    "btn-order-now": "PESAN SEKARANG",
    "badge-line-1": "STUDIO KREATIF",
    "badge-line-2": "4K • 60FPS",
    "hero-headline": "EDITING HEULA<br>BIAR <span class='text-limevolt-400'>VIRAL.</span>",
    "hero-desc": "Selamat datang di <strong class='text-limevolt-400 font-bold'>RNDR® Studios</strong> — divisi video post-production &amp; motion graphics dari <a href='https://render-studio.my.id/' target='_blank' rel='noopener noreferrer' class='underline decoration-limevolt-400 hover:text-limevolt-400 font-bold transition-colors'>RNDR Studio Agency</a> oleh Founder Ari Maulana.",
    "btn-see-work": "LIHAT KARYA",
    "btn-agency-site": "WEBSITE UTAMA AGENCY",
    "pill-status-1": "Bagian dari <strong class='text-limevolt-400 group-hover:underline'>render-studio.my.id</strong> • Founded by Ari Maulana",
    "pill-status-2": "Gresik, Jawa Timur • 200+ Video Selesai",
    "portfolio-tag": "SELECTED WORKS",
    "portfolio-title": "PORTOFOLIO <span class='text-limevolt-400'>7 KATEGORI</span>",
    "portfolio-desc": "Dikurasi dalam 7 kategori produksi utama. Seluruh kartu tampil seragam dalam rasio vertikal 9:16—video landscape otomatis diputar 90° agar tampil penuh di layar.",
    "btn-open-gdrive": "Buka Google Drive",
    "services-tag": "CAPABILITIES",
    "services-title": "LAYANAN <span class='text-limevolt-400'>PRODUKSI</span>",
    "services-desc": "Scroll ke bawah untuk melihat setiap layanan produksi satu per satu.",
    "services-scroll-hint": "Terus scroll untuk berpindah slide (1–5)",
    "service-1-title": "Short-Form Content (Reels & TikTok)",
    "service-1-desc": "Pacing cepat, hook visual pada 3 detik pertama, dynamic typography caption, serta sound effects berlapis untuk memaksimalkan watch-time.",
    "service-2-title": "Visual Advertising & Product Ads",
    "service-2-desc": "Video promosi produk, UMKM, dan brand campaign dengan struktur narasi problem-solution yang tajam dan call-to-action yang jelas.",
    "service-4-title": "2D Motion Graphics",
    "service-4-desc": "Kinetic typography, animasi infografis edukasi, lower-thirds, dan intro logo bumper menggunakan Adobe After Effects.",
    "service-3-title": "Event & Sports Highlights",
    "service-3-desc": "Aftermovie acara, dokumentasi komunitas, dan highlight olahraga dengan beat-sync editing, speed-ramp, dan color grading sinematik.",
    "service-5-title": "YouTube & Long-Form",
    "service-5-desc": "Penyusunan alur cerita video panjang, kurasi B-roll pendukung, pembersihan audio vokal, dan background scoring proporsional.",
    "process-tag": "WORKFLOW",
    "process-title": "ALUR KERJA <span class='text-limevolt-400'>CEPAT & JELAS</span>",
    "step-1-title": "Kirim Footage & Referensi",
    "step-1-desc": "Bagikan link Google Drive berisi raw footage beserta referensi gaya editing, durasi target, dan poin pesan utama.",
    "step-2-title": "Editing, Motion & Sound Mix",
    "step-2-desc": "Proses assembly cut, penambahan subtitle & motion graphics 2D, color correction, hingga audio mastering agar jernih di semua perangkat.",
    "step-3-title": "Review & Pengiriman File",
    "step-3-desc": "Preview hasil draft pertama, penyempurnaan revisi detail, dan pengiriman file final resolusi Full HD / 4K siap tayang.",
    "about-tag": "STUDIO & FOUNDER",
    "about-desc": "Didirikan oleh <strong class='text-white'>Ari Maulana</strong> di Gresik, Jawa Timur, halaman ini merupakan showcase khusus divisi video editing &amp; motion graphics yang terintegrasi langsung dengan <a href='https://render-studio.my.id/' target='_blank' rel='noopener noreferrer' class='text-limevolt-400 font-bold underline hover:text-white'>RNDR Studio Agency (render-studio.my.id)</a> — agensi digital kreatif yang menyediakan layanan pengembangan website, aplikasi, desain grafis, dan manajemen media sosial.",
    "about-stack-label": "PRODUCTION TOOLKIT",
    "btn-visit-agency": "KUNJUNGI WEBSITE UTAMA RNDR AGENCY",
    "about-stat-1": "Pengalaman Visual",
    "about-stat-2": "Project Selesai",
    "about-stat-3": "Official Agency",
    "cta-title": "GAS BIKIN VIDEO YANG BIKIN AUDIENS STOP SCROLLING!",
    "cta-desc": "Diskusikan konsep video, referensi gaya editing, atau layanan digital lainnya di RNDR Studio Agency langsung bersama Founder Ari Maulana.",
    "btn-chat-wa": "CHAT VIA WHATSAPP",
    "footer-desc": "Bagian dari <a href='https://render-studio.my.id/' target='_blank' rel='noopener noreferrer' class='text-limevolt-400 font-bold hover:underline'>RNDR Studio Agency</a> — Gresik, Indonesia."
  },
  en: {
    "nav-portfolio": "PORTFOLIO",
    "nav-services": "SERVICES",
    "nav-process": "PROCESS",
    "nav-about": "ABOUT",
    "btn-order-now": "START A PROJECT",
    "badge-line-1": "CREATIVE STUDIO",
    "badge-line-2": "4K • 60FPS",
    "hero-headline": "HIGH-IMPACT<br>VISUAL <span class='text-limevolt-400'>STUDIO.</span>",
    "hero-desc": "Welcome to <strong class='text-limevolt-400 font-bold'>RNDR® Studios</strong> — the video post-production &amp; motion graphics division of <a href='https://render-studio.my.id/' target='_blank' rel='noopener noreferrer' class='underline decoration-limevolt-400 hover:text-limevolt-400 font-bold transition-colors'>RNDR Studio Agency</a> founded by Ari Maulana.",
    "btn-see-work": "EXPLORE WORK",
    "btn-agency-site": "MAIN AGENCY WEBSITE",
    "pill-status-1": "Part of <strong class='text-limevolt-400 group-hover:underline'>render-studio.my.id</strong> • Founded by Ari Maulana",
    "pill-status-2": "Gresik, East Java • 200+ Videos Delivered",
    "portfolio-tag": "SELECTED WORKS",
    "portfolio-title": "VIDEO <span class='text-limevolt-400'>PORTFOLIO</span>",
    "portfolio-desc": "Curated across 7 core production categories. All cards are uniformly framed in 9:16 portrait—landscape clips auto-rotate 90° to fill the screen.",
    "btn-open-gdrive": "Open Google Drive",
    "services-tag": "CAPABILITIES",
    "services-title": "PRODUCTION <span class='text-limevolt-400'>SERVICES</span>",
    "services-desc": "Scroll down to explore each production service slide by slide.",
    "services-scroll-hint": "Keep scrolling to switch slides (1–5)",
    "service-1-title": "Short-Form Content (Reels & TikTok)",
    "service-1-desc": "Fast-paced cutting, 3-second visual hooks, dynamic typography captions, and layered sound effects to maximize watch-time.",
    "service-2-title": "Visual Advertising & Product Ads",
    "service-2-desc": "Product promos, SME campaigns, and brand commercials structured with clear problem-solution storytelling and strong CTAs.",
    "service-4-title": "2D Motion Graphics",
    "service-4-desc": "Kinetic typography, educational infographics, animated lower-thirds, and logo intro bumpers crafted in Adobe After Effects.",
    "service-3-title": "Event & Sports Highlights",
    "service-3-desc": "Event aftermovies, community recaps, and sports highlights featuring beat-synced cuts, speed-ramps, and cinematic color grading.",
    "service-5-title": "YouTube & Long-Form",
    "service-5-desc": "Long-form narrative structuring, contextual B-roll overlays, clean vocal mastering, and balanced background scoring.",
    "process-tag": "WORKFLOW",
    "process-title": "FAST & CLEAR <span class='text-limevolt-400'>WORKFLOW</span>",
    "step-1-title": "Send Footage & Brief",
    "step-1-desc": "Share a Google Drive link with your raw footage, style references, target runtime, and core message points.",
    "step-2-title": "Editing, Motion & Sound Mix",
    "step-2-desc": "Assembly cutting, custom subtitles & 2D motion graphics, color correction, and audio mastering across devices.",
    "step-3-title": "Review & Master Delivery",
    "step-3-desc": "First-draft screening, fine-tuned revisions, and final Full HD / 4K master delivery ready to publish.",
    "about-tag": "STUDIO & FOUNDER",
    "about-desc": "Founded by <strong class='text-white'>Ari Maulana</strong> in Gresik, East Java, this showcase highlights the dedicated video editing &amp; motion graphics division of <a href='https://render-studio.my.id/' target='_blank' rel='noopener noreferrer' class='text-limevolt-400 font-bold underline hover:text-white'>RNDR Studio Agency (render-studio.my.id)</a> — a digital creative agency delivering web &amp; app development, graphic design, and social media handling.",
    "about-stack-label": "PRODUCTION TOOLKIT",
    "btn-visit-agency": "VISIT RNDR AGENCY MAIN WEBSITE",
    "about-stat-1": "Visual Experience",
    "about-stat-2": "Completed Projects",
    "about-stat-3": "Official Agency",
    "cta-title": "READY TO MAKE YOUR AUDIENCE STOP SCROLLING?",
    "cta-desc": "Discuss your video concept, editing references, or full digital agency services directly with Founder Ari Maulana.",
    "btn-chat-wa": "CHAT VIA WHATSAPP",
    "footer-desc": "Part of <a href='https://render-studio.my.id/' target='_blank' rel='noopener noreferrer' class='text-limevolt-400 font-bold hover:underline'>RNDR Studio Agency</a> — Gresik, Indonesia."
  }
};

let currentLang = localStorage.getItem('site_lang') || 'id';

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('site_lang', lang);
  document.documentElement.lang = lang;

  const langInd = document.getElementById('lang-indicator');
  if (langInd) langInd.textContent = lang.toUpperCase();

  document.querySelectorAll('[data-key]').forEach(el => {
    const key = el.getAttribute('data-key');
    if (translations[lang] && translations[lang][key]) {
      el.innerHTML = translations[lang][key];
    }
  });
}

function toggleLanguage() {
  setLanguage(currentLang === 'id' ? 'en' : 'id');
}

// =========================================================================
// GSAP SCROLL, MAGNETIC BUTTONS, 3D TILT & COUNTER ANIMATIONS
// =========================================================================
function initAnimations() {
  if (!window.gsap) return;
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

  // Hero Entrance Timeline
  const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  heroTl
    .fromTo('.hero-headline', { y: 36, opacity: 0, skewY: 2 }, { y: 0, opacity: 1, skewY: 0, duration: 0.75 })
    .fromTo('.hero-badge', { scale: 0.5, opacity: 0, rotation: 24 }, { scale: 1, opacity: 1, rotation: 6, duration: 0.7, ease: 'back.out(1.9)' }, '-=0.45')
    .fromTo('.hero-sub', { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.1 }, '-=0.4');

  // Parallax Watermark SVG on Scroll
  gsap.to('.watermark-svg', {
    y: -70,
    rotation: 8,
    ease: 'none',
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1
    }
  });

  // Per-Slide Services Section
  initServicesPerSlide();

  // Section Header Blocks Reveal
  gsap.utils.toArray('.reveal-block').forEach(block => {
    gsap.fromTo(block,
      { y: 28, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.65,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: block,
          start: 'top 88%',
          once: true
        }
      }
    );
  });

  // Process Cards Stagger Reveal
  gsap.utils.toArray('.reveal-card').forEach((card, i) => {
    gsap.fromTo(card,
      { y: 26, opacity: 0, scale: 0.97 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.55,
        delay: (i % 3) * 0.08,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: card,
          start: 'top 90%',
          once: true
        }
      }
    );
  });

  // Animated Stat Counters (8+ & 200+)
  document.querySelectorAll('.stat-counter').forEach(counter => {
    const target = parseInt(counter.getAttribute('data-target'), 10);
    const obj = { val: 0 };
    gsap.to(obj, {
      val: target,
      duration: 1.6,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: counter,
        start: 'top 92%',
        once: true
      },
      onUpdate: () => {
        counter.textContent = Math.floor(obj.val);
      }
    });
  });
}

// Interactive Magnetic Button Pull Effect
function initMagneticButtons() {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  document.querySelectorAll('.magnetic-btn').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const rect = btn.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.25;
      const y = (e.clientY - rect.top - rect.height / 2) * 0.25;
      btn.style.transform = `translate(${x}px, ${y}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

// Interactive 3D Card Tilt Effect
function initTiltCards() {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

// Ambient Cursor Spotlight Follower
function initCursorSpotlight() {
  const spotlight = document.getElementById('cursor-spotlight');
  if (!spotlight || window.matchMedia('(pointer: coarse)').matches) return;

  window.addEventListener('mousemove', e => {
    spotlight.style.left = `${e.clientX}px`;
    spotlight.style.top = `${e.clientY}px`;
  });
}

// =========================================================================
// INITIALIZATION & CONTROLS
// =========================================================================
document.addEventListener('DOMContentLoaded', () => {
  renderFilterBar();
  renderSixColumnPortfolio();
  setLanguage(currentLang);
  initAnimations();
  initMagneticButtons();
  initTiltCards();
  initCursorSpotlight();

  if (window.lucide) {
    try { lucide.createIcons(); } catch (e) {}
  }
});

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Scroll Progress & Nav State
window.addEventListener('scroll', () => {
  const nav = document.getElementById('top-nav');
  const progress = document.getElementById('scroll-progress');

  if (nav) {
    if (window.scrollY > 20) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }

  if (progress) {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    progress.style.width = pct + '%';
  }
});

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Hero Video Controls
const heroVid = document.getElementById('hero-vertical-video');
const heroPlayIcon = document.getElementById('hero-play-icon');
const heroMuteIcon = document.getElementById('hero-mute-icon');
const heroProgressBar = document.getElementById('hero-progress-bar');

if (heroVid) {
  heroVid.addEventListener('timeupdate', () => {
    if (!heroVid.duration || !heroProgressBar) return;
    const pct = (heroVid.currentTime / heroVid.duration) * 100;
    heroProgressBar.style.width = pct + '%';
  });
}

function toggleHeroPlay() {
  if (!heroVid) return;
  if (heroVid.paused) {
    heroVid.play();
    if (heroPlayIcon) heroPlayIcon.setAttribute('data-lucide', 'pause');
  } else {
    heroVid.pause();
    if (heroPlayIcon) heroPlayIcon.setAttribute('data-lucide', 'play');
  }
  if (window.lucide) try { lucide.createIcons(); } catch (e) {}
}

function toggleHeroMute() {
  if (!heroVid) return;
  heroVid.muted = !heroVid.muted;
  if (heroMuteIcon) heroMuteIcon.setAttribute('data-lucide', heroVid.muted ? 'volume-x' : 'volume-2');
  if (window.lucide) try { lucide.createIcons(); } catch (e) {}
}

function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  const icon = document.getElementById('menu-icon');
  if (!menu) return;
  const isHidden = menu.classList.contains('hidden');
  if (isHidden) {
    menu.classList.remove('hidden');
    if (icon) icon.setAttribute('data-lucide', 'x');
  } else {
    menu.classList.add('hidden');
    if (icon) icon.setAttribute('data-lucide', 'menu');
  }
  if (window.lucide) try { lucide.createIcons(); } catch (e) {}
}
