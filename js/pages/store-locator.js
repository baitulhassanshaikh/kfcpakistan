// Page Module: Store Locator (#view-store-locator)
(function (app) {
  const STORE_OUTLETS = [
    { id: 'khi-shahbaz', city: 'Karachi', name: 'KFC Shahbaz', serviceBadge: 'Delivery & Pickup', modes: ['delivery', 'pickup'], address: 'Plot 26-C, Khayaban-e-Shahbaz Commercial Area, DHA Phase 6, Karachi', hours: '12:00 PM - 03:00 AM', mapX: 28, mapY: 74 },
    { id: 'khi-boat-basin', city: 'Karachi', name: 'KFC Boat Basin', serviceBadge: 'Delivery & Pickup', modes: ['delivery', 'pickup'], address: 'Marine Promenade, Block 4 Clifton, Boat Basin, Karachi', hours: '12:00 PM - 03:00 AM', mapX: 16, mapY: 68 },
    { id: 'khi-fb-area', city: 'Karachi', name: 'KFC F.B Area', serviceBadge: 'Delivery & Pickup', modes: ['delivery', 'pickup'], address: 'Block 16, Main Shahrah-e-Pakistan, Federal B Area, Karachi', hours: '12:00 PM - 02:30 AM', mapX: 34, mapY: 42 },
    { id: 'khi-n-nazimabad', city: 'Karachi', name: 'KFC N.Nazimabad', serviceBadge: 'Pickup', modes: ['pickup'], address: 'Block H, Main Shahrah-e-Sher Shah Suri, North Nazimabad, Karachi', hours: '12:00 PM - 02:00 AM', mapX: 20, mapY: 32 },
    { id: 'lhr-gulberg', city: 'Lahore', name: 'KFC MM Alam Road', serviceBadge: 'Delivery & Pickup', modes: ['delivery', 'pickup'], address: '18-C MM Alam Road, Gulberg III, Lahore', hours: '12:00 PM - 03:00 AM', mapX: 64, mapY: 34 },
    { id: 'lhr-dha', city: 'Lahore', name: 'KFC DHA Y-Block', serviceBadge: 'Delivery & Pickup', modes: ['delivery', 'pickup'], address: 'Commercial Sector Y, DHA Phase 3, Lahore', hours: '12:00 PM - 03:00 AM', mapX: 74, mapY: 46 },
    { id: 'isb-f7', city: 'Islamabad', name: 'KFC Jinnah Super F-7', serviceBadge: 'Delivery & Pickup', modes: ['delivery', 'pickup'], address: 'Plot 14, Markaz F-7, Jinnah Super Market, Islamabad', hours: '12:00 PM - 02:00 AM', mapX: 56, mapY: 18 },
    { id: 'isb-f10', city: 'Islamabad', name: 'KFC F-10 Markaz', serviceBadge: 'Pickup', modes: ['pickup'], address: 'Main Double Road, F-10 Markaz, Islamabad', hours: '12:00 PM - 02:00 AM', mapX: 46, mapY: 22 },
    { id: 'rwp-saddar', city: 'Rawalpindi', name: 'KFC Saddar Bank Road', serviceBadge: 'Delivery & Pickup', modes: ['delivery', 'pickup'], address: 'Bank Road, Saddar Cantt, Rawalpindi', hours: '12:00 PM - 02:00 AM', mapX: 68, mapY: 20 },
    { id: 'hyd-auto', city: 'Hyderabad', name: 'KFC Autobahn Road', serviceBadge: 'Delivery & Pickup', modes: ['delivery', 'pickup'], address: 'Autobahn Road, Latifabad Unit 2, Hyderabad', hours: '12:00 PM - 02:00 AM', mapX: 44, mapY: 64 },
    { id: 'fsd-kohinoor', city: 'Faisalabad', name: 'KFC Kohinoor City', serviceBadge: 'Delivery & Pickup', modes: ['delivery', 'pickup'], address: 'Jaranwala Road, Kohinoor One Plaza, Faisalabad', hours: '12:00 PM - 02:00 AM', mapX: 55, mapY: 48 },
    { id: 'mux-gulgasht', city: 'Multan', name: 'KFC Gulgasht Colony', serviceBadge: 'Pickup', modes: ['pickup'], address: 'Main Bosan Road, Gulgasht Colony, Multan', hours: '12:00 PM - 02:00 AM', mapX: 82, mapY: 62 }
  ];

  const locatorState = {
    filterCity: 'All',
    modeFilter: 'all',
    searchQuery: '',
    selectedStoreId: 'khi-shahbaz'
  };

  function getFilteredStores() {
    const q = locatorState.searchQuery.trim().toLowerCase();
    return STORE_OUTLETS.filter((store) => {
      const matchesCity = locatorState.filterCity === 'All' || store.city === locatorState.filterCity;
      const matchesMode = locatorState.modeFilter === 'all' || store.modes.includes(locatorState.modeFilter);
      const matchesQuery =
        !q ||
        store.name.toLowerCase().includes(q) ||
        store.address.toLowerCase().includes(q) ||
        store.city.toLowerCase().includes(q);
      return matchesCity && matchesMode && matchesQuery;
    });
  }

  function render({ scrollSelectedCard = false } = {}) {
    const listEl = document.getElementById('store-cards-list');
    const pinsEl = document.getElementById('store-map-pins');
    const selectedCardEl = document.getElementById('selected-store-card');
    const countEl = document.getElementById('store-results-count');
    const scopeBadge = document.getElementById('map-scope-badge');
    if (!listEl || !pinsEl || !selectedCardEl) return;

    const outlets = getFilteredStores();
    if (outlets.length > 0 && !outlets.some((o) => o.id === locatorState.selectedStoreId)) {
      locatorState.selectedStoreId = outlets[0].id;
    }

    document.querySelectorAll('.store-mode-btn').forEach((btn) => {
      const active = btn.dataset.storeMode === locatorState.modeFilter;
      btn.className = active
        ? 'store-mode-btn py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wide cursor-pointer bg-[#E4002B] text-white shadow-xs transition-all'
        : 'store-mode-btn py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wide cursor-pointer text-neutral-600 hover:text-[#18181B] transition-all';
    });

    countEl.textContent = `Showing ${outlets.length} ${outlets.length === 1 ? 'outlet' : 'outlets'}`;
    scopeBadge.textContent = locatorState.filterCity === 'All'
      ? `${outlets.length} outlets across Pakistan`
      : `${outlets.length} outlets in ${locatorState.filterCity}`;

    if (outlets.length === 0) {
      listEl.innerHTML = `
        <div class="text-center py-10 px-4 bg-[#F8F7F5] border border-[#E5E7EB] rounded-2xl">
          <i data-lucide="map-pin-off" class="w-8 h-8 text-neutral-400 mx-auto mb-2"></i>
          <p class="font-display text-base font-bold uppercase text-[#18181B]">No matching outlets</p>
          <p class="text-xs text-neutral-500 mt-1">Try another search term or click Reset Filters.</p>
        </div>
      `;
      pinsEl.innerHTML = '';
      selectedCardEl.innerHTML = `<p class="text-xs text-neutral-500 text-center">No store selected. Clear your filters to view outlets on the map.</p>`;
      if (window.lucide) window.lucide.createIcons();
      return;
    }

    listEl.innerHTML = outlets.map((store) => {
      const isFocused = store.id === locatorState.selectedStoreId;
      const isHeaderActive = app.state.activeStoreId === store.id;
      const badgeColor = store.serviceBadge === 'Delivery & Pickup' ? 'bg-[#FFF1F3] text-[#E4002B]' : 'bg-amber-50 text-amber-800';

      return `
        <article data-store-card-id="${store.id}" class="store-list-card p-4 rounded-2xl border cursor-pointer ${
          isFocused ? 'bg-[#FFF9FA] border-[#E4002B] ring-2 ring-[#E4002B]/15 shadow-xs' : 'bg-[#F8F7F5] hover:bg-white border-[#E5E7EB]'
        }">
          <div class="flex items-start justify-between gap-2">
            <div>
              <div class="flex flex-wrap items-center gap-1.5">
                <h3 class="font-display text-lg font-bold uppercase text-[#18181B] leading-tight">${store.name}</h3>
                <span class="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md ${badgeColor}">${store.serviceBadge}</span>
              </div>
              <p class="text-[11px] font-bold uppercase tracking-wider text-neutral-500 mt-0.5">${store.city}</p>
            </div>
            ${isHeaderActive ? '<span class="text-[10px] font-extrabold uppercase bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full shrink-0">Active</span>' : ''}
          </div>
          <p class="text-xs text-neutral-600 mt-2 leading-relaxed">${store.address}</p>
          <div class="mt-3 pt-3 border-t border-[#E5E7EB] flex flex-wrap items-center justify-between gap-2">
            <span class="text-[11px] font-semibold text-emerald-700 inline-flex items-center gap-1">
              <i data-lucide="clock" class="w-3.5 h-3.5"></i> ${store.hours}
            </span>
            <button type="button" data-select-store-id="${store.id}" class="select-store-btn px-3.5 py-1.5 rounded-xl text-[11px] font-bold uppercase tracking-wide transition-colors cursor-pointer ${
              isHeaderActive ? 'bg-emerald-600 text-white' : 'bg-[#E4002B] hover:bg-[#B80022] text-white'
            }">
              ${isHeaderActive ? '✓ Selected Store' : 'Select Store'}
            </button>
          </div>
        </article>
      `;
    }).join('');

    pinsEl.innerHTML = outlets.map((store) => {
      const isFocused = store.id === locatorState.selectedStoreId;
      return `
        <button type="button" data-map-store-id="${store.id}" aria-label="${store.name}, ${store.city}" style="left: ${store.mapX}%; top: ${store.mapY}%;" class="map-pin-btn absolute -translate-x-1/2 -translate-y-full group focus:outline-none cursor-pointer ${
          isFocused ? 'z-30' : 'z-10 hover:z-20'
        }">
          ${isFocused ? '<span class="map-pin-pulse absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#E4002B]/40 pointer-events-none"></span>' : ''}
          <div class="relative flex flex-col items-center">
            <span class="mb-1 px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-tight whitespace-nowrap max-w-[92px] sm:max-w-none truncate shadow-sm border transition-all ${
              isFocused ? 'bg-[#18181B] text-white border-[#18181B] scale-105' : 'bg-white/95 text-[#18181B] border-[#E5E7EB] group-hover:border-[#E4002B]'
            }">
              ${store.name.replace(/^KFC\s+/, '')}
            </span>
            <span class="w-7 h-7 rounded-full flex items-center justify-center shadow-md border-2 border-white transition-transform ${
              isFocused ? 'bg-[#E4002B] text-white scale-115' : 'bg-white text-[#E4002B] group-hover:scale-110'
            }">
              <i data-lucide="map-pin" class="w-4 h-4"></i>
            </span>
          </div>
        </button>
      `;
    }).join('');

    const activeOutlet = outlets.find((s) => s.id === locatorState.selectedStoreId) || outlets[0];
    const isHeaderActive = app.state.activeStoreId === activeOutlet.id;
    selectedCardEl.innerHTML = `
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="min-w-0">
          <div class="flex flex-wrap items-center gap-2">
            <span class="text-[10px] font-extrabold uppercase tracking-wider bg-[#E4002B] text-white px-2 py-0.5 rounded">Selected Pin</span>
            <span class="text-xs font-bold text-neutral-500">${activeOutlet.city} • ${activeOutlet.serviceBadge}</span>
          </div>
          <h3 class="font-display text-xl font-bold uppercase text-[#18181B] mt-1">${activeOutlet.name}</h3>
          <p class="text-xs text-neutral-600 mt-0.5">${activeOutlet.address}</p>
          <p class="text-[11px] font-semibold text-emerald-700 mt-1 inline-flex items-center gap-1">
            <i data-lucide="clock" class="w-3.5 h-3.5"></i> Open: ${activeOutlet.hours}
          </p>
        </div>
        <button type="button" data-select-store-id="${activeOutlet.id}" class="select-store-btn px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wide shadow-xs transition-colors cursor-pointer shrink-0 ${
          isHeaderActive ? 'bg-emerald-600 text-white' : 'bg-[#E4002B] hover:bg-[#B80022] text-white'
        }">
          ${isHeaderActive ? '✓ Active Outlet' : 'Select Store'}
        </button>
      </div>
    `;

    if (scrollSelectedCard) {
      listEl.querySelector(`[data-store-card-id="${locatorState.selectedStoreId}"]`)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
    if (window.lucide) window.lucide.createIcons();
  }

  function applySelectedStore(storeId) {
    const store = STORE_OUTLETS.find((s) => s.id === storeId);
    if (!store) return;

    locatorState.selectedStoreId = store.id;
    app.state.activeStoreId = store.id;
    app.state.city = store.city;
    app.state.pickupStoreName = store.name;
    app.state.fulfillment = store.modes.includes(app.state.fulfillment) ? app.state.fulfillment : store.modes[0];

    app.updateLocationUI();
    app.renderCart();
    render();
    app.showToast(`Active store set to ${store.name} (${app.state.fulfillment.toUpperCase()})`);
  }

  app.pages['store-locator'] = {
    init() {
      document.getElementById('store-search-input')?.addEventListener('input', (e) => {
        locatorState.searchQuery = e.target.value;
        render();
      });

      document.getElementById('store-city-select')?.addEventListener('change', (e) => {
        locatorState.filterCity = e.target.value;
        render();
      });

      document.querySelectorAll('.store-mode-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          locatorState.modeFilter = btn.dataset.storeMode;
          render();
        });
      });

      document.getElementById('store-reset-btn')?.addEventListener('click', () => {
        locatorState.filterCity = 'All';
        locatorState.modeFilter = 'all';
        locatorState.searchQuery = '';
        const searchEl = document.getElementById('store-search-input');
        const cityEl = document.getElementById('store-city-select');
        if (searchEl) searchEl.value = '';
        if (cityEl) cityEl.value = 'All';
        render();
      });

      document.getElementById('store-cards-list')?.addEventListener('click', (e) => {
        const selectBtn = e.target.closest('.select-store-btn');
        if (selectBtn) {
          applySelectedStore(selectBtn.dataset.selectStoreId);
          return;
        }
        const card = e.target.closest('.store-list-card');
        if (card) {
          locatorState.selectedStoreId = card.dataset.storeCardId;
          render();
        }
      });

      document.getElementById('store-map-pins')?.addEventListener('click', (e) => {
        const pinBtn = e.target.closest('.map-pin-btn');
        if (!pinBtn) return;
        locatorState.selectedStoreId = pinBtn.dataset.mapStoreId;
        render({ scrollSelectedCard: true });
      });

      document.getElementById('selected-store-card')?.addEventListener('click', (e) => {
        const selectBtn = e.target.closest('.select-store-btn');
        if (selectBtn) applySelectedStore(selectBtn.dataset.selectStoreId);
      });
    },
    onEnter() {
      render();
    }
  };
})(window.KFCApp);
