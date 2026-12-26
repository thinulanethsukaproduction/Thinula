/* =====================================================================
   Thinula Nethsuka Production v2.0 — Main Frontend App
   Connects to Supabase automatically when js/config.js has valid keys.
   ===================================================================== */

const CFG = window.TN_CONFIG || {};
const WA_NUM = CFG.WHATSAPP_NUMBER || '94706888055';

let sb = null;
if (window.supabase && CFG.SUPABASE_URL && CFG.SUPABASE_ANON_KEY) {
  sb = window.supabase.createClient(CFG.SUPABASE_URL, CFG.SUPABASE_ANON_KEY);
}

/* ---------- Bilingual Dictionary (EN / SI) ---------- */
const I18N = {
  en: {
    nav_services: 'Services',
    nav_packages: 'Packages',
    nav_about: 'About',
    nav_portfolio: 'Portfolio',
    nav_reviews: 'Reviews',
    nav_availability: 'Dates',
    nav_quote: 'Request Quote',
    hero_badge: 'Founder & CEO · Solo Production House',
    hero_title_1: 'Young Vision.',
    hero_title_2: 'Broadcast Precision.',
    hero_desc: 'Led solely by Thinula Nethsuka — delivering Full HD, 4K & 8K visual production, editorial photography, droneography, and multi-camera live broadcasting across Sri Lanka.',
    hero_cta_quote: 'Request Quotation',
    hero_cta_pkg: 'Explore Packages',
    hero_cta_wa: 'WhatsApp Us',
    services_eyebrow: 'Core Disciplines',
    services_title: 'Built for Clarity at Every Resolution',
    services_subtitle: 'All coverages are quoted individually based on hours, camera count, and resolution requirements — never one-size-fits-all pricing.',
    pkg_eyebrow: 'Tailored Collections',
    pkg_title: 'Packages & Coverage Options',
    pkg_subtitle: 'Select a collection tab, then click any package to inspect full inclusions. All packages are quoted on request via WhatsApp.',
    tab_wedding: 'Wedding Collection',
    tab_general: 'General Events',
    about_eyebrow: 'Founder & CEO',
    about_desc: 'I am Thinula Nethsuka — the Founder & CEO driving Thinula Nethsuka Production. With 3–4+ years of hands-on experience in both live broadcast engineering and creative visual storytelling, I bring young energy, certified technical discipline, and calm execution to every camera, switcher, and shoot.',
    portfolio_eyebrow: 'Real Frames · Zero Stock',
    portfolio_title: 'Selected Work & Gear',
    portfolio_subtitle: 'Authentic frames captured on real Sri Lankan productions and live broadcast setups.',
    rev_eyebrow: 'Google & Client Feedback',
    rev_title: 'Verified Client Reviews',
    rev_subtitle: 'Only genuine, admin-verified reviews are published here.',
    cal_eyebrow: 'Live Schedule',
    cal_title: 'Date Availability',
    cal_subtitle: 'Sri Lanka time (Asia/Colombo). Click an available green date to pre-fill your quotation request.',
    quote_eyebrow: 'Custom Quotation',
    quote_title: 'Request Your Tailored Quote',
    quote_subtitle: 'No fixed prices displayed — submit your event specs to receive a direct quotation on WhatsApp (+94 70 688 8055).',
  },
  si: {
    nav_services: 'සේවාවන්',
    nav_packages: 'පැකේජ',
    nav_about: 'මා ගැන',
    nav_portfolio: 'නිර්මාණ',
    nav_reviews: 'අදහස්',
    nav_availability: 'දින',
    nav_quote: 'මිල ගණන්',
    hero_badge: 'නිර්මාතෘ සහ CEO · තනිව මෙහෙයවන නිෂ්පාදන ආයතනය',
    hero_title_1: 'තරුණ දැක්ම.',
    hero_title_2: 'විකාශන නිරවද්‍යතාවය.',
    hero_desc: 'Thinula Nethsuka විසින් තනිව මෙහෙයවන — Full HD, 4K සහ 8K දෘශ්‍ය නිෂ්පාදන, ඡායාරූපකරණය, ඩ්‍රෝන් ආවරණය සහ බහු-කැමරා සජීවී විකාශන සේවාවන්.',
    hero_cta_quote: 'මිල ගණන් විමසන්න',
    hero_cta_pkg: 'පැකේජ බලන්න',
    hero_cta_wa: 'WhatsApp පණිවිඩයක්',
    services_eyebrow: 'ප්‍රධාන අංශ',
    services_title: 'ඕනෑම Resolution එකකින් ඉහළම තත්ත්වය',
    services_subtitle: 'සෑම උත්සවයක්ම කාලය, කැමරා ගණන සහ අවශ්‍යතාවය අනුව වෙන වෙනම ඇස්තමේන්තු කරනු ලැබේ.',
    pkg_eyebrow: 'විශේෂ පැකේජ එකතුව',
    pkg_title: 'පැකේජ සහ ආවරණ විස්තර',
    pkg_subtitle: 'Wedding හෝ General Events තෝරා, ඕනෑම පැකේජයක් මත ක්ලික් කර සම්පූර්ණ විස්තර බලන්න. මිල ගණන් WhatsApp හරහා ලබාගත හැක.',
    tab_wedding: 'Wedding Collection',
    tab_general: 'General Events',
    about_eyebrow: 'නිර්මාතෘ සහ CEO',
    about_desc: 'මම Thinula Nethsuka — Thinula Nethsuka Production හි නිර්මාතෘ සහ CEO. වසර 3–4+ ප්‍රායෝගික අත්දැකීම් සමඟ ඡායාරූපකරණය, වීඩියෝකරණය, සංස්කරණය සහ බහු-කැමරා සජීවී විකාශන ක්ෂේත්‍රයන්හි තරුණ ජවය සහ නිවැරදි තාක්ෂණික දැනුම මුසු කරමින් සෑම උත්සවයක්ම සාර්ථකව නිම කරමි.',
    portfolio_eyebrow: 'සැබෑ නිර්මාණ',
    portfolio_title: 'තෝරාගත් ඡායාරූප හා උපකරණ',
    portfolio_subtitle: 'සැබෑ උත්සව සහ සජීවී විකාශනවලදී ලබාගත් අව්‍යාජ ඡායාරූප.',
    rev_eyebrow: 'සේවාදායක අදහස්',
    rev_title: 'Verified Client Reviews',
    rev_subtitle: 'පරිපාලක විසින් තහවුරු කළ සැබෑ අදහස් පමණක් මෙහි පළ කෙරේ.',
    cal_eyebrow: 'සජීවී කාලසටහන',
    cal_title: 'දින පවතින ආකාරය',
    cal_subtitle: 'ශ්‍රී ලංකා වේලාව (Asia/Colombo). පෝරමය පිරවීමට කොළ පාට දිනයක් මත ක්ලික් කරන්න.',
    quote_eyebrow: 'මිල ඇස්තමේන්තුව',
    quote_title: 'ඔබේ උත්සවයට ගැලපෙන මිල ගණන් විමසන්න',
    quote_subtitle: 'ස්ථාවර මිල පෙන්වන්නේ නැත — විස්තර යවා WhatsApp (+94 70 688 8055) හරහා කෙලින්ම quotation එක ලබාගන්න.',
  }
};

