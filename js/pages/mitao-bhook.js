// Page Module: Mitao Bhook (#view-mitao-bhook)
(function (app) {
  const CONTRIBUTING_BUCKET = {
    id: 'mitao-bhook-sharing-bucket',
    name: 'Mitao Bhook Family Bucket',
    price: 2590,
    fallbackType: 'bucket'
  };

  const IMPACT_METRICS = [
    { value: 'Rs. 50', label: 'Per Crispy Bucket', desc: 'Donated directly from every Crispy Bucket order across Pakistan.' },
    { value: '200+', label: 'Partner Classrooms', desc: 'Supporting primary education, textbooks, and school meals nationwide.' },
    { value: '100%', label: 'Inclusive Silent Kitchens', desc: 'Creating meaningful career pathways for differently abled team members.' }
  ];

  function buildStudentPortraitFallbackSvg() {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 450">
      <defs>
        <linearGradient id="sp-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FAF2E4"/>
          <stop offset="100%" stop-color="#F2DFC2"/>
        </linearGradient>
      </defs>
      <rect width="420" height="450" fill="url(#sp-bg)"/>
      <circle cx="210" cy="196" r="142" fill="#FFFFFF" fill-opacity="0.55"/>
      <!-- Warm Yellow Shirt & Collar -->
      <path d="M92,450 C96,342 146,294 210,294 C274,294 324,342 328,450 Z" fill="#FACC15"/>
      <path d="M166,298 L210,338 L254,298 L236,282 L210,308 L184,282 Z" fill="#EAB308"/>
      <!-- Neck & Smiling Face -->
      <rect x="188" y="252" width="44" height="48" rx="18" fill="#D99B72"/>
      <ellipse cx="210" cy="194" rx="68" ry="80" fill="#E6AD84"/>
      <path d="M142,184 C142,126 172,96 214,96 C256,96 282,126 280,180 C268,148 242,136 210,136 C178,136 154,150 142,184 Z" fill="#27272A"/>
      <!-- Eyes & Bright Smile -->
      <circle cx="184" cy="190" r="6" fill="#18181B"/>
      <circle cx="236" cy="190" r="6" fill="#18181B"/>
      <path d="M174,174 Q184,168 194,174" fill="none" stroke="#18181B" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M226,174 Q236,168 246,174" fill="none" stroke="#18181B" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M184,224 Q210,248 236,224 Z" fill="#FFFFFF"/>
      <path d="M184,224 Q210,248 236,224" fill="none" stroke="#9A3412" stroke-width="2.5" stroke-linecap="round"/>
      <text x="210" y="422" text-anchor="middle" fill="#3B3B3B" font-family="sans-serif" font-size="14" font-weight="800">MITAO BHOOK • EMPOWERING FUTURE</text>
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  function render() {
    const root = document.getElementById('mitao-bhook-root');
    if (!root) return;

    const bucketLogoFallback = app.getBucketLogoFallbackSvg();
    const studentFallback = buildStudentPortraitFallbackSvg();

    root.innerHTML = `
      <!-- Warm Cream Mitao Bhook Hero Canvas -->
      <div class="mitao-page-hero relative overflow-hidden rounded-3xl border border-[#EADBC2] shadow-sm">
        <!-- Bottom-Right Warm Curve & Subtle Education Line-Art Doodles -->
        <svg
          viewBox="0 0 1200 560"
          preserveAspectRatio="none"
          class="pointer-events-none absolute inset-0 w-full h-full z-0"
          aria-hidden="true"
        >
          <path
            d="M520,560 C645,480 735,345 860,265 C965,198 1090,210 1200,130 L1200,560 Z"
            fill="#F2DFC2"
            opacity="0.72"
          />

          <g fill="none" stroke="#BFA582" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" opacity="0.46">
            <!-- Paper Plane & Flight Trail (Top Center) -->
            <path d="M445,76 Q515,38 585,68" stroke-dasharray="5 5" />
            <polygon points="592,68 626,52 606,84 600,72" />
            <line x1="600" y1="72" x2="626" y2="52" />

            <!-- Graduation Cap (Upper Center-Right) -->
            <polygon points="695,58 730,42 765,58 730,74" />
            <path d="M708,65 V81 C708,88 752,88 752,81 V65" />
            <line x1="762" y1="60" x2="762" y2="82" />

            <!-- Open Book (Mid Center) -->
            <path d="M565,244 C582,235 600,237 610,247 C620,237 638,235 655,244 V280 C638,272 620,274 610,283 C600,274 582,272 565,280 Z" />
            <line x1="610" y1="247" x2="610" y2="283" />

            <!-- Lightbulb (Left-Center Subtle) -->
            <path d="M500,152 C489,152 480,161 480,172 C480,179 485,184 489,189 V197 H511 V189 C515,184 520,179 520,172 C520,161 511,152 500,152 Z" />
            <line x1="493" y1="203" x2="507" y2="203" />
            <line x1="500" y1="138" x2="500" y2="144" />
            <line x1="472" y1="154" x2="477" y2="159" />
            <line x1="528" y1="154" x2="523" y2="159" />

            <!-- Atom (Center-Bottom) -->
            <circle cx="628" cy="402" r="4" fill="#BFA582" />
            <ellipse cx="628" cy="402" rx="24" ry="9" transform="rotate(30 628 402)" />
            <ellipse cx="628" cy="402" rx="24" ry="9" transform="rotate(-30 628 402)" />
            <ellipse cx="628" cy="402" rx="24" ry="9" transform="rotate(90 628 402)" />

            <!-- Pencil (Upper Right) -->
            <path d="M1116,74 L1144,46 L1152,54 L1124,82 L1112,86 Z" />

            <!-- Stacked Books (Lower Left Margin) -->
            <rect x="488" y="458" width="54" height="14" rx="3" />
            <rect x="494" y="472" width="52" height="14" rx="3" />
            <rect x="484" y="486" width="58" height="15" rx="3" />

            <!-- Sparkle Stars -->
            <path d="M442,330 L446,340 L456,344 L446,348 L442,358 L438,348 L428,344 L438,340 Z" />
            <path d="M776,174 L779,181 L786,184 L779,187 L776,194 L773,187 L766,184 L773,181 Z" />
            <path d="M1138,162 L1141,169 L1148,172 L1141,175 L1138,182 L1135,175 L1128,172 L1135,169 Z" />
          </g>
        </svg>

        <div class="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center px-6 py-8 sm:p-10 lg:px-12 lg:py-12">
          <!-- Left-Side Branding, Title, Rs. 50 Block & CTA -->
          <div class="lg:col-span-7 text-center lg:text-left">
            <!-- Top-Left KFC Bucket + Red KFC Brand Mark -->
            <div class="inline-flex items-center justify-center lg:justify-start gap-2.5 mb-4">
              <div class="w-10 h-10 rounded-xl bg-white border border-[#EADAC0] p-1 flex items-center justify-center shadow-2xs shrink-0 overflow-hidden">
                <img
                  src="./download.png"
                  alt="KFC Bucket Emblem"
                  onerror="this.onerror=null;this.src='${bucketLogoFallback}';"
                  class="w-full h-full object-contain"
                />
              </div>
              <span class="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#E4002B] leading-none">
                KFC
              </span>
            </div>

            <!-- Main Display Title -->
            <h2 class="font-display text-4xl sm:text-5xl lg:text-[54px] font-bold uppercase tracking-tight leading-[0.94]">
              <span class="text-[#3B3B3B]">MITAO</span>
              <span class="text-[#E4002B]">BHOOK</span>
            </h2>

            <p class="mt-2.5 text-sm sm:text-base font-bold text-[#3B3B3B]">
              Striving for change — one bucket at a time.
            </p>

            <!-- Rs. 50 Bucket Contribution Block -->
            <div class="mt-6 flex flex-col sm:flex-row items-center gap-3.5 bg-white/80 backdrop-blur-xs border border-[#EADAC0] rounded-2xl px-4 py-3.5 max-w-lg mx-auto lg:mx-0 shadow-2xs">
              <div class="w-11 h-11 rounded-xl bg-[#FFF5F6] border border-[#E4002B]/20 p-1.5 flex items-center justify-center shrink-0">
                <svg viewBox="0 0 40 44" class="w-full h-full" aria-hidden="true">
                  <polygon points="5,10 35,10 30,40 10,40" fill="#E4002B" />
                  <rect x="14" y="10" width="4.5" height="30" fill="#FFFFFF" />
                  <rect x="21.5" y="10" width="4.5" height="30" fill="#FFFFFF" />
                  <ellipse cx="20" cy="9.5" rx="15" ry="4" fill="#F59E0B" />
                </svg>
              </div>
              <div class="text-center sm:text-left">
                <p class="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight leading-none text-[#3B3B3B]">
                  RS. <span class="text-[#E4002B]">50</span>
                </p>
                <p class="text-xs sm:text-sm font-semibold text-[#4A443C] mt-1 leading-snug">
                  from every Crispy Bucket purchase is donated to the Foundation
                </p>
              </div>
            </div>

            <!-- Primary ORDER NOW CTA -->
            <div class="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <button
                type="button"
                id="mitao-order-now-btn"
                class="mitao-order-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#E4002B] hover:bg-[#B80022] text-white font-display font-bold px-8 py-3.5 rounded-full text-base uppercase tracking-wider shadow-lg shadow-[#E4002B]/25 cursor-pointer"
              >
                <span>ORDER NOW</span>
                <i data-lucide="arrow-right" class="w-4 h-4"></i>
              </button>
              <button
                type="button"
                data-view-target="scholarship"
                class="w-full sm:w-auto bg-white/85 hover:bg-white border border-[#DFCEB1] text-[#3B3B3B] hover:text-[#E4002B] font-bold px-5 py-3.5 rounded-full text-xs uppercase tracking-wide transition-colors cursor-pointer"
              >
                Scholarship Program →
              </button>
            </div>

            <!-- Bottom Pillar Tagline -->
            <p class="mt-5 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#5C5245]">
              TO CONTRIBUTE • SUPPORT EDUCATION • EMPOWER FUTURE
            </p>
          </div>

          <!-- Right-Side Student Portrait (Yellow Shirt on Warm Cream) -->
          <div class="lg:col-span-5 flex justify-center lg:justify-end">
            <div class="mitao-portrait-frame relative w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[370px] aspect-[4/4.3] rounded-3xl overflow-hidden border-4 border-white/85 bg-[#FAF2E4] shadow-xl">
              <img
                id="mitao-portrait-img"
                src="./mitao-student-portrait.jpg"
                alt="Smiling Pakistani boy student wearing a yellow shirt supported by Mitao Bhook"
                class="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>

      <!-- Impact Metrics -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
        ${IMPACT_METRICS.map((m) => `
          <div class="mitao-impact-card bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-2xs">
            <span class="font-display text-3xl font-bold text-[#E4002B] block">${m.value}</span>
            <h3 class="font-display text-lg font-bold uppercase text-[#18181B] mt-1">${m.label}</h3>
            <p class="text-xs sm:text-sm text-neutral-600 mt-1.5 leading-relaxed">${m.desc}</p>
          </div>
        `).join('')}
      </div>

      <!-- How Your Contribution Works -->
      <div class="bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-2xs flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 flex-1 w-full">
          <div class="p-4 rounded-2xl bg-[#F8F7F5] border border-[#E5E7EB]">
            <span class="text-xs font-extrabold text-[#E4002B] uppercase">Step 01</span>
            <h4 class="font-display text-lg font-bold uppercase text-[#18181B] mt-1">Order a Crispy Bucket</h4>
            <p class="text-xs text-neutral-600 mt-1">Pick Delivery or Pickup across any KFC Pakistan city.</p>
          </div>
          <div class="p-4 rounded-2xl bg-[#F8F7F5] border border-[#E5E7EB]">
            <span class="text-xs font-extrabold text-[#E4002B] uppercase">Step 02</span>
            <h4 class="font-display text-lg font-bold uppercase text-[#18181B] mt-1">Rs. 50 Donated</h4>
            <p class="text-xs text-neutral-600 mt-1">Pledged directly to Mitao Bhook classrooms and meals.</p>
          </div>
          <div class="p-4 rounded-2xl bg-[#F8F7F5] border border-[#E5E7EB]">
            <span class="text-xs font-extrabold text-[#E4002B] uppercase">Step 03</span>
            <h4 class="font-display text-lg font-bold uppercase text-[#18181B] mt-1">Brighter Future</h4>
            <p class="text-xs text-neutral-600 mt-1">Supporting deserving students &amp; inclusive kitchens nationwide.</p>
          </div>
        </div>
        <button
          type="button"
          id="mitao-add-bucket-btn"
          class="w-full lg:w-auto bg-[#18181B] hover:bg-neutral-800 text-white font-bold px-5 py-3.5 rounded-xl text-xs uppercase tracking-wide shrink-0 cursor-pointer transition-colors"
        >
          + Add Family Bucket (Rs. 2,590)
        </button>
      </div>
    `;

    const portraitEl = document.getElementById('mitao-portrait-img');
    if (portraitEl) {
      const applyPortraitFallback = () => {
        portraitEl.onerror = null;
        portraitEl.src = studentFallback;
      };
      portraitEl.onerror = applyPortraitFallback;
      if (portraitEl.complete && portraitEl.naturalWidth === 0) applyPortraitFallback();
    }

    if (window.lucide) window.lucide.createIcons();
  }

  app.pages['mitao-bhook'] = {
    init() {
      app.registerItems([CONTRIBUTING_BUCKET]);
      render();
      document.getElementById('mitao-bhook-root')?.addEventListener('click', (e) => {
        if (e.target.closest('#mitao-order-now-btn')) {
          if (app.pages.menu?.openWithCategory) {
            app.pages.menu.openWithCategory('CHICKEN & BUCKETS');
          } else {
            app.navigateTo('menu');
          }
          app.showToast('Choose a Crispy Bucket — Rs. 50 goes to Mitao Bhook');
          return;
        }

        if (e.target.closest('#mitao-add-bucket-btn')) {
          app.addToCart(CONTRIBUTING_BUCKET);
          app.openCartDrawer();
        }
      });
    },
    onEnter() {
      render();
    }
  };
})(window.KFCApp);
