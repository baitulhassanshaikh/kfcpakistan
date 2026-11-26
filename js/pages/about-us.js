// Page Module: About Us (#view-about-us)
(function (app) {
  const PILLARS = [
    { icon: 'shield-check', title: 'Strict Quality & Hygiene', text: 'Every batch is sourced from trusted suppliers across Pakistan with strict cold-chain traceability and kitchen quality checks.' },
    { icon: 'flame', title: 'Hand-Breaded Fresh Daily', text: 'Prepared fresh inside each restaurant kitchen using Colonel Sanders’ iconic Original Recipe & Hot & Crispy seasoning.' },
    { icon: 'map-pin', title: '130+ Outlets Nationwide', text: 'Serving families across Karachi, Lahore, Islamabad, Rawalpindi, Hyderabad, Faisalabad, Multan, and 30+ cities.' },
    { icon: 'heart-handshake', title: 'People & Purpose First', text: 'Empowering Pakistani youth, silent-kitchen team members, and communities through the Mitao Bhook initiative.' }
  ];

  const MILESTONES = [
    { year: '1997', title: 'First Restaurant in Pakistan', desc: 'KFC Pakistan opened its very first outlet in Gulshan-e-Iqbal, Karachi—introducing the iconic Zinger Burger.' },
    { year: '2014', title: 'Mitao Bhook Launched', desc: 'Launched KFC Pakistan’s flagship CSR initiative supporting education, hunger relief, and workplace inclusion.' },
    { year: '2026', title: 'Digital-First Storefront', desc: 'Fast PKR ordering, city-aware pickup & delivery, and seamless combo customization across web and mobile.' }
  ];

  function render() {
    const root = document.getElementById('about-us-root');
    if (!root) return;

    const heroImgFallback = app.getFoodFallbackSvg('bucket', 'KFC Pakistan Heritage');

    root.innerHTML = `
      <!-- Hero Editorial Banner -->
      <div class="bg-white border border-[#E5E7EB] rounded-3xl p-6 sm:p-8 shadow-2xs grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div class="lg:col-span-7 space-y-4">
          <span class="inline-block bg-[#FFF1F3] text-[#E4002B] text-[11px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full">
            Since 1997 • Concept Prototype
          </span>
          <h2 class="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-[#18181B]">
            PASSIONATELY SERVING PAKISTAN'S FAVORITE CRUNCH
          </h2>
          <p class="text-sm text-neutral-600 leading-relaxed">
            For nearly three decades, KFC Pakistan has brought friends and families together over freshly prepared Hot &amp; Crispy chicken, legendary Zinger Burgers, and generous sharing buckets crafted for local tastes.
          </p>
          <div class="flex flex-wrap gap-3 pt-2">
            <button type="button" data-back-to-menu class="bg-[#E4002B] hover:bg-[#B80022] text-white font-bold px-5 py-3 rounded-xl text-xs uppercase tracking-wide cursor-pointer">
              Order From Menu
            </button>
            <button type="button" data-view-target="store-locator" class="bg-[#F4F4F6] hover:bg-[#E5E7EB] border border-[#E5E7EB] text-[#18181B] font-bold px-5 py-3 rounded-xl text-xs uppercase tracking-wide cursor-pointer">
              Find Nearest Branch
            </button>
          </div>
        </div>

        <div class="lg:col-span-5">
          <div class="aspect-[4/3] rounded-2xl overflow-hidden bg-[#F8F7F5] border border-[#E5E7EB]">
            <img
              src="https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=700&q=80"
              alt="KFC Pakistan Fresh Crispy Chicken"
              onerror="this.onerror=null;this.src='${heroImgFallback}';"
              class="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      <!-- Brand Pillars Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        ${PILLARS.map((p) => `
          <article class="about-pillar-card bg-white border border-[#E5E7EB] rounded-2xl p-5 shadow-2xs">
            <div class="w-11 h-11 rounded-xl bg-[#FFF1F3] text-[#E4002B] flex items-center justify-center mb-4">
              <i data-lucide="${p.icon}" class="w-5 h-5"></i>
            </div>
            <h3 class="font-display text-lg font-bold uppercase text-[#18181B]">${p.title}</h3>
            <p class="text-xs sm:text-sm text-neutral-600 mt-2 leading-relaxed">${p.text}</p>
          </article>
        `).join('')}
      </div>

      <!-- Heritage Timeline -->
      <div class="bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-2xs">
        <h3 class="font-display text-2xl font-bold uppercase text-[#18181B] mb-5">Our Journey in Pakistan</h3>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
          ${MILESTONES.map((m) => `
            <div class="p-4 rounded-2xl bg-[#F8F7F5] border border-[#E5E7EB]">
              <span class="font-display text-2xl font-bold text-[#E4002B]">${m.year}</span>
              <h4 class="font-display text-lg font-bold uppercase text-[#18181B] mt-1">${m.title}</h4>
              <p class="text-xs sm:text-sm text-neutral-600 mt-1.5 leading-relaxed">${m.desc}</p>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    if (window.lucide) window.lucide.createIcons();
  }

  app.pages['about-us'] = {
    init() { render(); },
    onEnter() { render(); }
  };
})(window.KFCApp);
