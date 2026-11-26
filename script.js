// KFC Pakistan — Core Storefront Shell & Modular View Router

const CITY_CONFIG = {
  Karachi: {
    lat: 24.8607,
    lng: 67.0011,
    deliveryEta: '25–35 mins',
    pickupEta: '15–20 mins Pickup',
    promo: 'Karachi Hot Deal: Free Delivery on orders over Rs. 1,500'
  },
  Lahore: {
    lat: 31.5204,
    lng: 74.3587,
    deliveryEta: '30–40 mins',
    pickupEta: '15–20 mins Pickup',
    promo: 'Lahore Special: Midnight Deals available till 3:00 AM'
  },
  Islamabad: {
    lat: 33.6844,
    lng: 73.0479,
    deliveryEta: '25–35 mins',
    pickupEta: '12–18 mins Pickup',
    promo: 'Islamabad Express: Hot & Crispy delivery across all sectors'
  },
  Rawalpindi: {
    lat: 33.5651,
    lng: 73.0169,
    deliveryEta: '30–40 mins',
    pickupEta: '15–20 mins Pickup',
    promo: 'Pindi Crunch: Save Rs. 400 on Zinger Mega Bucket today'
  },
  Hyderabad: {
    lat: 25.3960,
    lng: 68.3578,
    deliveryEta: '25–35 mins',
    pickupEta: '15 mins Pickup',
    promo: 'Hyderabad Deal: Free Delivery on orders over Rs. 1,500'
  },
  Faisalabad: {
    lat: 31.4504,
    lng: 73.1350,
    deliveryEta: '30–40 mins',
    pickupEta: '15–20 mins Pickup',
    promo: 'Faisalabad Feast: Family Festival 3 starting at Rs. 2,590'
  },
  Multan: {
    lat: 30.1575,
    lng: 71.5249,
    deliveryEta: '25–35 mins',
    pickupEta: '15 mins Pickup',
    promo: 'Multan Hot Offer: Krunch Burger Everyday Value at Rs. 310'
  }
};

const DRINKS = ['Pepsi', '7Up', 'Mirinda', 'Mountain Dew'];
const SPICE_OPTIONS = ['Original Recipe', 'Hot & Crispy', 'Extra Spicy'];
const ADDONS = [
  { id: 'fries', name: 'Regular Fries', price: 190 },
  { id: 'coleslaw', name: 'Coleslaw', price: 120 },
  { id: 'cheese', name: 'Extra Cheese Slice', price: 90 }
];

const state = {
  city: 'Karachi',
  fulfillment: 'delivery',
  activeStoreId: null,
  pickupStoreName: null,
  activeView: 'home',
  user: null,
  cart: [],
  customizingItem: null,
  customDrink: 'Pepsi',
  customSpice: 'Hot & Crispy',
  customAddons: new Set(),
  customQty: 1,
  orderPlaced: false,
  lastOrderId: null,
  lastOrderedItems: []
};

const itemRegistry = new Map();
const pageModules = {};

function registerItems(list) {
  list.forEach((item) => {
    if (item && item.id) itemRegistry.set(item.id, item);
  });
}

function findItemById(id) {
  return itemRegistry.get(id) || null;
}

function formatRs(amount) {
  return `Rs. ${Number(amount).toLocaleString('en-PK')}`;
}

