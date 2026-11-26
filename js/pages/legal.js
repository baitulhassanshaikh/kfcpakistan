// Page Module: Terms & Conditions (#view-terms) & Privacy Policy (#view-privacy)
(function (app) {
  const TERMS_SECTIONS = [
    { id: 'terms-pricing', title: '1. PKR Pricing & Delivery Fees', text: 'All product prices on this storefront are stated in Pakistani Rupees (Rs.). Standard Delivery carries a flat Rs. 99 fee, automatically waived on Delivery orders of Rs. 1,500 or above and on all Pickup orders.' },
    { id: 'terms-areas', title: '2. Delivery Coverage & Timings', text: 'Orders are fulfilled from the nearest active branch in Karachi, Lahore, Islamabad, Rawalpindi, Hyderabad, Faisalabad, or Multan. Estimated windows (25–40 minutes) depend on traffic and kitchen volume.' },
    { id: 'terms-combos', title: '3. Promotions, Customizations & Merch', text: 'Combo deals, Midnight offers, and merch items are subject to branch availability. Drink, crust, and add-on pricing is calculated transparently before checkout.' },
    { id: 'terms-demo', title: '4. Storefront Prototype Notice', text: 'This web application is a KFC Pakistan interactive storefront UI preview. No live transactions, payments, or official backend submissions occur here.' }
  ];

  const PRIVACY_SECTIONS = [
    { id: 'priv-data', title: '1. Information Collected for Orders', text: 'In a live storefront, customer contact names, mobile numbers, delivery addresses, and order preferences are collected solely to prepare, dispatch, and track meals.' },
    { id: 'priv-local', title: '2. Browser-Local Session State (Prototype)', text: 'In this interactive prototype, your cart bucket, selected pickup store, favorite meals, and demo sign-in state reside strictly inside your browser tab memory and are never sent to external servers.' },
    { id: 'priv-security', title: '3. Account & Communication Choices', text: 'You may update your selected city, fulfillment mode, or sign-in details anytime. Official privacy policies apply to production transactions on KFC Pakistan’s official channels.' }
  ];

  function renderLegalPage(rootId, sections, otherView, otherLabel) {
    const root = document.getElementById(rootId);
    if (!root) return;

    root.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside class="lg:col-span-4 bg-white border border-[#E5E7EB] rounded-2xl p-5 shadow-2xs space-y-3">
          <span class="inline-block bg-[#FFF1F3] text-[#E4002B] text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full">
            Last Updated: Nov 2026 • Prototype
          </span>
          <h2 class="font-display text-lg font-bold uppercase text-[#18181B]">Quick Contents</h2>
          <div class="space-y-1">
            ${sections.map((s) => `
              <button type="button" data-legal-jump="${s.id}" class="legal-toc-link w-full text-left px-3 py-2 rounded-xl text-xs font-bold text-neutral-700 cursor-pointer block">
                ${s.title}
              </button>
            `).join('')}
          </div>
          <div class="pt-3 border-t border-[#E5E7EB]">
            <button type="button" data-view-target="${otherView}" class="text-xs font-bold text-[#E4002B] hover:underline cursor-pointer">
              Switch to ${otherLabel} →
            </button>
          </div>
        </aside>

        <div class="lg:col-span-8 space-y-4">
          ${sections.map((s) => `
            <article id="${s.id}" class="bg-white border border-[#E5E7EB] rounded-2xl p-5 sm:p-6 shadow-2xs">
              <h3 class="font-display text-xl font-bold uppercase text-[#18181B]">${s.title}</h3>
              <p class="text-xs sm:text-sm text-neutral-600 mt-2 leading-relaxed">${s.text}</p>
            </article>
          `).join('')}
        </div>
      </div>
    `;
  }

  function wireJumpLinks(rootId) {
    document.getElementById(rootId)?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-legal-jump]');
      if (!btn) return;
      document.getElementById(btn.dataset.legalJump)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  app.pages.terms = {
    init() {
      renderLegalPage('terms-root', TERMS_SECTIONS, 'privacy', 'Privacy Policy');
      wireJumpLinks('terms-root');
    },
    onEnter() {
      renderLegalPage('terms-root', TERMS_SECTIONS, 'privacy', 'Privacy Policy');
    }
  };

  app.pages.privacy = {
    init() {
      renderLegalPage('privacy-root', PRIVACY_SECTIONS, 'terms', 'Terms & Conditions');
      wireJumpLinks('privacy-root');
    },
    onEnter() {
      renderLegalPage('privacy-root', PRIVACY_SECTIONS, 'terms', 'Terms & Conditions');
    }
  };
})(window.KFCApp);
