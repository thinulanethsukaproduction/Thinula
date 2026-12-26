/* ==========================================================
   Thinula Nethsuka Production — Interactive App Logic
   Edit BOOKED_DATES and TENTATIVE_DATES below to update
   your availability calendar (format: 'YYYY-MM-DD').
   ========================================================== */

const WHATSAPP_NUMBER = '94706888055';

const BOOKED_DATES = [
  // Example: '2026-12-31'
];

const TENTATIVE_DATES = [
  // Example: '2027-01-15'
];

/* ---------- Bilingual Dictionary (EN / SI) ---------- */
const I18N = {
  en: {
    nav_services: 'Services',
    nav_about: 'About',
    nav_portfolio: 'Portfolio',
    nav_availability: 'Availability',
    nav_faq: 'FAQ',
    nav_quote: 'Request a Quote',
    hero_badge: 'Island-Wide Service · Sri Lanka',
    hero_title_1: 'Precision in Every Frame.',
    hero_title_2: 'Power in Every Live.',
    hero_desc: 'Technical direction, multi-camera live broadcasting, editorial wedding photography, cinematography, and aerial drone production across Sri Lanka.',
    hero_cta_quote: 'Request a Quote',
    hero_cta_work: 'Explore Portfolio',
    hero_cta_wa: 'WhatsApp Us',
    pillar_1: 'Multi-Camera Live Switching',
    pillar_2: 'OBS Broadcast Engineering',
    pillar_3: 'Cinema & Wedding Coverage',
    pillar_4: 'Aerial Drone Production',
    services_eyebrow: 'What We Do',
    services_title: 'Complete Visual & Live Broadcast Production',
    services_subtitle: 'From high-pressure multi-camera live streams and corporate functions to timeless weddings, cultural festivals, and cinematic event films.',
    srv1_tag: 'Live Broadcast',
    srv1_title: 'Multi-Camera Live Production',
    srv1_desc: 'Professional camera switching, OBS broadcast engineering, clean audio feeds, and reliable streaming to YouTube or Facebook. Setup depends on venue power and internet stability.',
    srv2_tag: 'Photo Coverage',
    srv2_title: 'Event & Wedding Photography',
    srv2_desc: 'Editorial wedding coverage, pre-shoots, engagements, homecomings, cultural & religious ceremonies, birthdays, and school or corporate events.',
    srv3_tag: 'Video Production',
    srv3_title: 'Cinematography & Reels',
    srv3_desc: 'Story-driven highlight films, full event documentaries, color-graded edits, and vertical reels optimized for Instagram, TikTok, and YouTube.',
    srv4_tag: 'Droneography',
    srv4_title: 'Aerial Drone Coverage',
    srv4_desc: 'Cinematic aerial perspectives for venues, peraheras, outdoor celebrations, and landscapes. Subject to weather, flight safety, and CAASL/property permits.',
    srv_cta: 'Request a Quote →',
    srv_notice: 'Custom quotations are tailored per event. Message us on WhatsApp (+94 70 688 8055) for exact dates, coverage hours, and confirmation.',
    about_eyebrow: 'The Director Behind the Desk',
    about_title: 'Thinula Nethsuka',
    about_role: 'Founder · Technical Director & Head of Live Production',
    about_desc: 'Combining technical broadcast precision with visual storytelling. Based in Gampaha and operating island-wide, Thinula Nethsuka Production delivers dependable multi-camera switching, live streaming, cinematography, and photography for celebrations and major productions across Sri Lanka.',
    portfolio_eyebrow: 'Selected Work',
    portfolio_title: 'Portfolio Gallery',
    portfolio_subtitle: 'Filter by production discipline or click any image to inspect full screen.',
    f_all: 'All Work',
    f_live: 'Live Production',
    f_wedding: 'Weddings',
    f_cinema: 'Cinema',
    f_cultural: 'Cultural',
    f_drone: 'Drone',
    cal_eyebrow: 'Schedule',
    cal_title: 'Date Availability',
    cal_subtitle: 'Displayed in Sri Lanka time (Asia/Colombo). Click any available date to pre-fill the quotation form below.',
    cal_leg_avail: 'Available',
    cal_leg_tent: 'Tentative',
    cal_leg_booked: 'Booked',
    cal_note: 'Submitting an inquiry prepares a WhatsApp draft and does not automatically reserve a date until confirmed.',
    quote_eyebrow: 'Get In Touch',
    quote_title: 'Request a Custom Quotation',
    quote_subtitle: 'Share your event details below. We will open a ready-to-send WhatsApp draft directly to our studio desk.',
    qi_title: 'Direct Studio Contact',
    qi_desc: 'Reach out directly for availability checks, custom multi-camera technical riders, or urgent event inquiries.',
    q_submit: 'Prepare WhatsApp Quotation Draft',
    faq_eyebrow: 'Questions',
    faq_title: 'Frequently Asked Questions',
    faq_subtitle: 'Quick answers about booking, live production setups, drone rules, and delivery.',
    footer_bio: 'Sri Lankan photography, cinematography, aerial drone coverage, and multi-camera live broadcast production studio based in Gampaha.',
  },
  si: {
    nav_services: 'සේවාවන්',
    nav_about: 'අප ගැන',
    nav_portfolio: 'නිර්මාණ',
    nav_availability: 'දින වෙන්කිරීම්',
    nav_faq: 'ප්‍රශ්න',
    nav_quote: 'මිල ගණන්',
    hero_badge: 'දිවයින පුරා සේවාව · ශ්‍රී ලංකාව',
    hero_title_1: 'සෑම රූපරාමුවකම නිරවද්‍යතාවය.',
    hero_title_2: 'සෑම සජීවී විකාශනයකම ශක්තිය.',
    hero_desc: 'ශ්‍රී ලංකාව පුරා උසස් තත්ත්වයේ බහු-කැමරා සජීවී විකාශන (Live Production), විවාහ ඡායාරූපකරණය, සිනමාකරණය සහ ඩ්‍රෝන් නිෂ්පාදන සේවාවන්.',
    hero_cta_quote: 'මිල ගණන් විමසන්න',
    hero_cta_work: 'නිර්මාණ බලන්න',
    hero_cta_wa: 'WhatsApp පණිවිඩයක්',
    pillar_1: 'බහු-කැමරා සජීවී ස්විචින්',
    pillar_2: 'OBS සජීවී විකාශන ඉංජිනේරුකරණය',
    pillar_3: 'සිනමා හා විවාහ ආවරණය',
    pillar_4: 'ගුවන් ඩ්‍රෝන් නිෂ්පාදනය',
    services_eyebrow: 'අපගේ සේවාවන්',
    services_title: 'සම්පූර්ණ දෘශ්‍ය හා සජීවී විකාශන නිෂ්පාදනය',
    services_subtitle: 'විවාහ මංගල්‍යයන්, සංස්කෘතික හා ආගමික උත්සව, පාසල් සහ ආයතනික උත්සව සඳහා වෘත්තීය නිෂ්පාදන සේවාවන්.',
    srv1_tag: 'සජීවී විකාශන',
    srv1_title: 'බහු-කැමරා සජීවී නිෂ්පාදනය',
    srv1_desc: 'වෘත්තීය කැමරා ස්විචින්, OBS විකාශන සැකසුම් සහ YouTube / Facebook සඳහා සුමට සජීවී විකාශනය. විදුලිබලය සහ අන්තර්ජාල ස්ථාවරත්වය මත පදනම් වේ.',
    srv2_tag: 'ඡායාරූපකරණය',
    srv2_title: 'උත්සව හා විවාහ ඡායාරූපකරණය',
    srv2_desc: 'විවාහ උත්සව, පෙර-ඡායාරූප (Pre-shoot), විවාහ ගිවිසගැනීම්, හෝම්කමින්, ආගමික හා සංස්කෘතික උත්සව සහ ආයතනික උත්සව ආවරණය.',
    srv3_tag: 'වීඩියෝ නිෂ්පාදනය',
    srv3_title: 'සිනමාකරණය සහ Reels',
    srv3_desc: 'උත්සව highlight වීඩියෝ, සම්පූර්ණ වාර්තා වැඩසටහන්, වර්ණ සංයෝජනය කළ සංස්කරණ සහ Instagram / TikTok / YouTube සඳහා Reels.',
    srv4_tag: 'ඩ්‍රෝන් ආවරණය',
    srv4_title: 'ගුවන් ඩ්‍රෝන් ඡායාරූපකරණය',
    srv4_desc: 'උත්සව භූමි, පෙරහැර, එළිමහන් උත්සව සහ දර්ශනීය පසුබිම් සඳහා සිනමාත්මක ගුවන් දර්ශන. කාලගුණය සහ CAASL අවසර මත පදනම් වේ.',
    srv_cta: 'මිල ගණන් විමසන්න →',
    srv_notice: 'සෑම උත්සවයක් සඳහාම මිල ගණන් වෙන වෙනම සකස් කෙරේ. නිවැරදි තොරතුරු සඳහා WhatsApp (+94 70 688 8055) අමතන්න.',
    about_eyebrow: 'අපගේ නිර්මාතෘ',
    about_title: 'Thinula Nethsuka',
    about_role: 'නිර්මාතෘ · තාක්ෂණික අධ්‍යක්ෂ සහ සජීවී විකාශන ප්‍රධානී',
    about_desc: 'තාක්ෂණික විකාශන නිරවද්‍යතාවය සහ නිර්මාණශීලී දෘශ්‍ය කතන්දරකරණය එක්තැන් කරමින්, ගම්පහ කේන්ද්‍ර කරගෙන දිවයින පුරා උත්සව සඳහා විශ්වාසවන්ත බහු-කැමරා සජීවී විකාශන, සිනමාකරණය සහ ඡායාරූපකරණ සේවා සපයනු ලැබේ.',
    portfolio_eyebrow: 'තෝරාගත් නිර්මාණ',
    portfolio_title: 'නිර්මාණ එකතුව',
    portfolio_subtitle: 'අංශය අනුව තෝරන්න හෝ රූපයක් මත ක්ලික් කර විශාල කර බලන්න.',
    f_all: 'සියල්ල',
    f_live: 'සජීවී විකාශන',
    f_wedding: 'විවාහ',
    f_cinema: 'සිනමා',
    f_cultural: 'සංස්කෘතික',
    f_drone: 'ඩ්‍රෝන්',
    cal_eyebrow: 'කාලසටහන',
    cal_title: 'දින පවතින ආකාරය',
    cal_subtitle: 'ශ්‍රී ලංකා වේලාව අනුව (Asia/Colombo). පහත මිල ගණන් පෝරමයට දිනය ඇතුළත් කිරීමට ලබාගත හැකි දිනයක් මත ක්ලික් කරන්න.',
    cal_leg_avail: 'ලබාගත හැක',
    cal_leg_tent: 'තාවකාලිකව වෙන්කළ',
    cal_leg_booked: 'වෙන්කර ඇත',
    cal_note: 'පෝරමය යොමු කිරීමෙන් WhatsApp පණිවිඩයක් සකස් වන අතර, අප විසින් තහවුරු කරන තුරු දිනය ස්වයංක්‍රීයව වෙන් නොවේ.',
    quote_eyebrow: 'සම්බන්ධ වන්න',
    quote_title: 'මිල ගණන් ඇස්තමේන්තුවක් ලබාගන්න',
    quote_subtitle: 'ඔබගේ උත්සවයේ විස්තර පහතින් ඇතුළත් කරන්න. WhatsApp හරහා කෙලින්ම යැවීමට පණිවිඩයක් සකස් වේ.',
    qi_title: 'ස්ටුඩියෝ සම්බන්ධතා',
    qi_desc: 'දින වෙන්කිරීම්, සජීවී විකාශන තාක්ෂණික විස්තර හෝ හදිසි උත්සව විමසීම් සඳහා කෙලින්ම අමතන්න.',
    q_submit: 'WhatsApp පණිවිඩය සකස් කරන්න',
    faq_eyebrow: 'නිතර අසන ප්‍රශ්න',
    faq_title: 'වැදගත් තොරතුරු',
    faq_subtitle: 'වෙන්කිරීම්, සජීවී විකාශන සැකසුම්, ඩ්‍රෝන් නීති සහ භාරදීමේ කාලයන් පිළිබඳ විස්තර.',
    footer_bio: 'ගම්පහ කේන්ද්‍ර කරගත් ඡායාරූපකරණය, සිනමාකරණය, ඩ්‍රෝන් ආවරණය සහ බහු-කැමරා සජීවී විකාශන නිෂ්පාදන ආයතනය.',
  }
};