let currentLang = 'en';
document.getElementById('langToggle')?.addEventListener('click', () => {
  currentLang = currentLang === 'en' ? 'si' : 'en';
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const val = I18N[currentLang][el.getAttribute('data-i18n')];
    if (val) el.textContent = val;
  });
  document.getElementById('langToggle').textContent = currentLang === 'en' ? 'සිංහල' : 'EN';
});

/* ---------- Mobile Nav ---------- */
const navbar = document.getElementById('navbar');
document.getElementById('mobileToggle')?.addEventListener('click', () => navbar.classList.toggle('menu-open'));
document.querySelectorAll('.nav-links a').forEach((a) => a.addEventListener('click', () => navbar.classList.remove('menu-open')));

/* ---------- Original Package Collections (Zero Prices Shown) ---------- */
const PACKAGES = {
  wedding: [
    {
      id: 'w-silver',
      tier: 'Wedding Tier 01',
      name: 'Silver Coverage',
      summary: 'Clean, focused coverage for intimate wedding celebrations.',
      resolution: 'Full HD / 4K Option',
      inclusions: [
        'Full event ceremony photography',
        'Single-camera cinematic highlight film',
        'Online private photo gallery delivery',
        'Color-graded digital master files',
        'Direct WhatsApp coordination',
        'Custom coverage hours on request'
      ]
    },
    {
      id: 'w-gold',
      tier: 'Wedding Tier 02',
      name: 'Gold Coverage',
      summary: 'Balanced photography and cinematography for full-day weddings.',
      resolution: '4K Cinema Workflow',
      inclusions: [
        'Full-day editorial wedding photography',
        '4K cinematic highlight film & teaser',
        'Social-ready vertical reels',
        'Dedicated audio capture for key vows',
        'Enhanced portrait retouching',
        'Custom album layout options'
      ]
    },
    {
      id: 'w-platinum',
      tier: 'Wedding Tier 03',
      name: 'Platinum Coverage',
      summary: 'Flagship multi-angle coverage with optional aerial & live add-ons.',
      resolution: '4K / 8K Option',
      inclusions: [
        'Extended multi-angle photography coverage',
        '4K / 8K cinematic documentary + highlight',
        'Same-day teaser / express social reels',
        'Aerial drone coverage (permit permitting)',
        'Optional live stream feed for overseas family',
        'Priority post-production grading & editing'
      ]
    },
    {
      id: 'w-preshoot',
      tier: 'Wedding Tier 04',
      name: 'Pre-Shoot & Engagement',
      summary: 'Story-driven outdoor or studio couple session before the big day.',
      resolution: '4K Cinema Option',
      inclusions: [
        'Location scouting & lighting planning',
        'Full editorial portrait photography set',
        'Short cinematic save-the-date reel',
        'Retouched high-resolution gallery',
        'Drone aerial establishing shots (optional)',
        'Flexible golden-hour scheduling'
      ]
    },
    {
      id: 'w-homecoming',
      tier: 'Wedding Tier 05',
      name: 'Homecoming & Reception',
      summary: 'Vibrant evening celebration coverage with stage & dance energy.',
      resolution: '4K Low-Light Setup',
      inclusions: [
        'Low-light fast-prime lens photography',
        'Reception highlight edit & vertical reel',
        'Couple portraits & family group coverage',
        'Stage lighting & ambience capture',
        'Optional live feed to family abroad',
        'Fast digital preview turnaround'
      ]
    },
    {
      id: 'w-suite',
      tier: 'Wedding Tier 06',
      name: 'Complete Multi-Day Suite',
      summary: 'Bespoke coverage combining pre-shoot, wedding, homecoming & more.',
      resolution: 'Full HD / 4K / 8K',
      inclusions: [
        'Custom bundled coverage across all days',
        'Dedicated photography & cinema pipeline',
        'Aerial drone & multi-camera live options',
        'Unified color grading across every film',
        'Full master archive backup',
        'Tailored technical rider & quote'
      ]
    }
  ],
  general: [
    {
      id: 'g-cultural',
      tier: 'Event 01',
      name: 'Cultural & Religious',
      summary: 'Peraheras, Pirith, Katina, Almsgivings & traditional ceremonies.',
      resolution: 'Full HD / 4K Live',
      inclusions: [
        'Respectful low-light ceremony photography',
        'Multi-camera live broadcasting to YouTube/FB',
        'Clean mixer-fed audio capture',
        'Highlight film & archive recording',
        'Aerial drone views (permit permitting)',
        'Island-wide scheduling'
      ]
    },
    {
      id: 'g-school',
      tier: 'Event 02',
      name: 'School & Academic',
      summary: 'Prize givings, sports meets, concerts & annual functions.',
      resolution: 'Full HD / 4K Stream',
      inclusions: [
        'Multi-camera stage & audience switching',
        'Live broadcast with graphics/titles',
        'Event photography & award stage stills',
        'Full-length documentary archive',
        'Quick highlight reel for social channels',
        'Tailored academic quotations'
      ]
    },
    {
      id: 'g-corporate',
      tier: 'Event 03',
      name: 'Corporate & Summits',
      summary: 'Conferences, launches, AGMs, hybrid streams & brand events.',
      resolution: 'Full HD / 4K / 8K',
      inclusions: [
        'Broadcast-grade OBS live switching',
        'Speaker & panel audio feed integration',
        'Branded lower-thirds & slide picture-in-picture',
        'Corporate event stills & keynote reels',
        'Redundant local recording backup',
        'Venue power/network technical check'
      ]
    },
    {
      id: 'g-birthday',
      tier: 'Event 04',
      name: 'Birthdays & Family',
      summary: 'Milestone birthdays, anniversaries & intimate family gatherings.',
      resolution: '4K Cinema Option',
      inclusions: [
        'Candid family & celebration photography',
        'Short cinematic recap film',
        'Decor, cake & toast highlights',
        'Vertical reel ready for Instagram/TikTok',
        'Fast online gallery delivery',
        'Custom hours on request'
      ]
    },
    {
      id: 'g-concert',
      tier: 'Event 05',
      name: 'Concerts & DJ Nights',
      summary: 'Live performances, outdoor festivals, stage lights & energy.',
      resolution: '4K / 8K Option',
      inclusions: [
        'Dynamic stage & crowd cinematography',
        'Optional multi-camera live broadcast',
        'Low-light fast lens photography',
        'High-energy promo aftermovie reel',
        'Audio board feed sync',
        'Aerial crowd shots (safety permitting)'
      ]
    },
    {
      id: 'g-opening',
      tier: 'Event 06',
      name: 'House Warmings & Openings',
      summary: 'New homes, showrooms, studios & ribbon-cutting ceremonies.',
      resolution: '4K Architecture',
      inclusions: [
        'Interior & exterior wide-angle stills',
        'Ceremonial ribbon-cutting coverage',
        'Promo walkthrough reel for business launch',
        'Optional aerial exterior drone shots',
        'Clean editing & color grading',
        'Request custom quote on WhatsApp'
      ]
    }
  ]
};