function getBucketLogoFallbackSvg() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
    <rect width="64" height="64" rx="12" fill="#FFFFFF"/>
    <polygon points="12,14 52,14 46,54 18,54" fill="#E4002B"/>
    <rect x="24" y="14" width="6" height="40" fill="#FFFFFF"/>
    <rect x="34" y="14" width="6" height="40" fill="#FFFFFF"/>
    <ellipse cx="32" cy="14" rx="20" ry="4" fill="#18181B"/>
    <text x="32" y="40" text-anchor="middle" fill="#18181B" font-family="sans-serif" font-size="11" font-weight="900">KFC</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function getFoodFallbackSvg(type, label) {
  const iconMap = {
    burger: `<circle cx="150" cy="92" r="46" fill="#F59E0B"/><rect x="96" y="92" width="108" height="16" rx="8" fill="#10B981"/><rect x="94" y="109" width="112" height="20" rx="6" fill="#B45309"/><rect x="98" y="131" width="104" height="18" rx="9" fill="#F59E0B"/>`,
    wrap: `<rect x="115" y="54" width="70" height="96" rx="22" transform="rotate(14 150 102)" fill="#FDE68A" stroke="#D97706" stroke-width="3"/><rect x="122" y="64" width="56" height="28" rx="10" transform="rotate(14 150 102)" fill="#E4002B"/>`,
    wings: `<ellipse cx="122" cy="98" rx="34" ry="22" transform="rotate(-20 122 98)" fill="#D97706"/><ellipse cx="172" cy="104" rx="34" ry="22" transform="rotate(18 172 104)" fill="#F59E0B"/><circle cx="148" cy="80" r="14" fill="#B45309"/>`,
    fries: `<polygon points="116,90 184,90 174,154 126,154" fill="#E4002B"/><rect x="124" y="54" width="10" height="44" rx="4" fill="#F59E0B"/><rect x="139" y="46" width="10" height="52" rx="4" fill="#FBBF24"/><rect x="154" y="50" width="10" height="48" rx="4" fill="#F59E0B"/><rect x="168" y="58" width="9" height="40" rx="4" fill="#FBBF24"/><rect x="134" y="110" width="32" height="18" rx="3" fill="#FFFFFF"/>`,
    drink: `<path d="M150,48 L158,34 L168,32" fill="none" stroke="#18181B" stroke-width="4" stroke-linecap="round"/><polygon points="122,58 178,58 170,152 130,152" fill="#FFFFFF" stroke="#E5E7EB" stroke-width="2"/><polygon points="125,84 175,84 172,126 128,126" fill="#E4002B"/><rect x="118" y="52" width="64" height="10" rx="4" fill="#18181B"/>`,
    dessert: `<ellipse cx="150" cy="128" rx="54" ry="22" fill="#E5E7EB"/><path d="M112,122 C112,86 188,86 188,122 Z" fill="#451A03"/><circle cx="150" cy="96" r="16" fill="#78350F"/><circle cx="150" cy="76" r="6" fill="#E4002B"/>`,
    box: `<rect x="92" y="70" width="116" height="76" rx="12" fill="#E4002B"/><rect x="92" y="70" width="116" height="22" rx="8" fill="#FFFFFF" stroke="#E4002B" stroke-width="2"/><rect x="108" y="70" width="18" height="76" fill="#FFFFFF" opacity="0.25"/><rect x="174" y="70" width="18" height="76" fill="#FFFFFF" opacity="0.25"/>`,
    bucket: `<polygon points="104,68 196,68 182,148 118,148" fill="#E4002B"/><rect x="132" y="68" width="12" height="80" fill="#FFFFFF"/><rect x="156" y="68" width="12" height="80" fill="#FFFFFF"/><ellipse cx="150" cy="66" rx="46" ry="12" fill="#F59E0B"/>`,
    tee: `<path d="M98,64 L124,52 Q150,66 176,52 L202,64 L216,92 L192,102 L186,84 L186,152 L114,152 L114,84 L108,102 L84,92 Z" fill="#FFFFFF" stroke="#E4002B" stroke-width="3"/><rect x="134" y="76" width="8" height="62" fill="#E4002B"/><rect x="146" y="76" width="8" height="62" fill="#18181B"/><rect x="158" y="76" width="8" height="62" fill="#E4002B"/>`,
    hoodie: `<path d="M96,66 L124,52 Q150,40 176,52 L204,66 L218,106 L192,114 L186,90 L186,154 L114,154 L114,90 L108,114 L82,106 Z" fill="#18181B" stroke="#E4002B" stroke-width="3"/><rect x="128" y="90" width="44" height="26" rx="6" fill="#E4002B"/>`,
    mug: `<rect x="106" y="68" width="76" height="82" rx="10" fill="#E4002B"/><rect x="124" y="68" width="12" height="82" fill="#FFFFFF"/><rect x="152" y="68" width="12" height="82" fill="#FFFFFF"/><path d="M182,84 H200 A14,14 0 0 1 200,130 H182" fill="none" stroke="#18181B" stroke-width="8" stroke-linecap="round"/>`,
    tumbler: `<polygon points="124,54 176,54 168,150 132,150" fill="#E4002B"/><rect x="120" y="46" width="60" height="10" rx="4" fill="#18181B"/><rect x="144" y="54" width="12" height="96" fill="#FFFFFF"/>`,
    cap: `<path d="M94,116 C94,76 122,62 150,62 C178,62 206,76 206,116 Z" fill="#E4002B"/><path d="M88,116 L222,120 C226,132 204,138 150,134 L88,124 Z" fill="#18181B"/><circle cx="150" cy="94" r="14" fill="#FFFFFF"/>`,
    tote: `<path d="M126,74 C126,48 174,48 174,74" fill="none" stroke="#E4002B" stroke-width="7"/><rect x="106" y="74" width="88" height="80" rx="8" fill="#FFFFFF" stroke="#18181B" stroke-width="3"/><rect x="122" y="96" width="56" height="34" rx="4" fill="#E4002B"/>`
  };
  const safeLabel = String(label || 'KFC Pakistan').replace(/[<>&"']/g, '');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200">
    <rect width="300" height="200" fill="#FFF7F5"/>
    <rect x="0" y="0" width="8" height="200" fill="#E4002B"/>
    <rect x="292" y="0" width="8" height="200" fill="#E4002B"/>
    ${iconMap[type] || iconMap.bucket}
    <text x="150" y="180" text-anchor="middle" fill="#18181B" font-family="sans-serif" font-size="13" font-weight="800">${safeLabel}</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById('toast');
  const msgEl = document.getElementById('toast-message');
  if (!toast || !msgEl) return;
  msgEl.textContent = message;
  toast.classList.remove('opacity-0', 'translate-y-3');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-3');
  }, 2400);
}

const CITY_PICKUP_OUTLETS = {
  Karachi: ['Shahbaz Commercial', 'Boat Basin', 'Tariq Road'],
  Lahore: ['Gulberg III', 'MM Alam Road', 'DHA Phase 5'],
  Islamabad: ['F-7 Markaz', 'Blue Area', 'G-11 Markaz'],
  Rawalpindi: ['Saddar Mall Road', 'Bahria Town Phase 4'],
  Hyderabad: ['Auto Bhan Road', 'Latifabad Unit 7', 'Qasimabad'],
  Faisalabad: ['Kohinoor City', 'D Ground'],
  Multan: ['Bosan Road', 'Gulgasht Colony']
};

let mobilePickupOpen = false;

function renderMobilePickupDrop() {
  const dropEl = document.getElementById('mobile-pickup-drop');
  const toggleBtn = document.getElementById('mobile-pickup-toggle-btn');
  const chevron = document.getElementById('mobile-pickup-chevron');
  const citySpan = document.getElementById('mobile-pickup-city');
  const storeSpan = document.getElementById('mobile-pickup-store-label');
  const optionsEl = document.getElementById('mobile-pickup-options');

  const isPickup = state.fulfillment === 'pickup';
  const shouldShow = isPickup && mobilePickupOpen;

  if (toggleBtn) {
    toggleBtn.setAttribute('aria-expanded', String(shouldShow));
  }
  if (chevron) {
    chevron.style.transform = shouldShow ? 'rotate(180deg)' : 'rotate(0deg)';
  }
  if (!dropEl) return;

  dropEl.classList.toggle('hidden', !shouldShow);
  if (!shouldShow) return;

  if (citySpan) citySpan.textContent = state.city;
  if (storeSpan) {
    storeSpan.textContent = state.pickupStoreName
      ? ` • ${state.pickupStoreName.replace(/^KFC\s+/, '')}`
      : ' (Select nearby outlet)';
  }

  const outlets = CITY_PICKUP_OUTLETS[state.city] || CITY_PICKUP_OUTLETS.Karachi;
  if (optionsEl) {
    optionsEl.innerHTML = outlets
      .map((outlet) => {
        const fullName = `KFC ${outlet}`;
        const selected = state.pickupStoreName === fullName;
        return `
          <button
            type="button"
            data-pickup-outlet="${outlet}"
            class="mobile-pickup-chip ${selected ? 'is-selected' : ''}"
          >
            ${outlet}
          </button>
        `;
      })
      .join('');
  }
}