let currentLang = 'en';

function applyLanguage(lang) {
  currentLang = lang;
  const dict = I18N[lang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });
  const toggleBtn = document.getElementById('langToggle');
  if (toggleBtn) toggleBtn.textContent = lang === 'en' ? 'සිංහල' : 'EN';
  document.documentElement.lang = lang === 'en' ? 'en' : 'si';
}

/* ---------- Mobile Navigation ---------- */
const navbar = document.getElementById('navbar');
const mobileToggle = document.getElementById('mobileToggle');
mobileToggle?.addEventListener('click', () => {
  navbar.classList.toggle('menu-open');
});
document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => navbar.classList.remove('menu-open'));
});

/* ---------- Language Toggle ---------- */
document.getElementById('langToggle')?.addEventListener('click', () => {
  applyLanguage(currentLang === 'en' ? 'si' : 'en');
});

/* ---------- Portfolio Filtering ---------- */
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.getAttribute('data-filter');
    portfolioItems.forEach((item) => {
      const cat = item.getAttribute('data-category');
      if (filter === 'all' || cat === filter) {
        item.classList.remove('hidden');
      } else {
        item.classList.add('hidden');
      }
    });
  });
});

/* ---------- Portfolio Lightbox ---------- */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCap = document.getElementById('lightboxCap');
const lightboxClose = document.getElementById('lightboxClose');

