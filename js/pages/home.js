// Page Module: Home Storefront (#view-home)
(function (app) {
  const HERO_SLIDES = [
    {
      id: 'zinger-mega-bucket',
      kicker: 'Featured Combo • Save Rs. 400',
      headline: 'CRUNCHY DEALS DELIVERED HOT',
      subcopy: 'Zinger Mega Bucket — 2 Zinger Burgers, 4 Pcs Hot & Crispy Chicken, 2 Fries & 1.5L Drink.',
      price: 1450,
      oldPrice: 1850,
      image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=80',
      fallbackType: 'bucket',
      dealName: 'Zinger Mega Bucket'
    },
    {
      id: 'xtreme-duo-box',
      kicker: 'Double Crunch • Save Rs. 320',
      headline: 'XTREME DUO BOX FOR TWO',
      subcopy: '2 Signature Zinger Burgers, 2 Pcs Crispy Chicken, 2 Regular Fries & 2 Chilled Drinks.',
      price: 1550,
      oldPrice: 1870,
      image: 'https://images.unsplash.com/photo-1610614819513-58e34989848b?auto=format&fit=crop&w=800&q=80',
      fallbackType: 'box',
      dealName: 'Xtreme Duo Box'
    },
    {
      id: 'midnight-deal-2',
      kicker: 'Late Night Value • Till 3:00 AM',
      headline: 'MIDNIGHT CRAVINGS SORTED',
      subcopy: 'Midnight Deal 2 — 1 Zinger Burger, 2 Pcs Hot & Crispy Chicken & 1 Regular Drink.',
      price: 690,
      oldPrice: 850,
      image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=800&q=80',
      fallbackType: 'box',
      dealName: 'Midnight Deal 2'
    }
  ];

  const STORIES = [
    { id: 'story-hotshots', title: 'HOT SHOT SHAKERS', actionType: 'category', target: 'EVERYDAY VALUE', image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=600&q=80', fallbackType: 'wings' },
    { id: 'story-pickled', title: "GET PICKLE'D", actionType: 'category', target: "GET PICKLE'D", image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80', fallbackType: 'burger' },
    { id: 'story-loaded-fries', title: 'CHEESY CHICKEN LOADED FRIES', actionType: 'category', target: 'ALA-CARTE-&-COMBOS', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80', fallbackType: 'box' },
    { id: 'story-promo', title: 'MEGA BUCKET', actionType: 'category', target: 'PROMOTION', image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80', fallbackType: 'bucket' },
    { id: 'story-value', title: 'RS 310 KRUNCH', actionType: 'category', target: 'EVERYDAY VALUE', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80', fallbackType: 'burger' },
    { id: 'story-midnight', title: 'MIDNIGHT DEALS', actionType: 'category', target: 'MIDNIGHT', image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=600&q=80', fallbackType: 'box' },
    { id: 'story-mitao', title: 'MITAO BHOOK', actionType: 'view', target: 'mitao-bhook', image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=600&q=80', fallbackType: 'box' }
  ];

  const EXPLORE_CATEGORIES = [
    { id: "GET PICKLE'D", label: "GET PICKLE'D", image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=300&q=80', fallbackType: 'burger' },
    { id: 'PROMOTION', label: 'PROMOTION', image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=300&q=80', fallbackType: 'bucket' },
    { id: 'EVERYDAY VALUE', label: 'EVERYDAY VALUE', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=300&q=80', fallbackType: 'burger' },
    { id: 'ALA-CARTE-&-COMBOS', label: 'ALA-CARTE-&-COMBOS', image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=300&q=80', fallbackType: 'burger' },
    { id: 'SIGNATURE-BOXES', label: 'SIGNATURE-BOXES', image: 'https://images.unsplash.com/photo-1610614819513-58e34989848b?auto=format&fit=crop&w=300&q=80', fallbackType: 'box' },
    { id: 'MIDNIGHT', label: 'MIDNIGHT', image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=300&q=80', fallbackType: 'box' }
  ];

  const BEST_SELLERS = [
    { id: 'krunch-burger', name: 'Krunch Burger', price: 310, badge: 'Everyday Value', category: 'EVERYDAY VALUE', description: 'Crunchy chicken fillet, spicy mayo, and fresh lettuce in a soft bun.', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80', fallbackType: 'burger' },
    { id: 'midnight-deal-2', name: 'Midnight Deal 2', price: 690, badge: 'Late Night', category: 'MIDNIGHT', description: '1 Zinger Burger, 2 Pcs Hot & Crispy Chicken, and 1 Regular Drink.', image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=600&q=80', fallbackType: 'box' },
    { id: 'crispy-duo-box', name: 'Crispy Box', price: 790, badge: 'Best Seller', category: 'SIGNATURE-BOXES', description: '2 Pcs Hot & Crispy Chicken, Regular Fries, Coleslaw, Roll & Drink.', image: 'https://images.unsplash.com/photo-1610614819513-58e34989848b?auto=format&fit=crop&w=600&q=80', fallbackType: 'box' },
    { id: 'mighty-zinger', name: 'Mighty Zinger', price: 770, badge: 'Signature', category: 'ALA-CARTE-&-COMBOS', description: 'Double Zinger fillet layered with double cheese, spicy mayo, and lettuce.', image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=600&q=80', fallbackType: 'burger' }
  ];

  const MENU_ITEMS = [
    { id: 'pickled-zinger', name: "Pickle'd Zinger Burger", price: 670, badge: 'Limited Edition', category: "GET PICKLE'D", description: 'Signature Zinger fillet topped with tangy dill pickles, garlic sauce & cheese.', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80', fallbackType: 'burger' },
    { id: 'zinger-mega-bucket', name: 'Zinger Mega Bucket', price: 1450, badge: 'Save Rs. 400', category: 'PROMOTION', description: '2 Zinger Burgers, 4 Pcs Hot & Crispy Chicken, 2 Regular Fries & 1.5L Drink.', image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=700&q=80', fallbackType: 'bucket' },
    { id: 'zinger-burger', name: 'Zinger Burger', price: 590, badge: 'Best Seller', category: 'ALA-CARTE-&-COMBOS', description: 'Whole-muscle crispy Zinger fillet with iceberg lettuce and signature dressing.', image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=600&q=80', fallbackType: 'burger' },
    { id: 'twister-roll', name: 'Twister Roll', price: 440, badge: 'Crispy Wrap', category: 'EVERYDAY VALUE', description: 'Two tender crispy strips, diced tomatoes, lettuce & pepper mayo in a tortilla.', image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=600&q=80', fallbackType: 'wrap' },
    { id: 'hot-wings-10', name: 'Hot Wings (10 Pcs)', price: 650, badge: 'Spicy Snack', category: 'EVERYDAY VALUE', description: '10 golden, fiery marinated chicken wings fried to an irresistible crunch.', image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=600&q=80', fallbackType: 'wings' },
    { id: 'zinger-stacker', name: 'Zinger Stacker', price: 640, badge: 'Double Crunch', category: 'ALA-CARTE-&-COMBOS', description: 'Double crispy Zinger fillets with jalapeño relish, cheese slice & spicy sauce.', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80', fallbackType: 'burger' },
    { id: 'xtreme-duo-box', name: 'Xtreme Duo Box', price: 1550, badge: 'Save Rs. 320', category: 'SIGNATURE-BOXES', description: '2 Signature Zinger Burgers, 2 Pcs Chicken, 2 Regular Fries & 2 Drinks.', image: 'https://images.unsplash.com/photo-1610614819513-58e34989848b?auto=format&fit=crop&w=700&q=80', fallbackType: 'box' },
    { id: 'family-festival-3', name: 'Family Festival 3', price: 2590, badge: 'Family Feast', category: 'PROMOTION', description: '4 Zinger Burgers, 4 Pcs Hot & Crispy Chicken, 2 Dinner Rolls & 1.5L Drink.', image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80', fallbackType: 'bucket' }
  ];

  const REORDER_SLIDES = [
    {
      id: 'go-to-zinger-combo',
      name: 'Zinger Burger + Regular Fries + Pepsi',
      price: 780,
      image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=400&q=80',
      fallbackType: 'burger'
    },
    {
      id: 'zinger-mega-bucket',
      name: 'Zinger Mega Bucket',
      price: 1450,
      image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=400&q=80',
      fallbackType: 'bucket'
    },
    {
      id: 'crispy-duo-box',
      name: 'Crispy Box + Regular Drink',
      price: 790,
      image: 'https://images.unsplash.com/photo-1610614819513-58e34989848b?auto=format&fit=crop&w=400&q=80',
      fallbackType: 'box'
    },
    {
      id: 'xtreme-duo-box',
      name: 'Xtreme Duo Box',
      price: 1550,
      image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=400&q=80',
      fallbackType: 'box'
    }
  ];

  const homeState = {
    heroSlideIndex: 0,
    reorderSlideIndex: 0,
    reorderTrackIndex: 0,
    activeStoryId: null,
    activeCategory: 'ALL',
    searchQuery: '',
    favorites: new Set(['zinger-mega-bucket'])
  };

  let heroAutoTimer = null;
  let reorderAutoTimer = null;
  let isReorderPaused = false;
  let storiesRafId = null;
  let storiesOffsetX = 0;
  let storiesHalfWidth = 0;
  let storiesLastTs = 0;
  let storiesHoverPaused = false;
  let storiesFocusPaused = false;
  let storiesTouchPaused = false;
  let storiesDragging = false;
  let storiesSuppressClick = false;
  let storiesResumeTimer = null;

  function renderHeroSlider() {
    const track = document.getElementById('home-hero-track');
    const dotsEl = document.getElementById('home-hero-dots');
    if (!track || !dotsEl) return;

    const slide = HERO_SLIDES[homeState.heroSlideIndex];
    const fallback = app.getFoodFallbackSvg(slide.fallbackType, slide.dealName);

    track.innerHTML = `
      <div class="hero-slide-fade grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <div class="lg:col-span-6 space-y-4 text-center lg:text-left">
          <span class="inline-flex items-center gap-1.5 bg-[#FFF1F3] border border-[#E4002B]/20 text-[#E4002B] text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full">
            <i data-lucide="flame" class="w-3.5 h-3.5"></i>
            ${slide.kicker}
          </span>

          <h1 class="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight leading-[1.04] text-[#18181B]">
            ${slide.headline}
          </h1>

          <p class="text-sm sm:text-base text-neutral-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            ${slide.subcopy}
          </p>

          <div class="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4">
            <div class="flex items-baseline gap-2.5">
              <span class="font-display text-3xl sm:text-4xl font-bold text-[#E4002B]">${app.formatRs(slide.price)}</span>
              <span class="text-sm text-neutral-400 line-through">${app.formatRs(slide.oldPrice)}</span>
            </div>

            <button
              type="button"
              data-hero-order="${slide.id}"
              class="hero-order-btn inline-flex items-center gap-2 bg-[#E4002B] hover:bg-[#B80022] text-white font-bold px-6 py-3.5 rounded-xl text-xs sm:text-sm uppercase tracking-wide shadow-md shadow-[#E4002B]/20 transition-colors cursor-pointer"
            >
              ORDER NOW
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
          </div>
        </div>

        <div class="lg:col-span-6">
          <div class="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#F5F5F7] border border-[#E5E7EB]">
            <img
              src="${slide.image}"
              alt="${slide.dealName}"
              onerror="this.onerror=null;this.src='${fallback}';"
              class="w-full h-full object-cover"
            />
            <span class="absolute top-3 left-3 bg-[#F59E0B] text-[#18181B] text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-lg shadow-xs">
              ${slide.dealName}
            </span>
          </div>
        </div>
      </div>
    `;

    dotsEl.innerHTML = HERO_SLIDES.map((s, idx) => {
      const active = idx === homeState.heroSlideIndex;
      return `
        <button
          type="button"
          data-hero-dot="${idx}"
          role="tab"
          aria-selected="${active}"
          aria-label="Slide ${idx + 1}: ${s.dealName}"
          class="hero-dot h-2.5 rounded-full transition-all cursor-pointer ${active ? 'w-8 bg-[#E4002B]' : 'w-2.5 bg-[#E5E7EB] hover:bg-neutral-300'
        }"
        ></button>
      `;
    }).join('');

    if (window.lucide) window.lucide.createIcons();
  }

  function goToHeroSlide(index) {
    const total = HERO_SLIDES.length;
    homeState.heroSlideIndex = ((index % total) + total) % total;
    renderHeroSlider();
  }

  function startHeroAutoSlide() {
    clearInterval(heroAutoTimer);
    heroAutoTimer = setInterval(() => {
      if (app.state.activeView === 'home') {
        goToHeroSlide(homeState.heroSlideIndex + 1);
      }
    }, 6000);
  }

  let reorderSnapTimeout = null;

  function snapReorderTrackToStart(track) {
    clearTimeout(reorderSnapTimeout);
    reorderSnapTimeout = null;
    if (!track || homeState.reorderTrackIndex !== REORDER_SLIDES.length) return;
    track.style.transition = 'none';
    track.style.transform = 'translateX(0%)';
    homeState.reorderTrackIndex = 0;
    void track.offsetWidth;
    track.style.transition = '';
  }

  function renderReorderCarousel() {
    const track = document.getElementById('reorder-slider-track');
    const dotsEl = document.getElementById('reorder-dots');
    if (!track || !dotsEl) return;

    // Clone Slide 0 at end so continuous auto-advance wraps forward cleanly
    const loopSlides = [...REORDER_SLIDES, REORDER_SLIDES[0]];
    track.innerHTML = loopSlides
      .map((slide, idx) => {
        const fallback = app.getFoodFallbackSvg(slide.fallbackType, slide.name);
        return `
          <div class="reorder-slide" aria-hidden="${idx !== homeState.reorderSlideIndex}">
            <img
              src="${slide.image}"
              alt="${slide.name}"
              onerror="this.onerror=null;this.src='${fallback}';"
              class="w-full h-full object-cover"
            />
          </div>
        `;
      })
      .join('');

    dotsEl.innerHTML = REORDER_SLIDES.map((slide, idx) => `
      <button
        type="button"
        data-reorder-dot="${idx}"
        aria-label="Preview ${slide.name}"
        class="reorder-dot h-1.5 rounded-full cursor-pointer ${idx === 0 ? 'w-3.5 bg-white' : 'w-1.5 bg-white/55 hover:bg-white/85'
      }"
      ></button>
    `).join('');

    track.addEventListener('transitionend', () => snapReorderTrackToStart(track));
    updateReorderMeta();
  }

  function updateReorderMeta() {
    const activeSlide = REORDER_SLIDES[homeState.reorderSlideIndex];
    const nameEl = document.getElementById('reorder-combo-name');
    const priceEl = document.getElementById('reorder-combo-price');
    const dotsEl = document.getElementById('reorder-dots');
    const track = document.getElementById('reorder-slider-track');

    if (nameEl) nameEl.textContent = activeSlide.name;
    if (priceEl) priceEl.textContent = app.formatRs(activeSlide.price);

    if (track) {
      track.querySelectorAll('.reorder-slide').forEach((slideEl, idx) => {
        slideEl.setAttribute('aria-hidden', String(idx !== homeState.reorderTrackIndex));
      });
    }

    if (dotsEl) {
      dotsEl.querySelectorAll('.reorder-dot').forEach((dot, idx) => {
        const active = idx === homeState.reorderSlideIndex;
        dot.classList.toggle('w-3.5', active);
        dot.classList.toggle('bg-white', active);
        dot.classList.toggle('w-1.5', !active);
        dot.classList.toggle('bg-white/55', !active);
      });
    }
  }

  function goToReorderSlide(targetIndex, { advanceForward = false } = {}) {
    const track = document.getElementById('reorder-slider-track');
    const total = REORDER_SLIDES.length;
    if (!track || total === 0) return;

    snapReorderTrackToStart(track);

    if (advanceForward && homeState.reorderTrackIndex === total - 1) {
      homeState.reorderSlideIndex = 0;
      homeState.reorderTrackIndex = total;
      track.style.transform = `translateX(-${total * 100}%)`;
      updateReorderMeta();
      reorderSnapTimeout = setTimeout(() => snapReorderTrackToStart(track), 720);
      return;
    }

    const normalized = ((targetIndex % total) + total) % total;
    homeState.reorderSlideIndex = normalized;
    homeState.reorderTrackIndex = normalized;
    track.style.transform = `translateX(-${normalized * 100}%)`;
    updateReorderMeta();
  }

  function stopReorderAutoPlay() {
    clearInterval(reorderAutoTimer);
    reorderAutoTimer = null;
  }

  function startReorderAutoPlay() {
    stopReorderAutoPlay();
    reorderAutoTimer = setInterval(() => {
      if (!isReorderPaused && app.state.activeView === 'home') {
        goToReorderSlide(homeState.reorderSlideIndex + 1, { advanceForward: true });
      }
    }, 3500);
  }

  function buildStoryTileMarkup(story, isAccessible) {
    const fallback = app.getFoodFallbackSvg(story.fallbackType, story.title);
    const isActive = story.id === homeState.activeStoryId;

    return `
      <button
        type="button"
        data-story-id="${story.id}"
        data-fallback-type="${story.fallbackType}"
        data-fallback-label="${story.title}"
        ${isAccessible ? '' : 'tabindex="-1" aria-hidden="true"'}
        class="story-item story-poster-card relative overflow-hidden bg-[#18181B] shrink-0 text-left group cursor-pointer focus:outline-none ${isActive ? 'is-active' : ''
      }"
      >
        <img
          src="${story.image}"
          alt="${isAccessible ? story.title : ''}"
          draggable="false"
          onerror="this.onerror=null;this.src='${fallback}';"
          class="story-thumb w-full h-full object-cover"
        />
        <div class="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/85 via-black/35 to-transparent" aria-hidden="true"></div>
        <div class="pointer-events-none absolute inset-x-0 bottom-0 p-4">
          <p class="font-display text-lg sm:text-xl font-bold uppercase tracking-tight text-white leading-[1.06] drop-shadow-xs">
            ${story.title}
          </p>
        </div>
      </button>
    `;
  }

  function renderStories() {
    const track = document.getElementById('stories-track');
    if (!track) return;

    // Two identical 7-poster groups exceed viewport width for a seamless infinite marquee
    const renderGroup = (isPrimaryGroup) => `
      <div class="stories-marquee-group flex items-stretch shrink-0" ${isPrimaryGroup ? '' : 'aria-hidden="true"'}>
        ${STORIES.map((story) => buildStoryTileMarkup(story, isPrimaryGroup)).join('')}
      </div>
    `;

    track.innerHTML = `${renderGroup(true)}${renderGroup(false)}`;
    track.querySelectorAll('.story-poster-card').forEach((cardEl) => {
      const imgEl = cardEl.querySelector('img');
      if (imgEl && imgEl.complete && imgEl.naturalWidth === 0) {
        imgEl.src = app.getFoodFallbackSvg(cardEl.dataset.fallbackType, cardEl.dataset.fallbackLabel);
      }
    });

    syncStoriesMetrics();
    applyStoriesTransform();
  }

  function updateActiveStoryStyles() {
    const track = document.getElementById('stories-track');
    if (!track) return;

    track.querySelectorAll('.story-item').forEach((tile) => {
      tile.classList.toggle('is-active', tile.dataset.storyId === homeState.activeStoryId);
    });
  }

  function syncStoriesMetrics() {
    const track = document.getElementById('stories-track');
    if (!track) return 0;

    const firstGroup = track.firstElementChild;
    const half = firstGroup ? firstGroup.getBoundingClientRect().width : track.scrollWidth / 2;
    if (half > 0) {
      storiesHalfWidth = half;
      storiesOffsetX = ((storiesOffsetX % half) + half) % half;
    }
    return storiesHalfWidth;
  }

  function applyStoriesTransform() {
    const track = document.getElementById('stories-track');
    if (!track) return;
    track.style.transform = `translate3d(${-storiesOffsetX.toFixed(2)}px, 0, 0)`;
  }

  function startStoriesMarquee() {
    if (storiesRafId) cancelAnimationFrame(storiesRafId);
    storiesLastTs = 0;

    const tick = (ts) => {
      if (!storiesLastTs) storiesLastTs = ts;
      const dt = Math.min((ts - storiesLastTs) / 1000, 0.05);
      storiesLastTs = ts;

      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const isPaused =
        storiesHoverPaused ||
        storiesFocusPaused ||
        storiesTouchPaused ||
        storiesDragging ||
        reducedMotion ||
        app.state.activeView !== 'home';

      if (!isPaused) {
        const half = storiesHalfWidth || syncStoriesMetrics();
        if (half > 0) {
          storiesOffsetX = (storiesOffsetX + 38 * dt) % half;
          applyStoriesTransform();
        }
      }

      storiesRafId = requestAnimationFrame(tick);
    };

    storiesRafId = requestAnimationFrame(tick);
  }

  function ensureFocusedStoryInView(tile) {
    const viewport = document.getElementById('stories-strip');
    const half = storiesHalfWidth || syncStoriesMetrics();
    if (!viewport || !tile || half <= 0) return;

    const vpRect = viewport.getBoundingClientRect();
    const tileRect = tile.getBoundingClientRect();
    if (tileRect.left < vpRect.left) {
      const shift = vpRect.left - tileRect.left + 16;
      storiesOffsetX = (((storiesOffsetX - shift) % half) + half) % half;
      applyStoriesTransform();
    } else if (tileRect.right > vpRect.right) {
      const shift = tileRect.right - vpRect.right + 16;
      storiesOffsetX = (storiesOffsetX + shift) % half;
      applyStoriesTransform();
    }
  }

  function initStoriesMarquee() {
    const card = document.getElementById('stories-strip-card');
    const viewport = document.getElementById('stories-strip');
    if (!card || !viewport) return;

    card.addEventListener('mouseenter', () => {
      storiesHoverPaused = true;
    });
    card.addEventListener('mouseleave', () => {
      storiesHoverPaused = false;
    });

    card.addEventListener('focusin', (e) => {
      storiesFocusPaused = true;
      const tile = e.target.closest('.story-item');
      if (tile) ensureFocusedStoryInView(tile);
    });
    card.addEventListener('focusout', (e) => {
      if (!e.relatedTarget || !card.contains(e.relatedTarget)) {
        storiesFocusPaused = false;
      }
    });

    let dragState = null;

    viewport.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (e.pointerType !== 'mouse') {
        storiesTouchPaused = true;
        clearTimeout(storiesResumeTimer);
      }
      dragState = {
        id: e.pointerId,
        pointerType: e.pointerType,
        startX: e.clientX,
        startY: e.clientY,
        lastX: e.clientX,
        moved: false
      };
    });

    window.addEventListener('pointermove', (e) => {
      if (!dragState || e.pointerId !== dragState.id) return;
      const dxTotal = e.clientX - dragState.startX;
      const dyTotal = e.clientY - dragState.startY;

      if (dragState.cancelledByScroll) return;

      if (!dragState.moved) {
        if (Math.abs(dyTotal) > Math.abs(dxTotal) && Math.abs(dyTotal) > 6) {
          dragState.cancelledByScroll = true;
          return;
        }
        if (Math.abs(dxTotal) < 6) return;
        dragState.moved = true;
        storiesDragging = true;
        viewport.classList.add('is-dragging');
      }

      const half = storiesHalfWidth || syncStoriesMetrics();
      if (half > 0) {
        const dxStep = e.clientX - dragState.lastX;
        storiesOffsetX = (((storiesOffsetX - dxStep) % half) + half) % half;
        applyStoriesTransform();
      }
      dragState.lastX = e.clientX;
    });

    const endDrag = (e) => {
      if (!dragState || e.pointerId !== dragState.id) return;
      const wasMoved = dragState.moved;
      const pointerType = dragState.pointerType;
      dragState = null;
      storiesDragging = false;
      viewport.classList.remove('is-dragging');

      if (wasMoved) {
        storiesSuppressClick = true;
        setTimeout(() => {
          storiesSuppressClick = false;
        }, 60);
      }

      if (pointerType !== 'mouse') {
        clearTimeout(storiesResumeTimer);
        storiesResumeTimer = setTimeout(() => {
          storiesTouchPaused = false;
        }, 1200);
      }
    };

    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);
    window.addEventListener('resize', () => {
      syncStoriesMetrics();
      applyStoriesTransform();
    });
  }

  function renderExploreCategories() {
    const container = document.getElementById('explore-categories');
    if (!container) return;

    container.innerHTML = EXPLORE_CATEGORIES.map((cat) => {
      const isActive = homeState.activeCategory === cat.id;
      const fallback = app.getFoodFallbackSvg(cat.fallbackType, cat.label);
      return `
        <button
          type="button"
          data-explore-cat="${cat.id}"
          class="category-tile flex flex-col items-center text-center p-3 rounded-2xl border cursor-pointer ${isActive ? 'bg-[#FFF5F6] border-[#E4002B] shadow-sm' : 'bg-white border-[#E5E7EB] shadow-2xs'
        }"
        >
          <div class="w-full aspect-[4/3] rounded-xl overflow-hidden bg-[#F8F7F5] mb-3">
            <img src="${cat.image}" alt="${cat.label}" loading="lazy" onerror="this.onerror=null;this.src='${fallback}';" class="w-full h-full object-cover" />
          </div>
          <span class="font-display text-xs sm:text-sm font-bold uppercase tracking-wide leading-tight break-words w-full ${isActive ? 'text-[#E4002B]' : 'text-[#18181B]'
        }">
            ${cat.label}
          </span>
        </button>
      `;
    }).join('');
  }

  function createSimpleProductCard(item, { showFavorite = false } = {}) {
    const fallback = app.getFoodFallbackSvg(item.fallbackType, item.name);
    const isFav = showFavorite && homeState.favorites.has(item.id);
    return `
      <article class="kfc-card bg-white rounded-2xl border border-[#E5E7EB] shadow-2xs overflow-hidden flex flex-col">
        <div class="relative aspect-[4/3] bg-[#F8F7F5] overflow-hidden">
          <img src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.onerror=null;this.src='${fallback}';" class="w-full h-full object-cover transition-transform duration-300 hover:scale-105" />
          <span class="absolute top-3 left-3 bg-white/95 text-[#18181B] text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-lg border border-[#E5E7EB] shadow-2xs">
            ${item.badge}
          </span>
          ${showFavorite ? `
            <button type="button" data-fav-id="${item.id}" aria-label="Toggle favorite for ${item.name}" class="fav-btn absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 border border-[#E5E7EB] hover:bg-amber-50 flex items-center justify-center shadow-2xs transition-colors cursor-pointer">
              <i data-lucide="star" class="w-4 h-4 ${isFav ? 'text-[#F59E0B] fill-[#F59E0B]' : 'text-neutral-400'}"></i>
            </button>
          ` : ''}
        </div>

        <div class="p-4 sm:p-5 flex-1 flex flex-col">
          <div class="flex items-start justify-between gap-2">
            <h3 class="font-display text-lg sm:text-xl font-bold uppercase tracking-tight text-[#18181B] leading-snug break-words">
              ${item.name}
            </h3>
            <span class="font-display text-lg sm:text-xl font-bold text-[#E4002B] shrink-0">
              ${app.formatRs(item.price)}
            </span>
          </div>

          <p class="mt-2 text-xs sm:text-sm text-neutral-600 leading-relaxed line-clamp-2 flex-1">
            ${item.description}
          </p>

          <div class="mt-4 pt-3.5 border-t border-[#E5E7EB] flex items-center gap-2">
            <button type="button" data-customize-id="${item.id}" class="customize-btn px-3 py-2.5 rounded-xl border border-[#E5E7EB] hover:border-[#18181B] text-xs font-bold uppercase tracking-wide text-[#18181B] transition-colors cursor-pointer">
              Customize
            </button>
            <button type="button" data-quick-add-id="${item.id}" class="quick-add-btn flex-1 bg-[#E4002B] hover:bg-[#B80022] text-white px-3 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wide shadow-2xs transition-colors cursor-pointer">
              + Add
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function createBestSellerCard(item) {
    const fallback = app.getFoodFallbackSvg(item.fallbackType, item.name);
    const shortPrice = `RS ${Number(item.price).toLocaleString('en-PK')}`;

    return `
      <article
        data-best-item-id="${item.id}"
        class="kfc-card best-seller-card group bg-white rounded-2xl border border-[#E5E7EB] shadow-2xs overflow-hidden flex flex-col cursor-pointer"
      >
        <div class="flex justify-center">
          <span class="best-seller-ribbon font-display text-sm sm:text-[15px] font-bold tracking-wide text-white px-4 py-1 rounded-b-xl shadow-xs">
            ${shortPrice}
          </span>
        </div>

        <div class="px-4 pt-3">
          <div class="aspect-[4/3] rounded-xl bg-[#F8F7F5] border border-[#E5E7EB]/60 overflow-hidden">
            <img
              src="${item.image}"
              alt="${item.name}"
              data-fallback-type="${item.fallbackType}"
              data-fallback-label="${item.name}"
              loading="lazy"
              onerror="this.onerror=null;this.src='${fallback}';"
              class="best-seller-img w-full h-full object-cover"
            />
          </div>
        </div>

        <div class="p-4 sm:p-5 flex-1 flex flex-col">
          <span class="text-[10px] font-extrabold uppercase tracking-wider text-[#E4002B]">
            ${item.badge}
          </span>
          <h3 class="font-display text-xl font-bold uppercase tracking-tight text-[#18181B] mt-0.5 leading-snug break-words">
            ${item.name}
          </h3>
          <p class="mt-1.5 text-xs sm:text-sm text-neutral-600 leading-relaxed line-clamp-2 flex-1">
            ${item.description}
          </p>

          <div class="mt-4 pt-3.5 border-t border-[#E5E7EB]/80 flex items-center justify-between gap-2.5">
            <span class="font-display text-lg font-bold text-[#18181B] whitespace-nowrap">
              ${app.formatRs(item.price)}
            </span>
            <button
              type="button"
              data-quick-add-id="${item.id}"
              class="quick-add-btn flex-1 bg-[#E4002B] hover:bg-[#B80022] text-white px-3.5 py-2.5 rounded-xl text-[11px] font-extrabold uppercase tracking-wide shadow-2xs transition-colors cursor-pointer whitespace-nowrap"
            >
              + ADD TO BUCKET
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderBestSellers() {
    const container = document.getElementById('best-sellers-grid');
    if (!container) return;

    container.innerHTML = BEST_SELLERS.map((item) => createBestSellerCard(item)).join('');
    container.querySelectorAll('img[data-fallback-type]').forEach((imgEl) => {
      if (imgEl.complete && imgEl.naturalWidth === 0) {
        imgEl.src = app.getFoodFallbackSvg(imgEl.dataset.fallbackType, imgEl.dataset.fallbackLabel);
      }
    });
  }

  function renderMenu() {
    const grid = document.getElementById('menu-grid');
    const emptyState = document.getElementById('empty-state');
    const countLabel = document.getElementById('menu-results-count');
    const filterChip = document.getElementById('active-filter-chip');
    const filterLabel = document.getElementById('active-filter-label');
    if (!grid) return;

    if (homeState.activeCategory === 'ALL') {
      filterChip.classList.add('hidden');
    } else {
      filterChip.classList.remove('hidden');
      filterLabel.textContent = homeState.activeCategory;
    }

    const query = homeState.searchQuery.trim().toLowerCase();
    const filtered = MENU_ITEMS.filter((item) => {
      const matchesCat = homeState.activeCategory === 'ALL' || item.category === homeState.activeCategory;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.badge.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      return matchesCat && matchesQuery;
    });

    countLabel.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? 'combo' : 'combos'}`;

    if (filtered.length === 0) {
      grid.innerHTML = '';
      emptyState.classList.remove('hidden');
      if (window.lucide) window.lucide.createIcons();
      return;
    }

    emptyState.classList.add('hidden');
    grid.innerHTML = filtered.map((item) => createSimpleProductCard(item, { showFavorite: true })).join('');
    if (window.lucide) window.lucide.createIcons();
  }

  function handleProductCardClick(e) {
    const favBtn = e.target.closest('.fav-btn');
    if (favBtn) {
      const id = favBtn.dataset.favId;
      if (homeState.favorites.has(id)) {
        homeState.favorites.delete(id);
        app.showToast('Removed from Favorites');
      } else {
        homeState.favorites.add(id);
        app.showToast('Saved to Favorites');
      }
      renderMenu();
      return;
    }

    const quickAddBtn = e.target.closest('.quick-add-btn');
    if (quickAddBtn) {
      const item = app.findItemById(quickAddBtn.dataset.quickAddId);
      if (item) app.addToCart(item);
      return;
    }

    const customizeBtn = e.target.closest('.customize-btn');
    if (customizeBtn) {
      app.openCustomizeModal(customizeBtn.dataset.customizeId);
      return;
    }

    const bestCard = e.target.closest('.best-seller-card');
    if (bestCard) {
      app.openCustomizeModal(bestCard.dataset.bestItemId);
    }
  }

  const phoneState = {
    activeTab: 'menu',
    previewMode: null,
    toastTimer: null
  };

  function showPhoneMiniToast(message) {
    const el = document.getElementById('phone-mini-toast');
    if (!el) return;
    el.textContent = message;
    el.classList.remove('opacity-0');
    clearTimeout(phoneState.toastTimer);
    phoneState.toastTimer = setTimeout(() => {
      el.classList.add('opacity-0');
    }, 1800);
  }

  function applyPhoneImageFallbacks(container) {
    if (!container) return;
    container.querySelectorAll('img[data-fallback-type]').forEach((imgEl) => {
      const applyFallback = () => {
        imgEl.onerror = null;
        imgEl.src = app.getFoodFallbackSvg(imgEl.dataset.fallbackType, imgEl.dataset.fallbackLabel);
      };
      imgEl.onerror = applyFallback;
      if (imgEl.complete && imgEl.naturalWidth === 0) applyFallback();
    });
  }

  function syncPhoneHeaderAndControls() {
    const cityBadge = document.getElementById('phone-city-badge');
    const modeLabel = app.state.fulfillment === 'pickup' ? 'Pickup' : 'Delivery';
    if (cityBadge) {
      cityBadge.textContent = `${app.state.city} • ${modeLabel}`;
    }

    const activeModeKey = phoneState.previewMode === 'merch' ? 'merch' : app.state.fulfillment;
    document.querySelectorAll('.phone-mode-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.phoneMode === activeModeKey);
    });

    document.querySelectorAll('.phone-tab-btn').forEach((btn) => {
      const active = phoneState.previewMode !== 'merch' && btn.dataset.phoneTab === phoneState.activeTab;
      btn.classList.toggle('is-active', active);
      const dot = btn.querySelector('.phone-tab-indicator');
      if (dot) {
        dot.classList.toggle('w-3.5', active);
        dot.classList.toggle('h-0.5', active);
        dot.classList.toggle('bg-[#E4002B]', active);
        dot.classList.toggle('w-1', !active);
        dot.classList.toggle('h-1', !active);
        dot.classList.toggle('bg-neutral-300', !active);
      }
    });

    const totalQty = app.state.cart.reduce((sum, item) => sum + item.qty, 0);
    const badgeEl = document.getElementById('phone-bucket-badge');
    if (badgeEl) {
      badgeEl.textContent = totalQty;
      badgeEl.classList.toggle('hidden', totalQty === 0);
      badgeEl.classList.toggle('inline-flex', totalQty > 0);
    }
  }

  function buildPhoneScreenMarkup() {
    if (phoneState.previewMode === 'merch') {
      return `
        <div class="bg-gradient-to-br from-[#18181B] via-[#5A0A17] to-[#E4002B] text-white rounded-xl p-3 space-y-2 shadow-sm">
          <span class="inline-block bg-white/15 text-[#FDE68A] text-[8px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full">
            Official Store
          </span>
          <p class="font-display text-sm font-bold uppercase tracking-tight leading-tight">
            KFC PAKISTAN MERCH STORE
          </p>
          <p class="text-[9px] text-white/85 leading-relaxed">
            Shop hoodies, tees, mugs &amp; collectibles directly on kfcmerchstore.com.
          </p>
          <a
            href="https://www.kfcmerchstore.com/"
            target="_blank"
            rel="noopener noreferrer"
            class="block w-full text-center bg-white hover:bg-[#FFF5F6] text-[#E4002B] font-extrabold text-[9px] uppercase tracking-wide py-1.5 rounded-lg shadow-xs"
          >
            Open kfcmerchstore.com →
          </a>
        </div>
        <button
          type="button"
          data-phone-mode="${app.state.fulfillment}"
          class="w-full bg-white hover:bg-[#FFF1F3] border border-[#E5E7EB] text-[#18181B] text-[9px] font-bold uppercase tracking-wide py-2 rounded-lg cursor-pointer"
        >
          ← Back to Food App
        </button>
      `;
    }

    if (phoneState.activeTab === 'deals') {
      const deals = [
        { id: 'zinger-mega-bucket', name: 'Zinger Mega Bucket', sub: '2 Zingers • 4 Pcs • 1.5L', price: 1450, type: 'bucket', image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=300&q=80' },
        { id: 'xtreme-duo-box', name: 'Xtreme Duo Box', sub: '2 Zingers • 2 Pcs • 2 Drinks', price: 1550, type: 'box', image: 'https://images.unsplash.com/photo-1610614819513-58e34989848b?auto=format&fit=crop&w=300&q=80' },
        { id: 'midnight-deal-2', name: 'Midnight Deal 2', sub: '1 Zinger • 2 Pcs • Drink', price: 690, type: 'box', image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=300&q=80' }
      ];
      return deals.map((d) => `
        <div class="bg-white border border-[#E5E7EB] rounded-xl p-2 flex items-center gap-2 shadow-2xs">
          <img
            src="${d.image}"
            alt="${d.name}"
            data-fallback-type="${d.type}"
            data-fallback-label="${d.name}"
            class="w-10 h-10 rounded-lg object-cover bg-[#FFF5F6] shrink-0"
          />
          <div class="flex-1 min-w-0">
            <p class="font-display text-[11px] font-bold uppercase text-[#18181B] leading-tight truncate">${d.name}</p>
            <p class="text-[8px] text-neutral-500 truncate">${d.sub}</p>
            <p class="font-display text-[11px] font-bold text-[#E4002B]">${app.formatRs(d.price)}</p>
          </div>
          <button
            type="button"
            data-phone-add-id="${d.id}"
            class="bg-[#E4002B] hover:bg-[#B80022] text-white text-[8px] font-extrabold uppercase px-2 py-1.5 rounded-lg cursor-pointer shrink-0"
          >
            + Add
          </button>
        </div>
      `).join('');
    }

    if (phoneState.activeTab === 'track') {
      const cfg = app.CITY_CONFIG[app.state.city] || app.CITY_CONFIG.Karachi;
      const eta = app.state.fulfillment === 'pickup' ? cfg.pickupEta : cfg.deliveryEta;
      const hasOrder = Boolean(app.state.lastOrderId);

      return `
        <div class="bg-white border border-[#E5E7EB] rounded-xl p-3 space-y-2.5 shadow-2xs">
          <div class="flex items-center justify-between gap-2">
            <span class="text-[8px] font-extrabold uppercase tracking-wider text-[#E4002B]">
              ${hasOrder ? `Order #${app.state.lastOrderId}` : 'Live Kitchen Status'}
            </span>
            <span class="bg-emerald-50 text-emerald-700 text-[8px] font-extrabold px-1.5 py-0.5 rounded-full">
              ${hasOrder ? 'Preparing' : 'Online'}
            </span>
          </div>
          <div>
            <p class="font-display text-sm font-bold uppercase text-[#18181B]">
              ${app.state.city} • ${app.state.fulfillment === 'pickup' ? 'Pickup' : 'Delivery'}
            </p>
            <p class="text-[9px] text-neutral-500 mt-0.5">Estimated time: <strong class="text-[#18181B]">${eta}</strong></p>
          </div>
          <div class="grid grid-cols-3 gap-1 text-center text-[7px] font-bold uppercase">
            <div class="bg-[#FFF1F3] text-[#E4002B] py-1 rounded">Confirmed</div>
            <div class="${hasOrder ? 'bg-[#E4002B] text-white' : 'bg-[#F5F5F7] text-neutral-500'} py-1 rounded">Kitchen</div>
            <div class="bg-[#F5F5F7] text-neutral-500 py-1 rounded">${app.state.fulfillment === 'pickup' ? 'Ready' : 'Rider'}</div>
          </div>
          <button
            type="button"
            id="phone-open-tracker"
            class="w-full bg-[#18181B] hover:bg-neutral-800 text-white text-[9px] font-bold uppercase tracking-wide py-1.5 rounded-lg cursor-pointer"
          >
            Open Live Tracker →
          </button>
        </div>
      `;
    }

    if (phoneState.activeTab === 'bucket') {
      const subtotal = app.state.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
      const count = app.state.cart.reduce((sum, item) => sum + item.qty, 0);
      const cartRows = app.state.cart.slice(0, 3).map((entry) => `
        <div class="flex items-center justify-between gap-1.5 py-1 border-b border-[#E5E7EB]/60 last:border-none text-[9px]">
          <span class="font-bold text-[#18181B] truncate flex-1">${entry.name}</span>
          <div class="inline-flex items-center gap-1 shrink-0">
            <button type="button" data-phone-cart-key="${entry.key}" data-delta="-1" class="w-4 h-4 rounded bg-[#F5F5F7] border border-[#E5E7EB] font-bold cursor-pointer">−</button>
            <span class="font-bold w-3 text-center">${entry.qty}</span>
            <button type="button" data-phone-cart-key="${entry.key}" data-delta="1" class="w-4 h-4 rounded bg-[#F5F5F7] border border-[#E5E7EB] font-bold cursor-pointer">+</button>
          </div>
        </div>
      `).join('');

      return `
        <div class="bg-white border border-[#E5E7EB] rounded-xl p-2.5 space-y-2 shadow-2xs">
          <div class="flex items-center justify-between">
            <span class="font-display text-xs font-bold uppercase text-[#18181B]">Your Bucket (${count})</span>
            <span class="font-display text-xs font-bold text-[#E4002B]">${app.formatRs(subtotal)}</span>
          </div>
          ${count > 0
            ? `<div class="space-y-0.5">${cartRows}</div>
               <button type="button" id="phone-open-drawer-btn" class="w-full bg-[#E4002B] hover:bg-[#B80022] text-white text-[9px] font-extrabold uppercase tracking-wide py-1.5 rounded-lg cursor-pointer">
                 Open Full Bucket →
               </button>`
            : `<p class="text-[9px] text-neutral-500">Tap Menu items inside the phone to add combos right here.</p>`
          }
        </div>
        <div class="bg-[#FFF5F6] border border-[#E4002B]/25 rounded-xl p-2.5 flex items-center justify-between gap-2">
          <div class="min-w-0">
            <p class="font-display text-[10px] font-bold uppercase text-[#18181B]">KFC Pakistan App</p>
            <p class="text-[8px] text-neutral-600 truncate">Unlock app-exclusive buckets</p>
          </div>
          <button
            type="button"
            data-open-download-modal
            class="bg-[#E4002B] hover:bg-[#B80022] text-white text-[8px] font-extrabold uppercase px-2.5 py-1.5 rounded-lg shrink-0 cursor-pointer"
          >
            Download App
          </button>
        </div>
      `;
    }

    // Default 'menu' tab
    return `
      <button
        type="button"
        data-phone-add-id="zinger-mega-bucket"
        class="w-full text-left bg-white border border-[#E5E7EB] hover:border-[#E4002B]/50 rounded-xl overflow-hidden shadow-2xs transition-colors group cursor-pointer block"
      >
        <div class="h-20 sm:h-22 bg-[#FFF5F6] overflow-hidden relative">
          <img
            id="app-phone-deal-img"
            src="https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=500&q=80"
            alt="Zinger Mega Bucket on KFC App"
            data-fallback-type="bucket"
            data-fallback-label="Zinger Mega Bucket"
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <span class="absolute top-1.5 left-1.5 bg-[#F59E0B] text-[#18181B] text-[7.5px] font-extrabold uppercase tracking-wide px-1.5 py-0.5 rounded shadow-2xs">
            App Exclusive
          </span>
          <span class="absolute bottom-1.5 right-1.5 bg-[#E4002B] text-white text-[8px] font-extrabold uppercase px-2 py-0.5 rounded-md shadow-xs">
            + Add
          </span>
        </div>
        <div class="p-2 flex items-center justify-between gap-2">
          <div class="min-w-0">
            <p class="font-display text-[11px] font-bold uppercase text-[#18181B] leading-tight truncate">
              ZINGER MEGA BUCKET
            </p>
            <p class="text-[8.5px] text-neutral-500 mt-0.5 truncate">2 Zingers • 4 Pcs • 1.5L</p>
          </div>
          <span class="font-display text-[11px] font-bold text-[#E4002B] shrink-0">Rs. 1,450</span>
        </div>
      </button>

      <div class="grid grid-cols-2 gap-1.5">
        <button
          type="button"
          data-phone-add-id="krunch-burger"
          class="bg-white border border-[#E5E7EB] hover:border-[#E4002B]/50 rounded-lg p-1.5 flex items-center gap-1.5 shadow-2xs min-w-0 text-left transition-colors cursor-pointer"
        >
          <img
            id="app-phone-krunch-img"
            src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=200&q=80"
            alt="Krunch Burger"
            data-fallback-type="burger"
            data-fallback-label="Krunch"
            class="w-7 h-7 rounded-md object-cover bg-[#F8F7F5] shrink-0"
          />
          <div class="min-w-0">
            <p class="text-[8.5px] font-bold text-[#18181B] truncate">Krunch</p>
            <p class="font-display text-[10px] font-bold text-[#E4002B] leading-none">Rs. 310</p>
          </div>
        </button>

        <button
          type="button"
          data-phone-add-id="hot-wings-10"
          class="bg-white border border-[#E5E7EB] hover:border-[#E4002B]/50 rounded-lg p-1.5 flex items-center gap-1.5 shadow-2xs min-w-0 text-left transition-colors cursor-pointer"
        >
          <img
            id="app-phone-wings-img"
            src="https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=200&q=80"
            alt="Hot Wings 10pc"
            data-fallback-type="wings"
            data-fallback-label="Wings"
            class="w-7 h-7 rounded-md object-cover bg-[#F8F7F5] shrink-0"
          />
          <div class="min-w-0">
            <p class="text-[8.5px] font-bold text-[#18181B] truncate">Wings 10pc</p>
            <p class="font-display text-[10px] font-bold text-[#E4002B] leading-none">Rs. 650</p>
          </div>
        </button>
      </div>

      <button
        type="button"
        id="phone-open-full-menu"
        class="w-full bg-white hover:bg-[#FFF1F3] border border-[#E5E7EB] hover:border-[#E4002B]/40 text-[#E4002B] text-[8.5px] font-extrabold uppercase tracking-wide py-1.5 rounded-lg transition-colors cursor-pointer"
      >
        Explore All Menu Items →
      </button>
    `;
  }

  function renderPhoneSimulator() {
    syncPhoneHeaderAndControls();
    const bodyEl = document.getElementById('phone-screen-body');
    if (!bodyEl) return;
    bodyEl.innerHTML = buildPhoneScreenMarkup();
    applyPhoneImageFallbacks(bodyEl);
  }

  function initPhoneSimulator() {
    const phoneEl = document.getElementById('app-phone-device');
    if (!phoneEl) return;

    phoneEl.addEventListener('click', (e) => {
      phoneEl.classList.add('is-engaged');

      if (e.target.closest('[data-open-download-modal]')) {
        if (typeof app.openDownloadModal === 'function') app.openDownloadModal();
        return;
      }

      const modeBtn = e.target.closest('.phone-mode-btn');
      if (modeBtn) {
        const nextMode = modeBtn.dataset.phoneMode;
        if (nextMode === 'merch') {
          phoneState.previewMode = 'merch';
          renderPhoneSimulator();
        } else {
          phoneState.previewMode = null;
          app.state.fulfillment = nextMode;
          app.updateLocationUI();
          app.renderCart();
          showPhoneMiniToast(`Switched to ${nextMode === 'pickup' ? 'Pickup' : 'Delivery'}`);
        }
        return;
      }

      const tabBtn = e.target.closest('.phone-tab-btn');
      if (tabBtn) {
        phoneState.previewMode = null;
        phoneState.activeTab = tabBtn.dataset.phoneTab;
        renderPhoneSimulator();
        return;
      }

      const addBtn = e.target.closest('[data-phone-add-id]');
      if (addBtn) {
        const item = app.findItemById(addBtn.dataset.phoneAddId);
        if (item) {
          app.addToCart(item);
          showPhoneMiniToast(`Added ${item.name}!`);
        }
        return;
      }

      const qtyBtn = e.target.closest('[data-phone-cart-key]');
      if (qtyBtn) {
        const key = qtyBtn.dataset.phoneCartKey;
        const delta = Number(qtyBtn.dataset.delta);
        const idx = app.state.cart.findIndex((c) => c.key === key);
        if (idx !== -1) {
          app.state.cart[idx].qty += delta;
          if (app.state.cart[idx].qty <= 0) app.state.cart.splice(idx, 1);
          app.renderCart();
        }
        return;
      }

      if (e.target.closest('#phone-open-drawer-btn')) {
        app.openCartDrawer();
        return;
      }

      if (e.target.closest('#phone-open-full-menu')) {
        if (app.pages.menu?.openWithCategory) app.pages.menu.openWithCategory('ALL ITEMS');
        else app.navigateTo('menu');
        return;
      }

      if (e.target.closest('#phone-open-tracker')) {
        app.navigateTo('track-order');
      }
    });

    document.addEventListener('click', (e) => {
      if (!phoneEl.contains(e.target)) {
        phoneEl.classList.remove('is-engaged');
      }
    });
  }

  app.pages.home = {
    syncPhoneSimulator() {
      renderPhoneSimulator();
    },
    init() {
      app.registerItems([
        ...BEST_SELLERS,
        ...MENU_ITEMS,
        ...REORDER_SLIDES.map((s) => ({ id: s.id, name: s.name, price: s.price, image: s.image, fallbackType: s.fallbackType })),
        ...HERO_SLIDES.map((s) => ({ id: s.id, name: s.dealName, price: s.price, image: s.image, fallbackType: s.fallbackType }))
      ]);

      renderPhoneSimulator();
      initPhoneSimulator();

      const rewardsFeastImg = document.getElementById('rewards-feast-img');
      if (rewardsFeastImg) {
        const applyRewardsFeastFallback = () => {
          rewardsFeastImg.onerror = null;
          const feastSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 300">
            <defs>
              <linearGradient id="rf-bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#14080A"/>
                <stop offset="100%" stop-color="#361113"/>
              </linearGradient>
            </defs>
            <rect width="760" height="300" fill="url(#rf-bg)"/>
            <rect x="0" y="242" width="760" height="58" fill="#432818" opacity="0.72"/>
            <!-- Bucket Center -->
            <path d="M320,126 L440,126 L422,256 C420,266 410,270 400,270 L360,270 C350,270 340,266 338,256 Z" fill="#FFFFFF"/>
            <path d="M326,142 L434,142 L426,214 L334,214 Z" fill="#E4002B"/>
            <ellipse cx="380" cy="116" rx="54" ry="26" fill="#D97706"/>
            <circle cx="352" cy="108" r="18" fill="#B45309"/>
            <circle cx="404" cy="110" r="19" fill="#B45309"/>
            <!-- Burgers Left -->
            <ellipse cx="185" cy="215" rx="44" ry="26" fill="#F59E0B"/>
            <rect x="142" y="214" width="86" height="14" rx="5" fill="#B45309"/>
            <rect x="140" y="226" width="90" height="16" rx="7" fill="#D97706"/>
            <!-- Fries & Drinks Right -->
            <path d="M510,165 L564,165 L556,256 L518,256 Z" fill="#FFFFFF"/>
            <path d="M514,182 L560,182 L557,228 L517,228 Z" fill="#E4002B"/>
            <circle cx="265" cy="70" r="18" fill="#F59E0B" stroke="#FDE68A" stroke-width="2.5"/>
            <circle cx="620" cy="75" r="15" fill="#F59E0B" stroke="#FDE68A" stroke-width="2"/>
            <text x="380" y="250" text-anchor="middle" fill="#FFFFFF" font-family="sans-serif" font-size="14" font-weight="800">KFC REWARDS FEAST</text>
          </svg>`;
          rewardsFeastImg.src = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(feastSvg)}`;
        };
        rewardsFeastImg.onerror = applyRewardsFeastFallback;
        if (rewardsFeastImg.complete && rewardsFeastImg.naturalWidth === 0) applyRewardsFeastFallback();
      }

      const mitaoStudentImg = document.getElementById('mitao-student-img');
      if (mitaoStudentImg) {
        const applyStudentFallback = () => {
          mitaoStudentImg.onerror = null;
          const studentSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 360">
            <defs>
              <linearGradient id="ms-bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#FFF5F6"/>
                <stop offset="100%" stop-color="#FFE6EA"/>
              </linearGradient>
            </defs>
            <rect width="480" height="360" fill="url(#ms-bg)"/>
            <path d="M0,255 C140,210 300,295 480,220 L480,360 L0,360 Z" fill="#E4002B" opacity="0.14"/>
            <circle cx="240" cy="148" r="96" fill="#FFFFFF" stroke="#E4002B" stroke-width="3" stroke-opacity="0.22"/>
            <!-- Student Scholar & Book Vector Scene -->
            <polygon points="184,108 240,84 296,108 240,132" fill="#18181B"/>
            <path d="M206,118 V138 C206,148 274,148 274,138 V118" fill="#E4002B"/>
            <line x1="290" y1="110" x2="290" y2="138" stroke="#F59E0B" stroke-width="3.5" stroke-linecap="round"/>
            <circle cx="240" cy="174" r="22" fill="#18181B"/>
            <path d="M196,226 C196,198 284,198 284,226" fill="#E4002B"/>
            <path d="M210,198 C222,193 232,195 240,200 C248,195 258,193 270,198 V218 C258,213 248,215 240,220 C232,215 222,213 210,218 Z" fill="#FFFFFF" stroke="#18181B" stroke-width="2.5"/>
            <line x1="240" y1="200" x2="240" y2="220" stroke="#18181B" stroke-width="2"/>
            <text x="240" y="294" text-anchor="middle" fill="#18181B" font-family="sans-serif" font-size="18" font-weight="800">MITAO BHOOK • RS. 50 / BUCKET</text>
            <text x="240" y="318" text-anchor="middle" fill="#E4002B" font-family="sans-serif" font-size="13" font-weight="700">Education &amp; Opportunity Across Pakistan</text>
          </svg>`;
          mitaoStudentImg.src = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(studentSvg)}`;
        };
        mitaoStudentImg.onerror = applyStudentFallback;
        if (mitaoStudentImg.complete && mitaoStudentImg.naturalWidth === 0) applyStudentFallback();
      }

      renderHeroSlider();
      startHeroAutoSlide();
      renderReorderCarousel();
      startReorderAutoPlay();
      renderStories();
      initStoriesMarquee();
      startStoriesMarquee();
      renderExploreCategories();
      renderBestSellers();
      renderMenu();

      const heroContainer = document.getElementById('home-hero-slider');
      heroContainer?.addEventListener('mouseenter', () => clearInterval(heroAutoTimer));
      heroContainer?.addEventListener('mouseleave', startHeroAutoSlide);

      document.getElementById('hero-prev-btn')?.addEventListener('click', () => {
        goToHeroSlide(homeState.heroSlideIndex - 1);
      });
      document.getElementById('hero-next-btn')?.addEventListener('click', () => {
        goToHeroSlide(homeState.heroSlideIndex + 1);
      });
      document.getElementById('home-hero-dots')?.addEventListener('click', (e) => {
        const dot = e.target.closest('.hero-dot');
        if (dot) goToHeroSlide(Number(dot.dataset.heroDot));
      });
      document.getElementById('home-hero-track')?.addEventListener('click', (e) => {
        const orderBtn = e.target.closest('.hero-order-btn');
        if (!orderBtn) return;
        const slide = HERO_SLIDES.find((s) => s.id === orderBtn.dataset.heroOrder);
        if (slide) {
          app.addToCart({ id: slide.id, name: slide.dealName, price: slide.price });
          app.openCartDrawer();
        }
      });

      document.getElementById('stories-strip')?.addEventListener('click', (e) => {
        if (storiesSuppressClick) return;
        const tile = e.target.closest('.story-item');
        if (!tile) return;
        const story = STORIES.find((s) => s.id === tile.dataset.storyId);
        if (!story) return;

        homeState.activeStoryId = story.id;
        updateActiveStoryStyles();

        if (story.actionType === 'category') {
          homeState.activeCategory = story.target;
          renderExploreCategories();
          renderMenu();
          document.getElementById('menu-section')?.scrollIntoView({ behavior: 'smooth' });
        } else if (story.actionType === 'scroll') {
          document.getElementById(story.target)?.scrollIntoView({ behavior: 'smooth' });
        } else if (story.actionType === 'view') {
          app.navigateTo(story.target);
        }
      });

      const reorderBannerCard = document.getElementById('reorder-banner-card');
      if (reorderBannerCard) {
        const pauseReorder = () => {
          isReorderPaused = true;
          stopReorderAutoPlay();
        };
        const resumeReorder = () => {
          if (reorderBannerCard.matches(':hover') || reorderBannerCard.contains(document.activeElement)) {
            return;
          }
          isReorderPaused = false;
          startReorderAutoPlay();
        };

        reorderBannerCard.addEventListener('mouseenter', pauseReorder);
        reorderBannerCard.addEventListener('mouseleave', resumeReorder);
        reorderBannerCard.addEventListener('focusin', pauseReorder);
        reorderBannerCard.addEventListener('focusout', (e) => {
          if (!e.relatedTarget || !reorderBannerCard.contains(e.relatedTarget)) {
            setTimeout(resumeReorder, 0);
          }
        });
      }

      document.getElementById('reorder-dots')?.addEventListener('click', (e) => {
        const dot = e.target.closest('.reorder-dot');
        if (!dot) return;
        goToReorderSlide(Number(dot.dataset.reorderDot));
      });

      document.getElementById('reorder-btn')?.addEventListener('click', () => {
        const activeCombo = REORDER_SLIDES[homeState.reorderSlideIndex] || REORDER_SLIDES[0];
        app.addToCart({ id: activeCombo.id, name: activeCombo.name, price: activeCombo.price });
        app.openCartDrawer();
      });

      const EXPLORE_TO_MENU_TAB = {
        "GET PICKLE'D": 'BURGERS',
        PROMOTION: 'CHICKEN & BUCKETS',
        'EVERYDAY VALUE': 'FRIES & SIDES',
        'ALA-CARTE-&-COMBOS': 'BURGERS',
        'SIGNATURE-BOXES': 'COMBOS & DRINKS',
        MIDNIGHT: 'COMBOS & DRINKS'
      };

      document.getElementById('explore-categories')?.addEventListener('click', (e) => {
        const tile = e.target.closest('.category-tile');
        if (!tile) return;
        const targetTab = EXPLORE_TO_MENU_TAB[tile.dataset.exploreCat] || 'ALL ITEMS';
        if (app.pages.menu?.openWithCategory) {
          app.pages.menu.openWithCategory(targetTab);
        } else {
          app.navigateTo('menu');
        }
      });

      document.getElementById('explore-view-all-btn')?.addEventListener('click', () => {
        if (app.pages.menu?.openWithCategory) {
          app.pages.menu.openWithCategory('ALL ITEMS');
        } else {
          app.navigateTo('menu');
        }
      });

      document.getElementById('menu-search')?.addEventListener('input', (e) => {
        homeState.searchQuery = e.target.value;
        renderMenu();
      });

      document.getElementById('clear-filter-btn')?.addEventListener('click', () => {
        homeState.activeCategory = 'ALL';
        renderExploreCategories();
        renderMenu();
      });

      document.getElementById('reset-filters-btn')?.addEventListener('click', () => {
        homeState.activeCategory = 'ALL';
        homeState.searchQuery = '';
        const searchEl = document.getElementById('menu-search');
        if (searchEl) searchEl.value = '';
        renderExploreCategories();
        renderMenu();
      });

      document.getElementById('best-sellers-grid')?.addEventListener('click', handleProductCardClick);
      document.getElementById('menu-grid')?.addEventListener('click', handleProductCardClick);

      document.getElementById('mitao-order-btn')?.addEventListener('click', () => {
        document.getElementById('best-sellers')?.scrollIntoView({ behavior: 'smooth' });
        app.showToast('Every order contributes Rs. 50 to Mitao Bhook');
      });
    },
    onEnter() {
      storiesHoverPaused = false;
      storiesFocusPaused = false;
      storiesTouchPaused = false;
      storiesDragging = false;
      renderExploreCategories();
      renderMenu();
      syncStoriesMetrics();
      applyStoriesTransform();
    }
  };
})(window.KFCApp);
