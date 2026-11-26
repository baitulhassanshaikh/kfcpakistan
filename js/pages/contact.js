// Page Module: Contact Us (#view-contact)
(function (app) {
  const CONTACT_FAQS = [
    { q: 'How fast is KFC delivery in major cities?', a: 'Typical delivery times range between 25–40 minutes depending on your selected city, branch distance, and peak meal hours.' },
    { q: 'How can I switch my order to Pickup?', a: 'Click PICKUP in the top navbar or open Store Locator to pick a branch near you—all Pickup orders have Rs. 0 delivery fee.' }
  ];

  const contactState = {
    submitted: false,
    openFaq: 0,
    lastSubmittedName: ''
  };

  function render() {
    const root = document.getElementById('contact-root');
    if (!root) return;

    root.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <!-- Support Info & City Coverage -->
        <div class="lg:col-span-5 space-y-4">
          <div class="bg-white border border-[#E5E7EB] rounded-2xl p-5 shadow-2xs space-y-4">
            <div class="flex items-start gap-3">
              <div class="w-10 h-10 rounded-xl bg-[#FFF1F3] text-[#E4002B] flex items-center justify-center shrink-0">
                <i data-lucide="phone-call" class="w-5 h-5"></i>
              </div>
              <div>
                <span class="text-[10px] font-extrabold uppercase tracking-wider text-[#E4002B]">UAN Helpline</span>
                <p class="font-display text-2xl font-bold text-[#18181B]">111-532-532</p>
                <p class="text-xs text-neutral-500">Available daily 11:00 AM – 03:00 AM PKT</p>
              </div>
            </div>

            <div class="pt-4 border-t border-[#E5E7EB] flex items-start gap-3">
              <div class="w-10 h-10 rounded-xl bg-[#F4F4F6] text-[#18181B] flex items-center justify-center shrink-0">
                <i data-lucide="mail" class="w-5 h-5"></i>
              </div>
              <div class="min-w-0">
                <span class="text-[10px] font-extrabold uppercase tracking-wider text-neutral-500">Customer Support Email</span>
                <p class="text-sm font-bold text-[#18181B] break-all">customercare@kfcpakistan.com</p>
                <p class="text-xs text-neutral-500 mt-0.5">Head Office: Clifton, Karachi • Active Region: ${app.state.city}</p>
              </div>
            </div>
          </div>

          <!-- Quick FAQs -->
          <div class="bg-white border border-[#E5E7EB] rounded-2xl p-5 shadow-2xs space-y-3">
            <h3 class="font-display text-lg font-bold uppercase text-[#18181B]">Quick Help FAQs</h3>
            ${CONTACT_FAQS.map((item, idx) => {
              const isOpen = contactState.openFaq === idx;
              return `
                <div class="contact-faq-item border border-[#E5E7EB] rounded-xl overflow-hidden" data-open="${isOpen}">
                  <button type="button" data-contact-faq="${idx}" class="contact-faq-btn w-full p-3.5 bg-[#F8F7F5] flex items-center justify-between gap-2 text-left cursor-pointer">
                    <span class="text-xs font-bold text-[#18181B]">${item.q}</span>
                    <i data-lucide="chevron-down" class="contact-faq-chevron w-4 h-4 text-[#E4002B] shrink-0"></i>
                  </button>
                  ${isOpen ? `<div class="p-3.5 bg-white text-xs text-neutral-600 border-t border-[#E5E7EB] leading-relaxed">${item.a}</div>` : ''}
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Validated Inquiry Form -->
        <div class="lg:col-span-7 bg-white border border-[#E5E7EB] rounded-2xl p-5 sm:p-6 shadow-2xs">
          ${contactState.submitted ? `
            <div class="text-center py-10 px-4 bg-emerald-50 border border-emerald-200 rounded-2xl">
              <div class="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto mb-3">
                <i data-lucide="check" class="w-6 h-6"></i>
              </div>
              <span class="inline-block bg-white border border-emerald-200 text-emerald-800 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full mb-2">
                Concept Prototype Confirmation
              </span>
              <h3 class="font-display text-2xl font-bold uppercase text-[#18181B]">Thank You, ${contactState.lastSubmittedName}!</h3>
              <p class="text-xs sm:text-sm text-neutral-600 mt-2 max-w-md mx-auto">
                Your inquiry for our <strong>${app.state.city}</strong> support desk has been logged in this demo session.
              </p>
              <button type="button" id="contact-new-btn" class="mt-5 bg-[#E4002B] hover:bg-[#B80022] text-white font-bold px-5 py-2.5 rounded-xl text-xs uppercase tracking-wide cursor-pointer">
                Send Another Inquiry
              </button>
            </div>
          ` : `
            <h2 class="font-display text-2xl font-bold uppercase text-[#18181B]">Send Us a Message</h2>
            <p class="text-xs sm:text-sm text-neutral-500 mt-1 mb-5">Share feedback on your meal, pickup branch, or app experience.</p>

            <form id="contact-page-form" class="space-y-4">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label for="c-name" class="block text-xs font-bold uppercase text-neutral-600 mb-1.5">Full Name</label>
                  <input id="c-name" type="text" required minlength="2" placeholder="Ayesha Raza" class="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F5] border border-[#E5E7EB] rounded-xl focus:outline-none focus:border-[#E4002B]" />
                </div>
                <div>
                  <label for="c-phone" class="block text-xs font-bold uppercase text-neutral-600 mb-1.5">Mobile / Email</label>
                  <input id="c-phone" type="text" required minlength="5" placeholder="0300-1234567" class="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F5] border border-[#E5E7EB] rounded-xl focus:outline-none focus:border-[#E4002B]" />
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label for="c-city" class="block text-xs font-bold uppercase text-neutral-600 mb-1.5">City</label>
                  <select id="c-city" class="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F5] border border-[#E5E7EB] rounded-xl focus:outline-none focus:border-[#E4002B]">
                    ${Object.keys(app.CITY_CONFIG).map((c) => `<option value="${c}" ${c === app.state.city ? 'selected' : ''}>${c}</option>`).join('')}
                  </select>
                </div>
                <div>
                  <label for="c-topic" class="block text-xs font-bold uppercase text-neutral-600 mb-1.5">Topic</label>
                  <select id="c-topic" class="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F5] border border-[#E5E7EB] rounded-xl focus:outline-none focus:border-[#E4002B]">
                    <option>Order Feedback</option>
                    <option>Store &amp; Pickup Support</option>
                    <option>Mitao Bhook &amp; Scholarships</option>
                    <option>Merch Store Inquiry</option>
                  </select>
                </div>
              </div>

              <div>
                <label for="c-msg" class="block text-xs font-bold uppercase text-neutral-600 mb-1.5">Message</label>
                <textarea id="c-msg" rows="4" required minlength="5" placeholder="Tell us how we can assist you..." class="w-full px-3.5 py-2.5 text-sm bg-[#F8F7F5] border border-[#E5E7EB] rounded-xl focus:outline-none focus:border-[#E4002B]"></textarea>
              </div>

              <button type="submit" class="w-full bg-[#E4002B] hover:bg-[#B80022] text-white font-bold py-3.5 rounded-xl text-xs sm:text-sm uppercase tracking-wide shadow-sm cursor-pointer">
                Submit Inquiry
              </button>
            </form>
          `}
        </div>
      </div>
    `;

    if (window.lucide) window.lucide.createIcons();
  }

  app.pages.contact = {
    init() {
      const root = document.getElementById('contact-root');
      if (!root) return;

      root.addEventListener('click', (e) => {
        const faqBtn = e.target.closest('.contact-faq-btn');
        if (faqBtn) {
          const idx = Number(faqBtn.dataset.contactFaq);
          contactState.openFaq = contactState.openFaq === idx ? -1 : idx;
          render();
          return;
        }
        if (e.target.closest('#contact-new-btn')) {
          contactState.submitted = false;
          render();
        }
      });

      root.addEventListener('submit', (e) => {
        if (e.target.id !== 'contact-page-form') return;
        e.preventDefault();
        contactState.lastSubmittedName = document.getElementById('c-name').value.trim() || 'Guest';
        contactState.submitted = true;
        render();
        app.showToast('Contact inquiry submitted (Demo)');
      });
    },
    onEnter() { render(); }
  };
})(window.KFCApp);