portfolioItems.forEach((item) => {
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

function closeLightbox() {
  lightbox.classList.remove('open');
}
lightboxClose?.addEventListener('click', closeLightbox);
lightbox?.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});

/* ---------- Availability Calendar ---------- */
const calMonthEl = document.getElementById('calMonth');
const calDaysEl = document.getElementById('calDays');
const prevMonthBtn = document.getElementById('prevMonth');
const nextMonthBtn = document.getElementById('nextMonth');
const eventDateInput = document.getElementById('eventDate');

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

let today = new Date();
let viewYear = today.getFullYear();
let viewMonth = today.getMonth();
let selectedDateStr = '';

function pad(n) {
  return String(n).padStart(2, '0');
}

function renderCalendar() {
  if (!calMonthEl || !calDaysEl) return;
  calMonthEl.textContent = `${MONTHS[viewMonth]} ${viewYear}`;
  calDaysEl.innerHTML = '';

  const firstDay = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());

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

    if (dateObj < todayMidnight) {
      cell.className = 'cal-day past';
      cell.disabled = true;
    } else if (BOOKED_DATES.includes(dateStr)) {
      cell.className = 'cal-day booked';
      cell.disabled = true;
      cell.title = 'Booked';
    } else if (TENTATIVE_DATES.includes(dateStr)) {
      cell.className = 'cal-day tentative';
      cell.disabled = true;
      cell.title = 'Tentative';
    } else {
      cell.className = 'cal-day available';
      if (dateStr === selectedDateStr) cell.classList.add('selected');
      cell.title = `Select ${dateStr}`;
      cell.addEventListener('click', () => {
        selectedDateStr = dateStr;
        if (eventDateInput) eventDateInput.value = dateStr;
        renderCalendar();
        document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' });
      });
    }
    calDaysEl.appendChild(cell);
  }
}