const pkgGridEl = document.getElementById('pkgGrid');
const pkgDetailEl = document.getElementById('pkgDetail');
const pkgTabs = document.querySelectorAll('.pkg-tab');
let activeCollection = 'wedding';

function renderPackageGrid() {
  if (!pkgGridEl || !pkgDetailEl) return;
  pkgDetailEl.classList.add('hidden');
  pkgGridEl.classList.remove('hidden');
  pkgGridEl.innerHTML = PACKAGES[activeCollection]
    .map(
      (p) => `
      <article class="pkg-card" data-pkg-id="${p.id}">
        <div>
          <div class="pkg-tier">${p.tier}</div>
          <h3>${p.name}</h3>
          <p>${p.summary}</p>
        </div>
        <div class="pkg-card-foot">
          <span style="color: var(--text-muted);">${p.resolution}</span>
          <span class="quote-pill">View Details →</span>
        </div>
      </article>`
    )
    .join('');

  pkgGridEl.querySelectorAll('.pkg-card').forEach((card) => {
    card.addEventListener('click', () => openPackageDetail(card.getAttribute('data-pkg-id')));
  });
}

function openPackageDetail(pkgId) {
  const pkg = PACKAGES[activeCollection].find((x) => x.id === pkgId);
  if (!pkg) return;
  const waMsg = encodeURIComponent(
    `*Quotation Request — Thinula Nethsuka Production*\n\n• Collection: ${
      activeCollection === 'wedding' ? 'Wedding Collection' : 'General Events'
    }\n• Package: ${pkg.name}\n• Resolution: ${pkg.resolution}\n\nPlease share availability and a custom quotation.`
  );
  pkgGridEl.classList.add('hidden');
  pkgDetailEl.classList.remove('hidden');
  pkgDetailEl.innerHTML = `
    <div class="pkg-detail-top">
      <button type="button" class="btn btn-outline btn-sm" id="pkgBackBtn">← Back to ${
        activeCollection === 'wedding' ? 'Wedding Collection' : 'General Events'
      }</button>
      <span class="res-badge">${pkg.resolution}</span>
    </div>
    <div class="pkg-tier" style="font-size:0.78rem;font-weight:700;text-transform:uppercase;letter-spacing:0.14em;color:var(--accent-bright);margin-bottom:6px;">${pkg.tier}</div>
    <h3>${pkg.name}</h3>
    <p style="color:var(--text-muted);max-width:650px;">${pkg.summary} Pricing is customized per event — request your official quotation directly below.</p>
    <ul class="pkg-detail-list">
      ${pkg.inclusions.map((inc) => `<li>${inc}</li>`).join('')}
    </ul>
    <div class="pkg-detail-actions">
      <a href="https://wa.me/${WA_NUM}?text=${waMsg}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp">Request Quotation on WhatsApp</a>
      <button type="button" class="btn btn-primary" id="pkgPrefillBtn">Fill Quotation Form</button>
    </div>
  `;

  document.getElementById('pkgBackBtn')?.addEventListener('click', renderPackageGrid);
  document.getElementById('pkgPrefillBtn')?.addEventListener('click', () => {
    const pkgInput = document.getElementById('packageName');
    if (pkgInput) pkgInput.value = `${activeCollection === 'wedding' ? 'Wedding' : 'General'} — ${pkg.name}`;
    document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' });
  });
}

pkgTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    pkgTabs.forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    activeCollection = tab.getAttribute('data-collection');
    renderPackageGrid();
  });
});
renderPackageGrid();

/* ---------- Portfolio Filter & Lightbox ---------- */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCap = document.getElementById('lightboxCap');

function bindLightbox(container) {
  container.querySelectorAll('.portfolio-item').forEach((item) => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      const title = item.querySelector('h4')?.textContent || '';
      const cat = item.querySelector('span')?.textContent || '';
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCap.textContent = `${cat} — ${title}`;
      lightbox.classList.add('open');
    });
  });
}
bindLightbox(document);

document.querySelectorAll('.filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.getAttribute('data-filter');
    document.querySelectorAll('.portfolio-item').forEach((item) => {
      const show = filter === 'all' || item.getAttribute('data-category') === filter;
      item.classList.toggle('hidden', !show);
    });
  });
});

document.getElementById('lightboxClose')?.addEventListener('click', () => lightbox.classList.remove('open'));
lightbox?.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.classList.remove('open'); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') lightbox.classList.remove('open'); });

/* ---------- Live Sync from Supabase (Dates, Reviews, Extra Portfolio) ---------- */
let bookedDates = [...(CFG.FALLBACK_BOOKED_DATES || [])];
let tentativeDates = [...(CFG.FALLBACK_TENTATIVE_DATES || [])];