function updateLocationUI() {
  const cfg = CITY_CONFIG[state.city] || CITY_CONFIG.Karachi;
  const etaText = state.fulfillment === 'delivery' ? cfg.deliveryEta : cfg.pickupEta;

  const cityLabel = document.getElementById('detected-city-label');
  if (cityLabel) cityLabel.textContent = state.city;
  const cityLabelMobile = document.getElementById('detected-city-label-mobile');
  if (cityLabelMobile) cityLabelMobile.textContent = state.city;
  const liveEta = document.getElementById('live-eta');
  if (liveEta) liveEta.textContent = etaText;
  const liveEtaMobile = document.getElementById('live-eta-mobile');
  if (liveEtaMobile) liveEtaMobile.textContent = etaText;

  const modeLabel = state.fulfillment === 'delivery' ? 'Delivery' : 'Pickup';
  const pickupSuffix = state.fulfillment === 'pickup' && state.pickupStoreName
    ? ` (${state.pickupStoreName.replace(/^KFC\s+/, '')})`
    : '';
  const drawerInfo = document.getElementById('drawer-fulfillment-info');
  if (drawerInfo) drawerInfo.textContent = `${modeLabel} • ${state.city}${pickupSuffix}`;

  const sidebarBadge = document.getElementById('sidebar-location-badge');
  if (sidebarBadge) {
    sidebarBadge.innerHTML = `<i data-lucide="map-pin" class="w-3.5 h-3.5 text-[#F59E0B] shrink-0"></i><span>${modeLabel} • ${state.city}${pickupSuffix}</span>`;
  }

  document.querySelectorAll('.fulfillment-btn').forEach((btn) => {
    const isActive = btn.dataset.fulfillment === state.fulfillment;
    btn.classList.toggle('is-active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });

  renderMobilePickupDrop();
  if (typeof pageModules.home?.syncPhoneSimulator === 'function') {
    pageModules.home.syncPhoneSimulator();
  }

  if (window.lucide) window.lucide.createIcons();
}

// Automatic Location Detection + Safe Fallback
function matchSupportedCityName(rawText) {
  if (!rawText) return null;
  const lower = String(rawText).toLowerCase();
  return Object.keys(CITY_CONFIG).find((city) => lower.includes(city.toLowerCase())) || null;
}

function findNearestSupportedCity(lat, lng) {
  let bestCity = 'Karachi';
  let minDistSq = Infinity;
  Object.entries(CITY_CONFIG).forEach(([name, coords]) => {
    const dLat = lat - coords.lat;
    const dLng = lng - coords.lng;
    const distSq = dLat * dLat + dLng * dLng;
    if (distSq < minDistSq) {
      minDistSq = distSq;
      bestCity = name;
    }
  });
  // If user is reasonably near Pakistan (~4 deg radius), snap to nearest supported city; else clean default
  return minDistSq <= 16 ? bestCity : 'Karachi';
}

function getTimezoneFallbackCity() {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    if (tz.toLowerCase().includes('karachi')) return 'Karachi';
  } catch (_) {
    // Ignore Intl errors in restricted environments
  }
  return 'Karachi';
}

async function resolveCityFromCoords(lat, lng) {
  const nearest = findNearestSupportedCity(lat, lng);
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3200);
    const res = await fetch(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${encodeURIComponent(lat)}&longitude=${encodeURIComponent(lng)}&localityLanguage=en`,
      { signal: controller.signal }
    );
    clearTimeout(timeoutId);
    if (res.ok) {
      const data = await res.json();
      const matched =
        matchSupportedCityName(data.city) ||
        matchSupportedCityName(data.locality) ||
        matchSupportedCityName(data.principalSubdivision);
      if (matched) return matched;
    }
  } catch (_) {
    // Network/CORS fallback handled cleanly by nearest-city calculation
  }
  return nearest;
}

function setDetectSpinner(active) {
  document.getElementById('detect-location-icon')?.classList.toggle('is-detecting', active);
  document.getElementById('detect-location-icon-mobile')?.classList.toggle('is-detecting', active);
}

function detectUserLocation({ silent = true } = {}) {
  const fallbackCity = getTimezoneFallbackCity();
  const isLocalFile = window.location.protocol === 'file:';

  if (!('geolocation' in navigator) || (silent && isLocalFile)) {
    state.city = fallbackCity;
    updateLocationUI();
    renderCart();
    if (!silent) {
      showToast(`Using ${state.city} • Click location pill to select a branch`);
    }
    return;
  }

  if (!silent) setDetectSpinner(true);

  navigator.geolocation.getCurrentPosition(
    async (pos) => {
      const detected = await resolveCityFromCoords(pos.coords.latitude, pos.coords.longitude);
      state.city = detected;
      state.pickupStoreName = null;
      state.activeStoreId = null;
      updateLocationUI();
      renderCart();
      setDetectSpinner(false);
      if (!silent) {
        showToast(`Location detected: ${state.city}`);
      }
    },
    () => {
      state.city = state.city || fallbackCity;
      updateLocationUI();
      renderCart();
      setDetectSpinner(false);
      if (!silent) {
        showToast(`Using ${state.city} • Tap location pill to choose a branch`);
      }
    },
    { enableHighAccuracy: false, timeout: 5000, maximumAge: 300000 }
  );
}

// Cart Functions
function addToCart(item, customization = null, qty = 1) {
  state.orderPlaced = false;
  const addonIds = customization && customization.addons
    ? Array.from(customization.addons).sort().join(',')
    : '';
  const variantLabel = customization && customization.variant ? customization.variant : '';

  const key = customization
    ? `${item.id}|${customization.drink || ''}|${customization.spice || ''}|${variantLabel}|${addonIds}`
    : `${item.id}|standard`;

  const addonPrice = customization && customization.addons
    ? ADDONS.filter((a) => customization.addons.has(a.id)).reduce((sum, a) => sum + a.price, 0)
    : 0;

  const existing = state.cart.find((entry) => entry.key === key);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({
      key,
      id: item.id,
      name: item.name,
      unitPrice: item.price + addonPrice,
      qty,
      drink: customization ? customization.drink || null : null,
      spice: customization ? customization.spice || null : null,
      variant: variantLabel || null,
      addons: customization && customization.addons
        ? ADDONS.filter((a) => customization.addons.has(a.id)).map((a) => a.name)
        : []
    });
  }

  animateCartBadge();
  renderCart();
  showToast(`${item.name} added to Bucket`);
}

function animateCartBadge() {
  const badge = document.getElementById('cart-count-badge');
  if (!badge) return;
  badge.classList.remove('animate-badge-pop');
  void badge.offsetWidth;
  badge.classList.add('animate-badge-pop');
}

function renderCart() {
  const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = state.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  const deliveryFee =
    state.fulfillment === 'pickup' || subtotal === 0 || subtotal >= 1500 ? 0 : 99;
  const grandTotal = subtotal + deliveryFee;

  const badgeEl = document.getElementById('cart-count-badge');
  if (badgeEl) badgeEl.textContent = totalCount;
  const drawerCountEl = document.getElementById('cart-drawer-count');
  if (drawerCountEl) drawerCountEl.textContent = totalCount;
  const navSubEl = document.getElementById('navbar-subtotal');
  if (navSubEl) navSubEl.textContent = formatRs(subtotal);
  const cartSubEl = document.getElementById('cart-subtotal');
  if (cartSubEl) cartSubEl.textContent = formatRs(subtotal);
  const feeEl = document.getElementById('cart-delivery-fee');
  if (feeEl) {
    feeEl.textContent = deliveryFee === 0 ? 'FREE' : formatRs(deliveryFee);
    feeEl.classList.toggle('text-emerald-600', deliveryFee === 0 && subtotal > 0);
    feeEl.classList.toggle('text-[#18181B]', !(deliveryFee === 0 && subtotal > 0));
  }
  const grandEl = document.getElementById('cart-grand-total');
  if (grandEl) grandEl.textContent = formatRs(grandTotal);

  if (typeof pageModules.home?.syncPhoneSimulator === 'function') {
    pageModules.home.syncPhoneSimulator();
  }

  const container = document.getElementById('cart-items-container');
  const placeOrderBtn = document.getElementById('place-order-btn');
  if (!container || !placeOrderBtn) return;

  if (state.orderPlaced) {
    placeOrderBtn.disabled = true;
    container.innerHTML = `
      <div class="text-center py-8 px-4 bg-white border border-emerald-200 rounded-2xl shadow-2xs">
        <div class="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto mb-3">
          <i data-lucide="check" class="w-6 h-6"></i>
        </div>
        <span class="inline-block bg-emerald-50 border border-emerald-200 text-emerald-800 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full mb-2">
          Concept Prototype Simulation
        </span>
        <h4 class="font-display text-2xl font-bold uppercase text-[#18181B]">Demo Order Confirmed!</h4>
        <p class="text-xs font-bold text-emerald-700 mt-1">Ref #${state.lastOrderId} • ${state.city}</p>
        <p class="text-xs sm:text-sm text-neutral-600 mt-2">
          Simulated ${state.fulfillment} order ready in
          <strong class="text-[#18181B]">${
            state.fulfillment === 'delivery'
              ? CITY_CONFIG[state.city].deliveryEta
              : CITY_CONFIG[state.city].pickupEta
          }</strong>. No real payment was charged.
        </p>
        <div class="mt-5 flex flex-col sm:flex-row gap-2 justify-center">
          <button
            id="cart-track-order-btn"
            type="button"
            class="px-4 py-2.5 rounded-xl bg-[#18181B] text-white text-xs font-bold uppercase tracking-wide hover:bg-neutral-800 cursor-pointer"
          >
            Track This Order
          </button>
          <button
            id="start-new-order-btn"
            type="button"
            class="px-4 py-2.5 rounded-xl bg-[#E4002B] text-white text-xs font-bold uppercase tracking-wide hover:bg-[#B80022] cursor-pointer"
          >
            Start New Order
          </button>
        </div>
      </div>
    `;
    if (window.lucide) window.lucide.createIcons();
    return;
  }

  if (state.cart.length === 0) {
    placeOrderBtn.disabled = true;
    const emptySvg = getBucketLogoFallbackSvg();
    container.innerHTML = `
      <div class="text-center py-14 px-4 bg-white border border-dashed border-[#E5E7EB] rounded-2xl">
        <div class="w-16 h-16 rounded-2xl bg-[#FFF5F6] border border-[#E4002B]/15 p-2 mx-auto mb-3 flex items-center justify-center overflow-hidden">
          <img src="./download.png" alt="Empty KFC Bucket" onerror="this.onerror=null;this.src='${emptySvg}';" class="w-full h-full object-contain opacity-90" />
        </div>
        <h4 class="font-display text-xl font-bold uppercase text-[#18181B]">Your Bucket is Empty</h4>
        <p class="text-xs text-neutral-500 mt-1 max-w-[230px] mx-auto">Add crispy burgers, hot buckets, combos, or merch to fill your bucket.</p>
      </div>
    `;
    if (window.lucide) window.lucide.createIcons();
    return;
  }

  placeOrderBtn.disabled = false;
  container.innerHTML = state.cart
    .map((entry) => {
      const details = [
        entry.variant ? `Option: ${entry.variant}` : null,
        entry.drink ? `Drink: ${entry.drink}` : null,
        entry.spice ? entry.spice : null,
        entry.addons.length ? `Add-ons: ${entry.addons.join(', ')}` : null
      ]
        .filter(Boolean)
        .join(' • ');

      const catalogItem = findItemById(entry.id);
      const fallbackSvg = getFoodFallbackSvg(catalogItem?.fallbackType || 'bucket', entry.name);
      const thumbSrc = entry.image || catalogItem?.image || fallbackSvg;
      const lineTotal = formatRs(entry.unitPrice * entry.qty);

      return `
        <div class="cart-item-card bg-white border border-[#E5E7EB] rounded-2xl p-3.5 sm:p-4 shadow-2xs">
          <div class="flex items-start gap-3">
            <div class="w-14 h-14 rounded-xl bg-[#FFF5F6] border border-[#E5E7EB] overflow-hidden shrink-0">
              <img
                src="${thumbSrc}"
                alt="${entry.name}"
                onerror="this.onerror=null;this.src='${fallbackSvg}';"
                class="w-full h-full object-cover"
              />
            </div>

            <div class="flex-1 min-w-0">
              <div class="flex items-start justify-between gap-2">
                <h4 class="font-display text-base sm:text-[17px] font-bold uppercase tracking-tight text-[#18181B] leading-snug break-words">
                  ${entry.name}
                </h4>
                <button
                  type="button"
                  data-remove-key="${entry.key}"
                  aria-label="Remove item"
                  class="cart-remove-btn w-7 h-7 rounded-lg bg-[#F8F7F5] border border-[#E5E7EB] hover:border-[#E4002B] hover:bg-[#FFF1F3] text-neutral-400 hover:text-[#E4002B] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                >
                  <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                </button>
              </div>
              ${details ? `<p class="text-[11px] text-neutral-500 mt-1 leading-snug">${details}</p>` : ''}
            </div>
          </div>

          <div class="mt-3 pt-2.5 border-t border-[#E5E7EB]/75 flex items-center justify-between gap-3">
            <div class="flex items-baseline gap-1.5">
              <span class="font-display text-lg font-bold text-[#E4002B] leading-none">${lineTotal}</span>
              ${entry.qty > 1 ? `<span class="text-[11px] text-neutral-400 font-medium">${formatRs(entry.unitPrice)} each</span>` : ''}
            </div>

            <div class="inline-flex items-center bg-[#F8F7F5] border border-[#E5E7EB] rounded-xl p-0.5 shrink-0">
              <button
                type="button"
                data-qty-key="${entry.key}"
                data-delta="-1"
                aria-label="Decrease quantity"
                class="cart-qty-btn w-7 h-7 rounded-lg bg-white border border-[#E5E7EB] hover:border-[#18181B] text-[#18181B] flex items-center justify-center text-sm font-bold transition-colors cursor-pointer"
              >
                −
              </button>
              <span class="w-7 text-center text-xs font-extrabold text-[#18181B]">${entry.qty}</span>
              <button
                type="button"
                data-qty-key="${entry.key}"
                data-delta="1"
                aria-label="Increase quantity"
                class="cart-qty-btn w-7 h-7 rounded-lg bg-white border border-[#E5E7EB] hover:border-[#18181B] text-[#18181B] flex items-center justify-center text-sm font-bold transition-colors cursor-pointer"
              >
                +
              </button>
            </div>
          </div>
        </div>
      `;
    })
    .join('');

  if (window.lucide) window.lucide.createIcons();
}

// Modals & Drawers
function toggleModal(modalId, backdropId, panelId, open) {
  const modal = document.getElementById(modalId);
  const backdrop = document.getElementById(backdropId);
  const panel = document.getElementById(panelId);
  if (!modal) return;
  if (open) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    requestAnimationFrame(() => {
      backdrop?.classList.remove('opacity-0');
      panel?.classList.remove('scale-95', 'opacity-0');
    });
  } else {
    backdrop?.classList.add('opacity-0');
    panel?.classList.add('scale-95', 'opacity-0');
    setTimeout(() => {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }, 200);
  }
}

function openDownloadModal() {
  toggleModal('app-download-modal', 'app-download-backdrop', 'app-download-panel', true);
}

function closeDownloadModal() {
  toggleModal('app-download-modal', 'app-download-backdrop', 'app-download-panel', false);
}

function openCustomizeModal(itemId) {
  const item = findItemById(itemId);
  if (!item) return;

  state.customizingItem = item;
  state.customDrink = 'Pepsi';
  state.customSpice = 'Hot & Crispy';
  state.customAddons = new Set();
  state.customQty = 1;

  document.getElementById('modal-item-title').textContent = item.name;
  renderCustomizeOptions();
  toggleModal('customize-modal', 'customize-backdrop', 'customize-panel', true);
}

function renderCustomizeOptions() {
  document.getElementById('drink-options').innerHTML = DRINKS.map((drink) => {
    const active = state.customDrink === drink;
    return `
      <button
        type="button"
        data-drink="${drink}"
        class="drink-choice px-3 py-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
          active
            ? 'border-[#E4002B] bg-[#E4002B]/10 text-[#E4002B]'
            : 'border-[#E5E7EB] text-[#18181B] hover:border-neutral-300'
        }"
      >
        ${drink}
      </button>
    `;
  }).join('');

  document.getElementById('spice-options').innerHTML = SPICE_OPTIONS.map((spice) => {
    const active = state.customSpice === spice;
    return `
      <button
        type="button"
        data-spice="${spice}"
        class="spice-choice px-2.5 py-2.5 rounded-xl border text-[11px] sm:text-xs font-bold transition-all cursor-pointer ${
          active
            ? 'border-[#E4002B] bg-[#E4002B]/10 text-[#E4002B]'
            : 'border-[#E5E7EB] text-[#18181B] hover:border-neutral-300'
        }"
      >
        ${spice}
      </button>
    `;
  }).join('');

  document.getElementById('addon-options').innerHTML = ADDONS.map((addon) => {
    const checked = state.customAddons.has(addon.id);
    return `
      <label class="flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
        checked ? 'border-[#E4002B] bg-[#E4002B]/5' : 'border-[#E5E7EB] hover:border-neutral-300'
      }">
        <span class="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#18181B]">
          <input
            type="checkbox"
            data-addon-id="${addon.id}"
            ${checked ? 'checked' : ''}
            class="addon-checkbox accent-[#E4002B] w-4 h-4 rounded cursor-pointer"
          />
          ${addon.name}
        </span>
        <span class="text-xs font-bold text-[#E4002B]">+${formatRs(addon.price)}</span>
      </label>
    `;
  }).join('');

  const addonSum = ADDONS.filter((a) => state.customAddons.has(a.id)).reduce((s, a) => s + a.price, 0);
  document.getElementById('modal-qty-value').textContent = state.customQty;
  document.getElementById('modal-total-price').textContent =
    formatRs((state.customizingItem.price + addonSum) * state.customQty);
}

function openCartDrawer() {
  const drawer = document.getElementById('cart-drawer');
  const backdrop = document.getElementById('cart-backdrop');
  const panel = document.getElementById('cart-panel');
  drawer.classList.remove('hidden');
  requestAnimationFrame(() => {
    backdrop.classList.remove('opacity-0');
    panel.classList.remove('translate-x-full');
  });
}

function closeCartDrawer() {
  const drawer = document.getElementById('cart-drawer');
  const backdrop = document.getElementById('cart-backdrop');
  const panel = document.getElementById('cart-panel');
  backdrop.classList.add('opacity-0');
  panel.classList.add('translate-x-full');
  setTimeout(() => drawer.classList.add('hidden'), 300);
}

function openNavDrawer() {
  updateSidebarActiveState();
  const drawer = document.getElementById('nav-drawer');
  const backdrop = document.getElementById('nav-backdrop');
  const panel = document.getElementById('nav-panel');
  drawer.classList.remove('hidden');
  requestAnimationFrame(() => {
    backdrop.classList.remove('opacity-0');
    panel.classList.remove('-translate-x-full');
  });
}

function closeNavDrawer() {
  const drawer = document.getElementById('nav-drawer');
  const backdrop = document.getElementById('nav-backdrop');
  const panel = document.getElementById('nav-panel');
  backdrop.classList.add('opacity-0');
  panel.classList.add('-translate-x-full');
  setTimeout(() => drawer.classList.add('hidden'), 300);
}

function updateSidebarActiveState() {
  document.querySelectorAll('.sidebar-nav-item').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.viewTarget === state.activeView);
  });
}

// Page View Router
function navigateTo(viewName, { scrollTargetId = null } = {}) {
  const targetSection = document.getElementById(`view-${viewName}`);
  if (!targetSection) return;

  state.activeView = viewName;
  document.querySelectorAll('.page-view').forEach((view) => {
    view.classList.toggle('hidden', view.id !== `view-${viewName}`);
  });

  updateSidebarActiveState();
  closeNavDrawer();
  mobilePickupOpen = false;
  renderMobilePickupDrop();

  const pageModule = pageModules[viewName];
  if (pageModule && typeof pageModule.onEnter === 'function') {
    pageModule.onEnter();
  }

  if (window.lucide) window.lucide.createIcons();

  if (scrollTargetId) {
    setTimeout(() => {
      document.getElementById(scrollTargetId)?.scrollIntoView({ behavior: 'smooth' });
    }, 120);
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

// Expose Shared App API to Page Modules
window.KFCApp = {
  CITY_CONFIG,
  state,
  pages: pageModules,
  registerItems,
  findItemById,
  formatRs,
  getBucketLogoFallbackSvg,
  getFoodFallbackSvg,
  showToast,
  updateLocationUI,
  addToCart,
  renderCart,
  openCartDrawer,
  closeCartDrawer,
  openCustomizeModal,
  openDownloadModal,
  closeDownloadModal,
  navigateTo
};

// Initialize Core Shell & All Registered Page Modules
document.addEventListener('DOMContentLoaded', () => {
  const bucketFallback = getBucketLogoFallbackSvg();
  document.querySelectorAll('.brand-bucket-logo').forEach((img) => {
    const applyLogoFallback = () => {
      img.onerror = null;
      img.src = bucketFallback;
    };
    img.onerror = applyLogoFallback;
    if (img.complete && img.naturalWidth === 0) applyLogoFallback();
  });

  Object.values(pageModules).forEach((mod) => {
    if (typeof mod.init === 'function') mod.init();
  });

  updateLocationUI();
  renderCart();
  detectUserLocation({ silent: true });

  // Header Logo -> Home View
  document.getElementById('header-home-link').addEventListener('click', (e) => {
    e.preventDefault();
    navigateTo('home');
  });

  // Global View Triggers (Sidebar, Header, Footer, Page CTAs) & Back to Menu Buttons
  document.addEventListener('click', (e) => {
    const viewTrigger = e.target.closest('[data-view-target]');
    if (viewTrigger) {
      navigateTo(viewTrigger.dataset.viewTarget);
      return;
    }

    if (e.target.closest('[data-back-to-menu]')) {
      navigateTo('home');
    }
  });

  // Auto-detect Location Button & Fulfillment Controls
  document.getElementById('detect-location-btn')?.addEventListener('click', () => {
    detectUserLocation({ silent: false });
  });
  document.getElementById('detect-location-btn-mobile')?.addEventListener('click', () => {
    detectUserLocation({ silent: false });
  });

  document.querySelectorAll('.fulfillment-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextMode = btn.dataset.fulfillment;
      const wasPickup = state.fulfillment === 'pickup';
      state.fulfillment = nextMode;

      if (nextMode === 'pickup') {
        mobilePickupOpen = btn.id === 'mobile-pickup-toggle-btn'
          ? (wasPickup ? !mobilePickupOpen : true)
          : true;
      } else {
        mobilePickupOpen = false;
      }

      updateLocationUI();
      renderCart();
    });
  });

  document.getElementById('mobile-pickup-options')?.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-pickup-outlet]');
    if (!chip) return;
    const outlet = chip.dataset.pickupOutlet;
    state.pickupStoreName = `KFC ${outlet}`;
    state.fulfillment = 'pickup';
    updateLocationUI();
    renderCart();
    showToast(`Pickup set: KFC ${outlet} (${state.city})`);
  });

  // Nav Drawer
  document.getElementById('open-nav-btn').addEventListener('click', openNavDrawer);
  document.getElementById('close-nav-btn').addEventListener('click', closeNavDrawer);
  document.getElementById('nav-backdrop').addEventListener('click', closeNavDrawer);

  // Merch Store external link — close drawer then let browser open new tab
  const sidebarMerchLink = document.getElementById('sidebar-merch-link');
  if (sidebarMerchLink) {
    sidebarMerchLink.addEventListener('click', () => closeNavDrawer());
  }

  // Login / +92 Phone & OTP Flow
  const loginState = {
    step: 'phone',
    phoneDigits: ''
  };

  const phoneForm = document.getElementById('login-step-phone');
  const otpForm = document.getElementById('login-step-otp');
  const successPane = document.getElementById('login-step-success');
  const phoneInput = document.getElementById('login-phone');
  const phoneHint = document.getElementById('login-phone-hint');
  const getOtpBtn = document.getElementById('login-get-otp-btn');
  const otpInput = document.getElementById('login-otp-input');
  const otpFeedback = document.getElementById('login-otp-feedback');
  const verifyBtn = document.getElementById('login-verify-btn');

  const formatPkPhone = (digits) =>
    digits.length === 10
      ? `+92 ${digits.slice(0, 3)} ${digits.slice(3)}`
      : `+92 ${digits}`;

  const normalizePkPhoneDigits = (raw) => {
    let d = String(raw || '').replace(/\D/g, '');
    if (d.startsWith('92') && d.length > 10) d = d.slice(2);
    if (d.startsWith('0') && d.length > 10) d = d.slice(1);
    return d.slice(0, 10);
  };

  const syncPhoneValidation = () => {
    const digits = normalizePkPhoneDigits(phoneInput?.value || '');
    if (phoneInput && phoneInput.value !== digits) phoneInput.value = digits;
    const isValid = /^3\d{9}$/.test(digits);
    loginState.phoneDigits = digits;
    if (getOtpBtn) getOtpBtn.disabled = !isValid;

    if (phoneHint) {
      if (!digits.length) {
        phoneHint.textContent = 'Enter your 10-digit Pakistani mobile number starting with 3.';
        phoneHint.className = 'mt-1.5 text-[11px] text-neutral-500 min-h-[16px]';
      } else if (digits[0] !== '3') {
        phoneHint.textContent = 'Pakistani mobile numbers must start with 3 (e.g. 3001234567).';
        phoneHint.className = 'mt-1.5 text-[11px] text-[#E4002B] font-semibold min-h-[16px]';
      } else if (!isValid) {
        phoneHint.textContent = `${10 - digits.length} more digit${10 - digits.length === 1 ? '' : 's'} required.`;
        phoneHint.className = 'mt-1.5 text-[11px] text-neutral-500 min-h-[16px]';
      } else {
        phoneHint.textContent = `Ready to send verification code to ${formatPkPhone(digits)}.`;
        phoneHint.className = 'mt-1.5 text-[11px] text-emerald-700 font-semibold min-h-[16px]';
      }
    }
    return isValid;
  };

  const syncOtpValidation = () => {
    const code = String(otpInput?.value || '').replace(/\D/g, '').slice(0, 4);
    if (otpInput && otpInput.value !== code) otpInput.value = code;
    if (verifyBtn) verifyBtn.disabled = code.length !== 4;
    return code.length === 4;
  };

  const renderLoginStep = (stepName) => {
    loginState.step = stepName;
    phoneForm?.classList.toggle('hidden', stepName !== 'phone');
    otpForm?.classList.toggle('hidden', stepName !== 'otp');
    successPane?.classList.toggle('hidden', stepName !== 'success');
  };

  const updateAuthLabels = (signedInDigits) => {
    const labelText = signedInDigits
      ? `HI, ${signedInDigits.slice(0, 3)}••${signedInDigits.slice(-2)}`
      : 'LOGIN';
    const navLabel = document.getElementById('login-btn-label');
    const sideLabel = document.getElementById('sidebar-login-label');
    if (navLabel) navLabel.textContent = labelText;
    if (sideLabel) sideLabel.textContent = labelText;
  };

  const openLogin = () => {
    closeNavDrawer();
    if (state.user) {
      const signedEl = document.getElementById('login-signed-phone');
      if (signedEl) signedEl.textContent = state.user;
      renderLoginStep('success');
    } else {
      renderLoginStep('phone');
      syncPhoneValidation();
    }
    toggleModal('login-modal', 'login-backdrop', 'login-panel', true);
    setTimeout(() => {
      if (loginState.step === 'phone') phoneInput?.focus();
    }, 150);
  };
  const closeLogin = () => toggleModal('login-modal', 'login-backdrop', 'login-panel', false);

  document.getElementById('open-login-btn').addEventListener('click', openLogin);
  document.getElementById('sidebar-login-btn').addEventListener('click', openLogin);
  document.getElementById('rewards-signup-btn')?.addEventListener('click', openLogin);
  document.getElementById('close-login-btn').addEventListener('click', closeLogin);
  document.getElementById('login-backdrop').addEventListener('click', closeLogin);
  document.getElementById('login-continue-btn')?.addEventListener('click', closeLogin);

  phoneInput?.addEventListener('input', syncPhoneValidation);

  phoneForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!syncPhoneValidation()) {
      phoneInput?.focus();
      return;
    }
    const phoneDisplay = document.getElementById('login-otp-phone-display');
    if (phoneDisplay) phoneDisplay.textContent = formatPkPhone(loginState.phoneDigits);
    if (otpInput) otpInput.value = '';
    if (otpFeedback) {
      otpFeedback.textContent = 'Demo preview: enter any 4 digits (e.g. 1234).';
      otpFeedback.className = 'text-neutral-500';
    }
    syncOtpValidation();
    renderLoginStep('otp');
    setTimeout(() => otpInput?.focus(), 60);
    showToast(`OTP sent to ${formatPkPhone(loginState.phoneDigits)}`);
  });

  otpInput?.addEventListener('input', syncOtpValidation);

  document.getElementById('login-change-number-btn')?.addEventListener('click', () => {
    renderLoginStep('phone');
    syncPhoneValidation();
    setTimeout(() => phoneInput?.focus(), 60);
  });

  document.getElementById('login-resend-otp-btn')?.addEventListener('click', () => {
    if (otpInput) otpInput.value = '';
    syncOtpValidation();
    if (otpFeedback) {
      otpFeedback.textContent = 'New demo OTP sent — enter 4 digits (e.g. 1234).';
      otpFeedback.className = 'text-emerald-700 font-semibold';
    }
    otpInput?.focus();
    showToast('Demo OTP resent');
  });

  otpForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!syncOtpValidation()) {
      otpInput?.focus();
      return;
    }
    const formatted = formatPkPhone(loginState.phoneDigits);
    state.user = formatted;
    updateAuthLabels(loginState.phoneDigits);
    const signedEl = document.getElementById('login-signed-phone');
    if (signedEl) signedEl.textContent = formatted;
    renderLoginStep('success');
    showToast(`Signed in (${formatted}) • KFC Rewards Active`);
  });

  document.getElementById('login-signout-btn')?.addEventListener('click', () => {
    state.user = null;
    updateAuthLabels(null);
    if (phoneInput) phoneInput.value = '';
    if (otpInput) otpInput.value = '';
    syncPhoneValidation();
    syncOtpValidation();
    renderLoginStep('phone');
    showToast('Signed out of KFC account');
  });

  // Customize Modal
  const closeCustomize = () => toggleModal('customize-modal', 'customize-backdrop', 'customize-panel', false);
  document.getElementById('close-customize-btn').addEventListener('click', closeCustomize);
  document.getElementById('customize-backdrop').addEventListener('click', closeCustomize);

  document.getElementById('customize-modal').addEventListener('click', (e) => {
    const drinkBtn = e.target.closest('.drink-choice');
    if (drinkBtn) {
      state.customDrink = drinkBtn.dataset.drink;
      renderCustomizeOptions();
      return;
    }
    const spiceBtn = e.target.closest('.spice-choice');
    if (spiceBtn) {
      state.customSpice = spiceBtn.dataset.spice;
      renderCustomizeOptions();
    }
  });

  document.getElementById('addon-options').addEventListener('change', (e) => {
    if (!e.target.classList.contains('addon-checkbox')) return;
    const id = e.target.dataset.addonId;
    if (e.target.checked) state.customAddons.add(id);
    else state.customAddons.delete(id);
    renderCustomizeOptions();
  });

  document.getElementById('modal-qty-minus').addEventListener('click', () => {
    if (state.customQty > 1) {
      state.customQty -= 1;
      renderCustomizeOptions();
    }
  });

  document.getElementById('modal-qty-plus').addEventListener('click', () => {
    state.customQty += 1;
    renderCustomizeOptions();
  });

  document.getElementById('add-customized-btn').addEventListener('click', () => {
    if (!state.customizingItem) return;
    addToCart(
      state.customizingItem,
      {
        drink: state.customDrink,
        spice: state.customSpice,
        addons: state.customAddons
      },
      state.customQty
    );
    closeCustomize();
  });

  // Cart Drawer
  document.getElementById('open-cart-btn').addEventListener('click', openCartDrawer);
  document.getElementById('close-cart-btn').addEventListener('click', closeCartDrawer);
  document.getElementById('cart-backdrop').addEventListener('click', closeCartDrawer);

  document.getElementById('cart-items-container').addEventListener('click', (e) => {
    const removeBtn = e.target.closest('.cart-remove-btn');
    if (removeBtn) {
      const idx = state.cart.findIndex((c) => c.key === removeBtn.dataset.removeKey);
      if (idx !== -1) {
        state.cart.splice(idx, 1);
        renderCart();
        showToast('Item removed from Bucket');
      }
      return;
    }

    const qtyBtn = e.target.closest('.cart-qty-btn');
    if (qtyBtn) {
      const key = qtyBtn.dataset.qtyKey;
      const delta = Number(qtyBtn.dataset.delta);
      const idx = state.cart.findIndex((c) => c.key === key);
      if (idx !== -1) {
        state.cart[idx].qty += delta;
        if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
        renderCart();
      }
      return;
    }

    if (e.target.closest('#cart-track-order-btn')) {
      closeCartDrawer();
      navigateTo('track-order');
      return;
    }

    if (e.target.closest('#start-new-order-btn')) {
      state.orderPlaced = false;
      state.lastOrderId = null;
      renderCart();
      closeCartDrawer();
    }
  });

  document.getElementById('place-order-btn').addEventListener('click', () => {
    if (state.cart.length === 0) return;
    state.lastOrderId = `KFC-${Math.floor(10000 + Math.random() * 90000)}`;
    state.lastOrderedItems = state.cart.map((item) => ({ ...item }));
    state.cart = [];
    state.orderPlaced = true;
    renderCart();
  });

  document.getElementById('close-download-modal-btn')?.addEventListener('click', closeDownloadModal);
  document.getElementById('app-download-backdrop')?.addEventListener('click', closeDownloadModal);

  // Escape Key Closes Open Overlays
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    closeNavDrawer();
    closeCartDrawer();
    closeLogin();
    closeCustomize();
    closeDownloadModal();
  });

  if (window.lucide) window.lucide.createIcons();
});
