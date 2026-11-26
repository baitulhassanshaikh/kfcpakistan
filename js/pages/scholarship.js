// Page Module: Mitao Bhook - Scholarship (#view-scholarship)
(function (app) {
  const FAQS = [
    { q: 'Who is eligible for the Mitao Bhook Scholarship?', a: 'Deserving Pakistani undergraduate students enrolled in partner universities who demonstrate strong academic merit and financial need.' },
    { q: 'Which degree fields are supported?', a: 'Programs span Computer Science, Engineering, Business Administration, Accounting, and Social Sciences at leading public and private institutions.' },
    { q: 'How do I submit an inquiry in this concept prototype?', a: 'Use the interactive inquiry form below to preview the submission workflow. Live scholarship cycles are announced on KFC Pakistan’s official portal.' }
  ];

  const scholarshipState = {
    openFaqIndex: 0,
    submitted: false
  };

  function render() {
    const root = document.getElementById('scholarship-root');
    if (!root) return;

    root.innerHTML = `
      <!-- Overview Card -->
      <div class="bg-white border border-[#E5E7EB] rounded-3xl p-6 sm:p-8 shadow-2xs grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div class="lg:col-span-8 space-y-3">
          <span class="inline-block bg-[#FFF1F3] text-[#E4002B] text-[11px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full">
            Higher Education Initiative • Concept Prototype
          </span>
          <h2 class="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-[#18181B]">
            UNLOCKING UNIVERSITY ACCESS ACROSS PAKISTAN
          </h2>
          <p class="text-sm text-neutral-600 leading-relaxed">
            The Mitao Bhook — Scholarship program supports talented young scholars from underserved communities by covering university tuition and academic expenses in partnership with leading Pakistani institutions.
          </p>
        </div>
        <div class="lg:col-span-4 grid grid-cols-2 gap-3">
          <div class="bg-[#F8F7F5] border border-[#E5E7EB] rounded-2xl p-4 text-center">
            <span class="font-display text-2xl font-bold text-[#E4002B] block">100%</span>
            <span class="text-[11px] font-bold text-neutral-600">Need &amp; Merit Based</span>
          </div>
          <div class="bg-[#F8F7F5] border border-[#E5E7EB] rounded-2xl p-4 text-center">
            <span class="font-display text-2xl font-bold text-[#E4002B] block">Nationwide</span>
            <span class="text-[11px] font-bold text-neutral-600">Partner Campuses</span>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <!-- FAQ Accordion -->
        <div class="lg:col-span-6 bg-white border border-[#E5E7EB] rounded-2xl p-5 sm:p-6 shadow-2xs space-y-3">
          <h3 class="font-display text-xl font-bold uppercase text-[#18181B] mb-2">Program Eligibility &amp; FAQs</h3>
          ${FAQS.map((item, idx) => {
            const isOpen = scholarshipState.openFaqIndex === idx;
            return `
              <div class="scholarship-faq-item border border-[#E5E7EB] rounded-xl overflow-hidden" data-open="${isOpen}">
                <button type="button" data-faq-idx="${idx}" class="sch-faq-btn w-full p-4 bg-[#F8F7F5] hover:bg-[#FFF5F6] flex items-center justify-between gap-3 text-left cursor-pointer">
                  <span class="text-xs sm:text-sm font-bold text-[#18181B]">${item.q}</span>
                  <i data-lucide="chevron-down" class="faq-chevron w-4 h-4 text-[#E4002B] shrink-0"></i>
                </button>
                ${isOpen ? `<div class="p-4 bg-white text-xs sm:text-sm text-neutral-600 leading-relaxed border-t border-[#E5E7EB]">${item.a}</div>` : ''}
              </div>
            `;
          }).join('')}
        </div>

        <!-- Student Inquiry Form -->
        <div class="lg:col-span-6 bg-white border border-[#E5E7EB] rounded-2xl p-5 sm:p-6 shadow-2xs">
          ${scholarshipState.submitted ? `
            <div class="text-center py-8">
              <div class="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto mb-3">
                <i data-lucide="check" class="w-6 h-6"></i>
              </div>
              <h3 class="font-display text-2xl font-bold uppercase text-[#18181B]">Scholarship Inquiry Logged</h3>
              <p class="text-xs sm:text-sm text-neutral-600 mt-2">This is a concept prototype preview. No external application was transmitted.</p>
              <button type="button" id="sch-reset-btn" class="mt-5 bg-[#E4002B] hover:bg-[#B80022] text-white font-bold px-5 py-2.5 rounded-xl text-xs uppercase cursor-pointer">
                Submit Another Inquiry
              </button>
            </div>
          ` : `
            <h3 class="font-display text-xl font-bold uppercase text-[#18181B] mb-1">Student Inquiry Form (Demo)</h3>
            <p class="text-xs text-neutral-500 mb-4">Check upcoming scholarship cycle details for your university.</p>
            <form id="sch-inquiry-form" class="space-y-3.5">
              <div>
                <label for="sch-name" class="block text-[11px] font-bold uppercase text-neutral-600 mb-1">Student Full Name</label>
                <input id="sch-name" type="text" required placeholder="e.g. Bilal Ahmed" class="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F5] border border-[#E5E7EB] rounded-xl focus:outline-none focus:border-[#E4002B]" />
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label for="sch-city" class="block text-[11px] font-bold uppercase text-neutral-600 mb-1">City</label>
                  <select id="sch-city" class="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F5] border border-[#E5E7EB] rounded-xl focus:outline-none focus:border-[#E4002B]">
                    ${Object.keys(app.CITY_CONFIG).map((c) => `<option value="${c}">${c}</option>`).join('')}
                  </select>
                </div>
                <div>
                  <label for="sch-degree" class="block text-[11px] font-bold uppercase text-neutral-600 mb-1">Degree Program</label>
                  <input id="sch-degree" type="text" required placeholder="BS Computer Science" class="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F5] border border-[#E5E7EB] rounded-xl focus:outline-none focus:border-[#E4002B]" />
                </div>
              </div>
              <button type="submit" class="w-full bg-[#E4002B] hover:bg-[#B80022] text-white font-bold py-3 rounded-xl text-xs uppercase tracking-wide cursor-pointer">
                Submit Scholarship Inquiry
              </button>
            </form>
          `}
        </div>
      </div>
    `;

    if (window.lucide) window.lucide.createIcons();
  }

  app.pages.scholarship = {
    init() {
      const root = document.getElementById('scholarship-root');
      if (!root) return;

      root.addEventListener('click', (e) => {
        const faqBtn = e.target.closest('.sch-faq-btn');
        if (faqBtn) {
          const idx = Number(faqBtn.dataset.faqIdx);
          scholarshipState.openFaqIndex = scholarshipState.openFaqIndex === idx ? -1 : idx;
          render();
          return;
        }
        if (e.target.closest('#sch-reset-btn')) {
          scholarshipState.submitted = false;
          render();
        }
      });

      root.addEventListener('submit', (e) => {
        if (e.target.id !== 'sch-inquiry-form') return;
        e.preventDefault();
        scholarshipState.submitted = true;
        render();
        app.showToast('Scholarship inquiry submitted (Demo)');
      });
    },
    onEnter() { render(); }
  };
})(window.KFCApp);