async function syncLiveData() {
  if (!sb) return;
  try {
    // 1. Availability
    const { data: dates } = await sb.from('availability').select('event_date, status');
    if (dates) {
      bookedDates = dates.filter((d) => d.status === 'booked').map((d) => d.event_date);
      tentativeDates = dates.filter((d) => d.status === 'tentative').map((d) => d.event_date);
      renderCalendar();
    }
    // 2. Approved Reviews
    const { data: revs } = await sb.from('reviews').select('*').eq('approved', true).order('created_at', { ascending: false });
    const revWrap = document.getElementById('reviewsContainer');
    if (revs && revs.length > 0 && revWrap) {
      revWrap.innerHTML = `<div class="reviews-grid">${revs
        .map(
          (r) => `
        <article class="review-card">
          <div class="review-head">
            <div class="review-stars">${'★'.repeat(r.rating || 5)}</div>
            <span class="g-badge">${r.source || 'Google'} Verified</span>
          </div>
          <p>"${r.review_text}"</p>
          <div class="review-author">
            <strong>${r.client_name}</strong>
            <span>${r.event_label || 'Client'}</span>
          </div>
        </article>`
        )
        .join('')}</div>`;
    }
    // 3. Dynamic Portfolio Additions
    const { data: pItems } = await sb.from('portfolio_items').select('*').order('created_at', { ascending: false });
    const pGrid = document.getElementById('portfolioGrid');
    if (pItems && pItems.length > 0 && pGrid) {
      const html = pItems
        .map(
          (p) => `
        <div class="portfolio-item" data-category="${p.category}">
          <img src="${p.image_url}" alt="${p.title}" loading="lazy" />
          <div class="portfolio-caption">
            <span>${p.category}</span>
            <h4>${p.title}</h4>
          </div>
        </div>`
        )
        .join('');
      pGrid.insertAdjacentHTML('afterbegin', html);
      bindLightbox(pGrid);
    }
  } catch (err) {
    console.warn('Supabase sync skipped:', err.message);
  }
}

