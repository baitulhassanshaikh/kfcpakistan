// Page Module: Track Order (#view-track-order)
(function (app) {
  const SAMPLE_ORDERS = {
    'KFC-48219': {
      code: 'KFC-48219',
      stageIndex: 2,
      eta: '14 mins away',
      branch: 'KFC Shahbaz, DHA Phase 6',
      mode: 'Delivery',
      items: [
        { name: 'Zinger Mega Bucket', qty: 1, price: 1450 },
        { name: 'Hot Wings (10 Pcs)', qty: 1, price: 650 }
      ]
    },
    'KFC-10492': {
      code: 'KFC-10492',
      stageIndex: 1,
      eta: '22–28 mins',
      branch: 'KFC MM Alam Road, Gulberg III',
      mode: 'Delivery',
      items: [
        { name: 'Xtreme Duo Box', qty: 1, price: 1550 }
      ]
    },
    'KFC-77901': {
      code: 'KFC-77901',
      stageIndex: 3,
      eta: 'Delivered at 03:18 PM',
      branch: 'KFC Jinnah Super F-7',
      mode: 'Pickup',
      items: [
        { name: 'Mighty Zinger', qty: 2, price: 770 },
        { name: 'Krunch Burger', qty: 1, price: 310 }
      ]
    }
  };

  const STEPS = [
    { label: 'Order Placed', icon: 'check-circle-2', desc: 'Received by your nearest KFC branch' },
    { label: 'Kitchen Preparing', icon: 'flame', desc: 'Hand-breaded & frying fresh to order' },
    { label: 'Out for Delivery', icon: 'bike', desc: 'Rider en route with thermal bag' },
    { label: 'Delivered', icon: 'package-check', desc: 'Hot & crispy at your doorstep' }
  ];

  const trackState = {
    activeCode: 'KFC-48219',
    stageIndex: 2
  };

  function getActiveOrderRecord() {
    if (app.state.lastOrderId && trackState.activeCode === app.state.lastOrderId) {
      return {
        code: app.state.lastOrderId,
        stageIndex: trackState.stageIndex,
        eta: app.state.fulfillment === 'delivery'
          ? app.CITY_CONFIG[app.state.city].deliveryEta
          : app.CITY_CONFIG[app.state.city].pickupEta,
        branch: app.state.pickupStoreName || `KFC ${app.state.city} Flagship`,
        mode: app.state.fulfillment === 'delivery' ? 'Delivery' : 'Pickup',
        items: app.state.lastOrderedItems.length
          ? app.state.lastOrderedItems.map((i) => ({ name: i.name, qty: i.qty, price: i.unitPrice }))
          : [{ name: 'Demo Storefront Order', qty: 1, price: 780 }]
      };
    }

    if (SAMPLE_ORDERS[trackState.activeCode]) {
      return SAMPLE_ORDERS[trackState.activeCode];
    }

    return {
      code: trackState.activeCode,
      stageIndex: trackState.stageIndex,
      eta: app.CITY_CONFIG[app.state.city].deliveryEta,
      branch: `KFC ${app.state.city} Central`,
      mode: 'Delivery',
      items: [
        { name: 'Zinger Burger', qty: 2, price: 590 },
        { name: 'Twister Roll', qty: 1, price: 440 }
      ]
    };
  }

  function render() {
    const root = document.getElementById('track-order-root');
    if (!root) return;

    const order = getActiveOrderRecord();
    const progressPct = Math.round(((order.stageIndex + 1) / STEPS.length) * 100);
    const itemsTotal = order.items.reduce((s, it) => s + it.price * it.qty, 0);

    root.innerHTML = `
      <!-- Order Lookup Card -->
      <div class="bg-white border border-[#E5E7EB] rounded-2xl p-5 shadow-2xs space-y-4">
        <form id="track-lookup-form" class="flex flex-col sm:flex-row gap-3">
          <div class="relative flex-1">
            <i data-lucide="search" class="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"></i>
            <input
              id="track-order-input"
              type="text"
              value="${order.code}"
              placeholder="Enter Order ID (e.g. KFC-48219)"
              class="w-full pl-10 pr-4 py-3 text-sm font-semibold bg-[#F8F7F5] border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#E4002B]/20 focus:border-[#E4002B]"
            />
          </div>
          <button type="submit" class="bg-[#E4002B] hover:bg-[#B80022] text-white font-bold px-6 py-3 rounded-xl text-xs sm:text-sm uppercase tracking-wide transition-colors cursor-pointer shrink-0">
            Track Order
          </button>
        </form>

        <div class="flex flex-wrap items-center gap-2 text-xs">
          <span class="text-neutral-500 font-semibold">Sample Active Orders:</span>
          ${Object.values(SAMPLE_ORDERS).map((s) => `
            <button
              type="button"
              data-sample-order="${s.code}"
              class="track-sample-btn px-3 py-1.5 rounded-lg border font-bold transition-colors cursor-pointer ${
                order.code === s.code ? 'bg-[#FFF1F3] border-[#E4002B] text-[#E4002B]' : 'bg-[#F8F7F5] border-[#E5E7EB] text-[#18181B] hover:border-[#E4002B]/50'
              }"
            >
              #${s.code} (${STEPS[s.stageIndex].label})
            </button>
          `).join('')}
        </div>
      </div>

      <!-- Active Order Tracker & Ordered Items Summary -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div class="lg:col-span-8 bg-white border border-[#E5E7EB] rounded-2xl p-5 sm:p-6 shadow-2xs space-y-6">
          <div class="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E5E7EB]">
            <div>
              <span class="text-[11px] font-bold uppercase tracking-wider text-neutral-500">Order Reference • ${order.mode}</span>
              <h2 class="font-display text-3xl font-bold text-[#18181B]">#${order.code}</h2>
              <p class="text-xs text-neutral-600 mt-1">${order.branch}</p>
            </div>
            <div class="text-left sm:text-right">
              <span class="inline-flex items-center gap-1.5 bg-[#FFF1F3] text-[#E4002B] text-xs font-extrabold uppercase px-3 py-1.5 rounded-full">
                <span class="w-2 h-2 rounded-full bg-[#E4002B] animate-pulse"></span>
                ${STEPS[order.stageIndex].label}
              </span>
              <p class="text-xs font-bold text-emerald-700 mt-2">Estimated Arrival: ${order.eta}</p>
            </div>
          </div>

          <!-- Progress Bar -->
          <div>
            <div class="h-2.5 w-full rounded-full bg-[#F4F4F6] overflow-hidden">
              <div class="track-progress-bar h-full rounded-full bg-[#E4002B]" style="width: ${progressPct}%;"></div>
            </div>
          </div>

          <!-- 4-Step Progress Cards -->
          <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3.5">
            ${STEPS.map((step, idx) => {
              const isDone = idx <= order.stageIndex;
              const isCurrent = idx === order.stageIndex;
              return `
                <div class="track-step-card p-4 rounded-2xl border ${
                  isCurrent ? 'is-current border-[#E4002B] bg-[#FFF5F6]' : isDone ? 'border-emerald-200 bg-emerald-50/70' : 'border-[#E5E7EB] bg-[#F8F7F5] opacity-65'
                }">
                  <div class="w-9 h-9 rounded-xl flex items-center justify-center mb-3 ${
                    isCurrent ? 'bg-[#E4002B] text-white' : isDone ? 'bg-emerald-600 text-white' : 'bg-white text-neutral-400 border border-[#E5E7EB]'
                  }">
                    <i data-lucide="${step.icon}" class="w-4 h-4"></i>
                  </div>
                  <p class="text-xs font-extrabold uppercase text-[#18181B]">${step.label}</p>
                  <p class="text-[11px] text-neutral-600 mt-1 leading-relaxed">${step.desc}</p>
                </div>
              `;
            }).join('')}
          </div>

          <div class="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E7EB]">
            <span class="text-xs text-neutral-500">Demo prototype status simulation</span>
            <button type="button" id="track-advance-stage-btn" class="text-xs font-bold uppercase text-[#E4002B] hover:text-[#B80022] cursor-pointer">
              Simulate Next Step →
            </button>
          </div>
        </div>

        <!-- Ordered Items Summary -->
        <aside class="lg:col-span-4 bg-white border border-[#E5E7EB] rounded-2xl p-5 shadow-2xs space-y-4">
          <h3 class="font-display text-xl font-bold uppercase text-[#18181B] pb-3 border-b border-[#E5E7EB]">
            Ordered Items Summary
          </h3>
          <div class="space-y-3">
            ${order.items.map((it) => `
              <div class="flex items-start justify-between gap-2 text-sm">
                <div>
                  <p class="font-bold text-[#18181B]">${it.qty}× ${it.name}</p>
                </div>
                <span class="font-display font-bold text-[#18181B] shrink-0">${app.formatRs(it.price * it.qty)}</span>
              </div>
            `).join('')}
          </div>
          <div class="pt-3 border-t border-[#E5E7EB] flex items-baseline justify-between">
            <span class="text-sm font-bold text-neutral-600">Total Amount</span>
            <span class="font-display text-2xl font-bold text-[#E4002B]">${app.formatRs(itemsTotal)}</span>
          </div>
          <button type="button" data-view-target="contact" class="w-full bg-[#F4F4F6] hover:bg-[#E5E7EB] border border-[#E5E7EB] text-[#18181B] font-bold py-2.5 rounded-xl text-xs uppercase tracking-wide transition-colors cursor-pointer">
            Need Help With This Order?
          </button>
        </aside>
      </div>
    `;

    if (window.lucide) window.lucide.createIcons();
  }

  app.pages['track-order'] = {
    init() {
      const root = document.getElementById('track-order-root');
      if (!root) return;

      root.addEventListener('submit', (e) => {
        if (e.target.id !== 'track-lookup-form') return;
        e.preventDefault();
        const raw = document.getElementById('track-order-input').value.trim().replace(/^#/, '').toUpperCase();
        if (!raw) return;
        trackState.activeCode = raw;
        trackState.stageIndex = SAMPLE_ORDERS[raw] ? SAMPLE_ORDERS[raw].stageIndex : raw.length % STEPS.length;
        render();
        app.showToast(`Loaded status for #${raw}`);
      });

      root.addEventListener('click', (e) => {
        const sampleBtn = e.target.closest('.track-sample-btn');
        if (sampleBtn) {
          const code = sampleBtn.dataset.sampleOrder;
          trackState.activeCode = code;
          trackState.stageIndex = SAMPLE_ORDERS[code].stageIndex;
          render();
          return;
        }

        if (e.target.closest('#track-advance-stage-btn')) {
          trackState.stageIndex = (trackState.stageIndex + 1) % STEPS.length;
          if (SAMPLE_ORDERS[trackState.activeCode]) {
            SAMPLE_ORDERS[trackState.activeCode].stageIndex = trackState.stageIndex;
          }
          render();
        }
      });
    },
    onEnter() {
      if (app.state.lastOrderId) {
        trackState.activeCode = app.state.lastOrderId;
        trackState.stageIndex = 1;
      }
      render();
    }
  };
})(window.KFCApp);