prevMonthBtn?.addEventListener('click', () => {
  viewMonth--;
  if (viewMonth < 0) {
    viewMonth = 11;
    viewYear--;
  }
  renderCalendar();
});

nextMonthBtn?.addEventListener('click', () => {
  viewMonth++;
  if (viewMonth > 11) {
    viewMonth = 0;
    viewYear++;
  }
  renderCalendar();
});

renderCalendar();

/* ---------- FAQ Accordion ---------- */
document.querySelectorAll('.faq-q').forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const answer = item.querySelector('.faq-a');
    const isOpen = item.classList.contains('open');

    document.querySelectorAll('.faq-item').forEach((other) => {
      other.classList.remove('open');
      other.querySelector('.faq-a').style.maxHeight = null;
    });

    if (!isOpen) {
      item.classList.add('open');
      answer.style.maxHeight = answer.scrollHeight + 'px';
    }
  });
});

/* ---------- Quotation Form -> WhatsApp Draft ---------- */
const quoteForm = document.getElementById('quoteForm');
const formStatus = document.getElementById('formStatus');

quoteForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const fullName = document.getElementById('fullName').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const email = document.getElementById('email').value.trim();
  const eventType = document.getElementById('eventType').value;
  const packageTier = document.getElementById('packageTier').value;
  const eventDate = document.getElementById('eventDate').value;
  const location = document.getElementById('location').value.trim();
  const notes = document.getElementById('notes').value.trim();

  const checkedServices = Array.from(
    document.querySelectorAll('input[name="services"]:checked')
  ).map((el) => el.value);

  const lines = [
    '*Quotation Inquiry — Thinula Nethsuka Production*',
    '',
    `• Name: ${fullName}`,
    `• Contact: ${phone}`,
    email ? `• Email: ${email}` : null,
    `• Event Type: ${eventType}`,
    `• Package Tier: ${packageTier}`,
    `• Event Date: ${eventDate}`,
    `• Location / City: ${location}`,
    checkedServices.length ? `• Services: ${checkedServices.join(', ')}` : null,
    notes ? `• Notes: ${notes}` : null,
    '',
    'Sent via official website.'
  ].filter(Boolean);

  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
  window.open(waUrl, '_blank', 'noopener,noreferrer');

  if (formStatus) {
    formStatus.textContent = currentLang === 'en'
      ? 'WhatsApp draft opened! Please press send in WhatsApp to confirm your inquiry.'
      : 'WhatsApp පණිවිඩය විවෘත විය! විමසීම තහවුරු කිරීමට WhatsApp තුළින් Send කරන්න.';
    formStatus.classList.add('show');
  }
});