/* ---------- Availability Calendar ---------- */
const calMonthEl = document.getElementById('calMonth');
const calDaysEl = document.getElementById('calDays');
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const today = new Date();
let viewYear = today.getFullYear();
let viewMonth = today.getMonth();
let selectedDateStr = '';

function pad(n) { return String(n).padStart(2, '0'); }

function renderCalendar() {
  if (!calMonthEl || !calDaysEl) return;
  calMonthEl.textContent = `${MONTHS[viewMonth]} ${viewYear}`;
  calDaysEl.innerHTML = '';
  const firstDay = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const todayMid = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  for (let i = 0; i < firstDay; i++) {
    const empty = document.createElement('div');
    empty.className = 'cal-day empty';
    calDaysEl.appendChild(empty);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const dateObj = new Date(viewYear, viewMonth, d);
    const dateStr = `${viewYear}-${pad(viewMonth + 1)}-${pad(d)}`;
    const cell = document.createElement('button');
    cell.type = 'button';
    cell.textContent = d;

    if (dateObj < todayMid) { cell.className = 'cal-day past'; cell.disabled = true; }
    else if (bookedDates.includes(dateStr)) { cell.className = 'cal-day booked'; cell.disabled = true; }
    else if (tentativeDates.includes(dateStr)) { cell.className = 'cal-day tentative'; cell.disabled = true; }
    else {
      cell.className = 'cal-day available' + (dateStr === selectedDateStr ? ' selected' : '');
      cell.addEventListener('click', () => {
        selectedDateStr = dateStr;
        const input = document.getElementById('eventDate');
        if (input) input.value = dateStr;
        renderCalendar();
        document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' });
      });
    }
    calDaysEl.appendChild(cell);
  }
}

document.getElementById('prevMonth')?.addEventListener('click', () => {
  viewMonth--; if (viewMonth < 0) { viewMonth = 11; viewYear--; } renderCalendar();
});
document.getElementById('nextMonth')?.addEventListener('click', () => {
  viewMonth++; if (viewMonth > 11) { viewMonth = 0; viewYear++; } renderCalendar();
});
renderCalendar();
syncLiveData();

/* ---------- Quotation Form -> Supabase + WhatsApp Draft ---------- */
document.getElementById('quoteForm')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const payload = {
    full_name: document.getElementById('fullName').value.trim(),
    phone: document.getElementById('phone').value.trim(),
    email: document.getElementById('email').value.trim() || null,
    event_type: document.getElementById('eventType').value,
    package_name: document.getElementById('packageName').value.trim() || null,
    event_date: document.getElementById('eventDate').value || null,
    location: document.getElementById('location').value.trim(),
    resolution: document.getElementById('resolution').value,
    services: Array.from(document.querySelectorAll('input[name="services"]:checked')).map((el) => el.value),
    notes: document.getElementById('notes').value.trim() || null
  };

  if (sb) {
    try { await sb.from('inquiries').insert([payload]); } catch (err) { console.warn(err); }
  }

  const lines = [
    '*Quotation Request — Thinula Nethsuka Production*',
    '',
    `• Name: ${payload.full_name}`,
    `• Contact: ${payload.phone}`,
    payload.email ? `• Email: ${payload.email}` : null,
    `• Event Type: ${payload.event_type}`,
    payload.package_name ? `• Package: ${payload.package_name}` : null,
    `• Resolution: ${payload.resolution}`,
    payload.event_date ? `• Date: ${payload.event_date}` : null,
    `• Location: ${payload.location}`,
    payload.services.length ? `• Services: ${payload.services.join(', ')}` : null,
    payload.notes ? `• Notes: ${payload.notes}` : null,
  ].filter(Boolean);

  window.open(`https://wa.me/${WA_NUM}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener,noreferrer');

  const st = document.getElementById('formStatus');
  if (st) {
    st.textContent = sb
      ? 'Saved to studio desk & WhatsApp draft opened!'
      : 'WhatsApp quotation draft opened! Press Send in WhatsApp.';
    st.classList.add('show');
  }
});
