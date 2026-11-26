// Page Module: Standalone Full Menu / All Items (#view-menu)
(function (app) {
  const MENU_CATEGORIES = [
    'ALL ITEMS',
    'BURGERS',
    'CHICKEN & BUCKETS',
    'ROLLS & WRAPS',
    'FRIES & SIDES',
    'COMBOS & DRINKS'
  ];

  const FULL_MENU_ITEMS = [
    // Burgers
    {
      id: 'krunch-burger',
      name: 'Krunch Burger',
      price: 310,
      category: 'BURGERS',
      badge: 'Everyday Value',
      description: 'Crunchy chicken fillet, spicy mayo, and fresh lettuce in a soft sesame bun.',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
      fallbackType: 'burger'
    },
    {
      id: 'zinger-burger',
      name: 'Zinger Burger',
      price: 590,
      category: 'BURGERS',
      badge: 'Best Seller',
      description: 'Whole-muscle crispy Zinger fillet with crisp iceberg lettuce and signature dressing.',
      image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=600&q=80',
      fallbackType: 'burger'
    },
    {
      id: 'zinger-stacker',
      name: 'Zinger Stacker',
      price: 640,
      category: 'BURGERS',
      badge: 'Double Crunch',
      description: 'Double crispy Zinger fillets layered with jalapeno relish, cheese slice & spicy sauce.',
      image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80',
      fallbackType: 'burger'
    },
    {
      id: 'pickled-zinger',
      name: "Pickle'd Zinger Burger",
      price: 670,
      category: 'BURGERS',
      badge: 'Limited Edition',
      description: 'Signature Zinger fillet topped with tangy dill pickles, garlic sauce & cheddar slice.',
      image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80',
      fallbackType: 'burger'
    },
    {
      id: 'mighty-zinger',
      name: 'Mighty Zinger',
      price: 770,
      category: 'BURGERS',
      badge: 'Signature Heavy',
      description: 'Two spicy Zinger fillets stacked with double cheese, spicy mayo, and crisp lettuce.',
      image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=600&q=80',
      fallbackType: 'burger'
    },
    {
      id: 'kentucky-burger',
      name: 'Kentucky Burger',
      price: 660,
      category: 'BURGERS',
      badge: 'Smoky BBQ',
      description: 'Crunchy fillet paired with smoked turkey, caramelized onions, cheese & smoky BBQ glaze.',
      image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=600&q=80',
      fallbackType: 'burger'
    },

    // Chicken & Buckets
    {
      id: 'hot-crispy-3pcs',
      name: '3 Pcs Hot & Crispy Chicken',
      price: 690,
      category: 'CHICKEN & BUCKETS',
      badge: 'Golden Crunch',
      description: 'Three freshly marinated Hot & Crispy pieces fried to golden bone-in perfection.',
      image: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=600&q=80',
      fallbackType: 'wings'
    },
    {
      id: 'zinger-mega-bucket',
      name: 'Zinger Mega Bucket',
      price: 1450,
      category: 'CHICKEN & BUCKETS',
      badge: 'Save Rs. 400',
      description: '2 Zinger Burgers, 4 Pcs Hot & Crispy Chicken, 2 Regular Fries & 1.5L Drink.',
      image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=700&q=80',
      fallbackType: 'bucket'
    },
    {
      id: 'crispy-bucket-9pcs',
      name: 'Crispy Bucket (9 Pcs)',
      price: 1990,
      category: 'CHICKEN & BUCKETS',
      badge: 'Sharing Bucket',
      description: 'Nine crunchy Hot & Crispy chicken pieces with 3 signature dips for group feasting.',
      image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=700&q=80',
      fallbackType: 'bucket'
    },
    {
      id: 'family-festival-3',
      name: 'Family Festival 3',
      price: 2590,
      category: 'CHICKEN & BUCKETS',
      badge: 'Family Feast',
      description: '4 Zinger Burgers, 4 Pcs Hot & Crispy Chicken, 2 Dinner Rolls & 1.5L Cold Drink.',
      image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=700&q=80',
      fallbackType: 'bucket'
    },

    // Rolls & Wraps
    {
      id: 'twister-roll',
      name: 'Twister Roll',
      price: 440,
      category: 'ROLLS & WRAPS',
      badge: 'Classic Wrap',
      description: 'Two crispy chicken strips, diced tomatoes, crisp lettuce & pepper mayo in a toasted tortilla.',
      image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=600&q=80',
      fallbackType: 'wrap'
    },
    {
      id: 'zinger-paratha-roll',
      name: 'Zinger Paratha Roll',
      price: 490,
      category: 'ROLLS & WRAPS',
      badge: 'Pakistani Favorite',
      description: 'Flaky golden paratha wrapped around crunchy Zinger strips, onions & fiery garlic mayo.',
      image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=600&q=80',
      fallbackType: 'wrap'
    },
    {
      id: 'spicy-mayo-roll',
      name: 'Spicy Mayo Paratha Roll',
      price: 460,
      category: 'ROLLS & WRAPS',
      badge: 'Spicy Kick',
      description: 'Tender spiced chicken bites folded inside crisp layered paratha with dynamite drizzle.',
      image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=600&q=80',
      fallbackType: 'wrap'
    },
    {
      id: 'arabian-garlic-twister',
      name: 'Arabian Garlic Twister',
      price: 470,
      category: 'ROLLS & WRAPS',
      badge: 'Chef Pick',
      description: 'Crispy boneless strips wrapped with pickled cucumbers, slaw & roasted garlic toum sauce.',
      image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=600&q=80',
      fallbackType: 'wrap'
    },

    // Fries & Sides
    {
      id: 'regular-fries',
      name: 'Regular Crispy Fries',
      price: 220,
      category: 'FRIES & SIDES',
      badge: 'Golden Chips',
      description: 'Crisp on the outside, fluffy inside — salted golden potato fries served piping hot.',
      image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80',
      fallbackType: 'fries'
    },
    {
      id: 'cheesy-loaded-fries',
      name: 'Cheesy Chicken Loaded Fries',
      price: 560,
      category: 'FRIES & SIDES',
      badge: 'Loaded Crunch',
      description: 'Golden chips smothered in warm nacho cheese, crispy chicken chunks, jalapenos & mayo.',
      image: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=600&q=80',
      fallbackType: 'fries'
    },
    {
      id: 'masala-fries-bucket',
      name: 'Masala Fries Bucket',
      price: 360,
      category: 'FRIES & SIDES',
      badge: 'Chatpata Spice',
      description: 'Generous sharing bucket of seasoned fries dusted with zesty Pakistani masala.',
      image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80',
      fallbackType: 'fries'
    },
    {
      id: 'hot-wings-10',
      name: 'Hot Wings (10 Pcs)',
      price: 650,
      category: 'FRIES & SIDES',
      badge: 'Spicy Snack',
      description: 'Ten golden, fiery marinated chicken wings fried to an irresistible crunch.',
      image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=600&q=80',
      fallbackType: 'wings'
    },
    {
      id: 'crispy-nuggets-9',
      name: 'Chicken Nuggets (9 Pcs)',
      price: 520,
      category: 'FRIES & SIDES',
      badge: 'With Garlic Dip',
      description: 'Nine golden tender chicken breast nuggets paired with creamy dipping sauce.',
      image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=600&q=80',
      fallbackType: 'wings'
    },
    {
      id: 'coleslaw-dip-duo',
      name: 'Coleslaw & Garlic Mayo Dip',
      price: 180,
      category: 'FRIES & SIDES',
      badge: 'Fresh Side',
      description: 'Crisp shredded cabbage and carrot in creamy dressing alongside signature garlic mayo.',
      image: 'https://images.unsplash.com/photo-1610614819513-58e34989848b?auto=format&fit=crop&w=600&q=80',
      fallbackType: 'box'
    },

    // Combos & Drinks
    {
      id: 'crispy-duo-box',
      name: 'Crispy Box',
      price: 790,
      category: 'COMBOS & DRINKS',
      badge: 'Best Seller Box',
      description: '2 Pcs Hot & Crispy Chicken, Regular Fries, Coleslaw, Dinner Roll & Cold Drink.',
      image: 'https://images.unsplash.com/photo-1610614819513-58e34989848b?auto=format&fit=crop&w=600&q=80',
      fallbackType: 'box'
    },
    {
      id: 'xtreme-duo-box',
      name: 'Xtreme Duo Box',
      price: 1550,
      category: 'COMBOS & DRINKS',
      badge: 'Save Rs. 320',
      description: '2 Signature Zinger Burgers, 2 Pcs Chicken, 2 Regular Fries & 2 Cold Drinks.',
      image: 'https://images.unsplash.com/photo-1610614819513-58e34989848b?auto=format&fit=crop&w=700&q=80',
      fallbackType: 'box'
    },
    {
      id: 'midnight-deal-2',
      name: 'Midnight Deal 2',
      price: 690,
      category: 'COMBOS & DRINKS',
      badge: 'Late Night Combo',
      description: '1 Zinger Burger, 2 Pcs Hot & Crispy Chicken & 1 Chilled Regular Drink.',
      image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=600&q=80',
      fallbackType: 'box'
    },
    {
      id: 'chilled-pepsi-500',
      name: 'Chilled Pepsi / 7Up (500ml)',
      price: 160,
      category: 'COMBOS & DRINKS',
      badge: 'Ice Cold Drink',
      description: 'Refreshing fizzy beverage served ice-cold to pair with any burger or crispy bucket.',
      image: 'https://images.unsplash.com/photo-1581006852262-e4307cf6283a?auto=format&fit=crop&w=600&q=80',
      fallbackType: 'drink'
    },
    {
      id: 'pepsi-15l-bottle',
      name: '1.5 Litre Pepsi Family Drink',
      price: 280,
      category: 'COMBOS & DRINKS',
      badge: 'Sharing Drink',
      description: 'Chilled 1.5 litre soft drink bottle crafted for family buckets and group meals.',
      image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80',
      fallbackType: 'drink'
    },
    {
      id: 'choco-lava-cake',
      name: 'Choco Lava Molten Dessert',
      price: 390,
      category: 'COMBOS & DRINKS',
      badge: 'Warm Dessert',
      description: 'Rich baked dark chocolate sponge cake oozing with velvety warm chocolate ganache.',
      image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80',
      fallbackType: 'dessert'
    }
  ];

  const menuState = {
    activeCategory: 'ALL ITEMS',
    searchQuery: ''
  };

  function getFilteredItems() {
    const query = menuState.searchQuery.trim().toLowerCase();
    return FULL_MENU_ITEMS.filter((item) => {
      const catMatch =
        menuState.activeCategory === 'ALL ITEMS' || item.category === menuState.activeCategory;
      const searchMatch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.badge.toLowerCase().includes(query);
      return catMatch && searchMatch;
    });
  }

  function renderTabs() {
    const tabsWrap = document.getElementById('full-menu-tabs');
    if (!tabsWrap) return;

    tabsWrap.innerHTML = MENU_CATEGORIES.map((category) => {
      const isActive = menuState.activeCategory === category;
      return `
        <button
          type="button"
          data-full-cat="${category}"
          class="full-menu-tab px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wide border cursor-pointer ${
            isActive
              ? 'is-active'
              : 'bg-[#F8F7F5] text-[#18181B] border-[#E5E7EB] hover:border-[#E4002B]/40 hover:text-[#E4002B]'
          }"
        >
          ${category}
        </button>
      `;
    }).join('');
  }

  function renderCardsGrid() {
    const gridEl = document.getElementById('full-menu-grid');
    const countEl = document.getElementById('full-menu-count');
    if (!gridEl) return;

    const filtered = getFilteredItems();
    if (countEl) {
      countEl.textContent = `${filtered.length} ${filtered.length === 1 ? 'item' : 'items'} shown`;
    }

    if (filtered.length === 0) {
      gridEl.innerHTML = `
        <div class="col-span-full bg-white border border-dashed border-[#E5E7EB] rounded-2xl p-12 text-center">
          <h2 class="font-display text-2xl font-bold uppercase text-[#18181B]">No Matching Menu Items</h2>
          <p class="text-xs sm:text-sm text-neutral-500 mt-1.5">Try clearing your search or switching back to All Items.</p>
          <button
            type="button"
            id="full-menu-reset-btn"
            class="mt-4 inline-flex items-center gap-2 bg-[#E4002B] hover:bg-[#B80022] text-white font-bold px-5 py-2.5 rounded-xl text-xs uppercase tracking-wide cursor-pointer"
          >
            Show All Items
          </button>
        </div>
      `;
      return;
    }

    gridEl.innerHTML = filtered
      .map((item) => {
        const fallback = app.getFoodFallbackSvg(item.fallbackType, item.name);
        return `
          <article class="menu-item-card bg-white border border-[#E5E7EB] rounded-2xl overflow-hidden flex flex-col shadow-2xs">
            <div class="relative aspect-[4/3] bg-[#F8F7F5] overflow-hidden">
              <img
                src="${item.image}"
                alt="${item.name}"
                data-fallback-type="${item.fallbackType}"
                data-fallback-label="${item.name}"
                loading="lazy"
                onerror="this.onerror=null;this.src='${fallback}';"
                class="menu-item-img w-full h-full object-cover"
              />
              <span class="absolute top-3 left-3 bg-[#18181B]/80 backdrop-blur-xs text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg">
                ${item.badge}
              </span>
            </div>

            <div class="p-4 sm:p-5 flex-1 flex flex-col">
              <span class="text-[10px] font-extrabold uppercase tracking-wider text-[#E4002B]">
                ${item.category}
              </span>
              <h2 class="font-display text-lg sm:text-xl font-bold uppercase tracking-tight text-[#18181B] mt-0.5 leading-snug">
                ${item.name}
              </h2>
              <p class="text-xs text-neutral-600 mt-1.5 flex-1 leading-relaxed">
                ${item.description}
              </p>

              <div class="mt-4 pt-3.5 border-t border-[#E5E7EB]/80 flex items-center justify-between gap-3">
                <span class="font-display text-xl font-bold text-[#18181B] whitespace-nowrap">
                  ${app.formatRs(item.price)}
                </span>
                <button
                  type="button"
                  data-menu-add-id="${item.id}"
                  class="full-menu-add-btn inline-flex items-center justify-center gap-1.5 bg-[#E4002B] hover:bg-[#B80022] text-white font-extrabold px-4 py-2.5 rounded-xl text-[11px] uppercase tracking-wide shadow-xs transition-colors cursor-pointer shrink-0"
                >
                  + ADD TO BUCKET
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    gridEl.querySelectorAll('img[data-fallback-type]').forEach((imgEl) => {
      if (imgEl.complete && imgEl.naturalWidth === 0) {
        imgEl.src = app.getFoodFallbackSvg(imgEl.dataset.fallbackType, imgEl.dataset.fallbackLabel);
      }
    });
  }

  function renderShell() {
    const root = document.getElementById('full-menu-root');
    if (!root) return;

    root.innerHTML = `
      <!-- Filter & Search Bar -->
      <div class="bg-white border border-[#E5E7EB] rounded-2xl p-4 sm:p-5 shadow-2xs space-y-4">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div id="full-menu-tabs" class="flex flex-wrap items-center gap-2" role="tablist" aria-label="Menu Categories"></div>

          <div class="relative w-full md:w-72 shrink-0">
            <input
              id="full-menu-search"
              type="search"
              value="${menuState.searchQuery}"
              placeholder="Search burgers, rolls, chips..."
              aria-label="Search full menu items"
              class="w-full h-10 bg-[#F8F7F5] border border-[#E5E7EB] focus:border-[#E4002B] focus:bg-white rounded-xl pl-9 pr-3 text-xs sm:text-sm text-[#18181B] placeholder:text-neutral-400 outline-none transition-colors"
            />
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </div>
        </div>

        <div class="flex items-center justify-between text-xs text-neutral-500 pt-1 border-t border-[#E5E7EB]/70">
          <span id="full-menu-count" class="font-semibold"></span>
          <span>Tap Add to Bucket to update your order right away</span>
        </div>
      </div>

      <!-- Menu Cards Grid -->
      <div id="full-menu-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"></div>
    `;

    renderTabs();
    renderCardsGrid();
  }

  app.pages.menu = {
    openWithCategory(category = 'ALL ITEMS') {
      menuState.activeCategory = MENU_CATEGORIES.includes(category) ? category : 'ALL ITEMS';
      menuState.searchQuery = '';
      app.navigateTo('menu');
    },
    init() {
      app.registerItems(FULL_MENU_ITEMS);
      renderShell();

      const root = document.getElementById('full-menu-root');
      if (!root) return;

      root.addEventListener('click', (e) => {
        const tabBtn = e.target.closest('.full-menu-tab');
        if (tabBtn) {
          menuState.activeCategory = tabBtn.dataset.fullCat;
          renderTabs();
          renderCardsGrid();
          return;
        }

        if (e.target.closest('#full-menu-reset-btn')) {
          menuState.activeCategory = 'ALL ITEMS';
          menuState.searchQuery = '';
          const searchEl = document.getElementById('full-menu-search');
          if (searchEl) searchEl.value = '';
          renderTabs();
          renderCardsGrid();
          return;
        }

        const addBtn = e.target.closest('.full-menu-add-btn');
        if (addBtn) {
          const item = app.findItemById(addBtn.dataset.menuAddId);
          if (item) app.addToCart(item);
        }
      });

      root.addEventListener('input', (e) => {
        if (e.target.id === 'full-menu-search') {
          menuState.searchQuery = e.target.value;
          renderCardsGrid();
        }
      });
    },
    onEnter() {
      const searchEl = document.getElementById('full-menu-search');
      if (searchEl && searchEl.value !== menuState.searchQuery) {
        searchEl.value = menuState.searchQuery;
      }
      renderTabs();
      renderCardsGrid();
    }
  };
})(window.KFCApp);
