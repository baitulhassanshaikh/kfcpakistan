// Page Module: Merch Store (#view-merch-store)
(function (app) {
  const OFFICIAL_MERCH_URL = 'https://www.kfcmerchstore.com/';

  const COLLECTION_LINKS = [
    {
      icon: 'shirt',
      kicker: 'Apparel',
      title: 'Streetwear & Tees',
      description: 'Shop signature KFC graphic tees, oversized hoodies, and heritage stripes on the official store.'
    },
    {
      icon: 'coffee',
      kicker: 'Drinkware',
      title: 'Bucket Mugs & Tumblers',
      description: 'Collect ceramic bucket mugs, insulated travel cups, and themed tableware.'
    },
    {
      icon: 'sparkles',
      kicker: 'Limited Drops',
      title: 'Caps, Pins & Gifts',
      description: 'Browse limited seasonal accessories, tote bags, socks, and official KFC collectibles.'
    }
  ];

  function buildGatewayFallbackSvg() {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 420">
      <defs>
        <linearGradient id="mg-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#18181B"/>
          <stop offset="60%" stop-color="#6B0A1B"/>
          <stop offset="100%" stop-color="#E4002B"/>
        </linearGradient>
      </defs>
      <rect width="600" height="420" fill="url(#mg-bg)"/>
      <circle cx="300" cy="186" r="118" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.2)" stroke-width="2"/>
      <polygon points="242,134 358,134 342,238 258,238" fill="#FFFFFF"/>
      <rect x="276" y="134" width="16" height="104" fill="#E4002B"/>
      <rect x="308" y="134" width="16" height="104" fill="#E4002B"/>
      <text x="300" y="294" text-anchor="middle" fill="#FFFFFF" font-family="sans-serif" font-size="24" font-weight="800">KFC MERCH STORE</text>
      <text x="300" y="324" text-anchor="middle" fill="#FDE68A" font-family="sans-serif" font-size="14" font-weight="700">KFCMERCHSTORE.COM</text>
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  function render() {
    const root = document.getElementById('merch-store-root');
    if (!root) return;

    const fallbackSvg = buildGatewayFallbackSvg();

    root.innerHTML = `
      <!-- Official KFC Merch Store Gateway Banner -->
      <div class="merch-gateway-banner relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#121215] via-[#3A0812] to-[#B80022] text-white p-6 sm:p-8 lg:p-10 shadow-xl">
        <div class="pointer-events-none absolute -top-20 right-12 w-72 h-72 rounded-full bg-[#E4002B]/30 blur-3xl" aria-hidden="true"></div>

        <div class="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div class="lg:col-span-7 text-center lg:text-left space-y-4">
            <span class="inline-flex items-center gap-2 bg-white/12 border border-white/20 text-[#F59E0B] text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full">
              <i data-lucide="shopping-bag" class="w-3.5 h-3.5"></i>
              Official Online Merch Store
            </span>

            <h2 class="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight leading-[0.98]">
              KFC MERCH STORE
            </h2>

            <p class="text-xs sm:text-sm text-white/90 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Explore official KFC apparel, limited-edition hoodies, bucket collectibles, mugs, and accessories directly on the official store at
              <a href="${OFFICIAL_MERCH_URL}" target="_blank" rel="noopener noreferrer" class="underline decoration-[#F59E0B] underline-offset-2 font-bold text-white hover:text-[#F59E0B] transition-colors">www.kfcmerchstore.com</a>.
            </p>

            <div class="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <a
                href="${OFFICIAL_MERCH_URL}"
                target="_blank"
                rel="noopener noreferrer"
                class="merch-cta-btn w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#E4002B] hover:bg-[#B80022] text-white font-display font-bold px-7 py-3.5 rounded-xl text-base uppercase tracking-wide shadow-lg shadow-[#E4002B]/35"
              >
                <span>VISIT OFFICIAL MERCH STORE</span>
                <i data-lucide="external-link" class="w-4 h-4"></i>
              </a>
              <button
                type="button"
                data-back-to-menu
                class="w-full sm:w-auto bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold px-5 py-3.5 rounded-xl text-xs uppercase tracking-wide transition-colors cursor-pointer"
              >
                ← Back to Home
              </button>
            </div>
          </div>

          <div class="lg:col-span-5">
            <a
              href="${OFFICIAL_MERCH_URL}"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Official KFC Merch Store at kfcmerchstore.com"
              class="block aspect-[4/3] rounded-2xl overflow-hidden border-2 border-white/25 bg-[#18181B] shadow-2xl group"
            >
              <img
                id="merch-gateway-img"
                src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80"
                alt="Official KFC Merchandise Collection"
                class="merch-banner-visual w-full h-full object-cover"
              />
            </a>
          </div>
        </div>
      </div>

      <!-- Direct Collection Links to kfcmerchstore.com -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
        ${COLLECTION_LINKS.map((card) => `
          <a
            href="${OFFICIAL_MERCH_URL}"
            target="_blank"
            rel="noopener noreferrer"
            class="merch-link-card bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-2xs flex flex-col justify-between gap-4 group"
          >
            <div>
              <div class="w-11 h-11 rounded-xl bg-[#FFF1F3] border border-[#E4002B]/20 text-[#E4002B] flex items-center justify-center mb-4">
                <i data-lucide="${card.icon}" class="w-5 h-5"></i>
              </div>
              <span class="text-[10px] font-extrabold uppercase tracking-widest text-[#E4002B]">${card.kicker}</span>
              <h3 class="font-display text-xl font-bold uppercase tracking-tight text-[#18181B] mt-0.5">${card.title}</h3>
              <p class="text-xs sm:text-sm text-neutral-600 mt-1.5 leading-relaxed">${card.description}</p>
            </div>

            <span class="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-[#E4002B] group-hover:translate-x-0.5 transition-transform">
              Open kfcmerchstore.com
              <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
            </span>
          </a>
        `).join('')}
      </div>
    `;

    const imgEl = document.getElementById('merch-gateway-img');
    if (imgEl) {
      const applyFallback = () => {
        imgEl.onerror = null;
        imgEl.src = fallbackSvg;
      };
      imgEl.onerror = applyFallback;
      if (imgEl.complete && imgEl.naturalWidth === 0) applyFallback();
    }

    if (window.lucide) window.lucide.createIcons();
  }

  app.pages['merch-store'] = {
    init() {
      render();
    },
    onEnter() {
      render();
    }
  };
})(window.KFCApp);
