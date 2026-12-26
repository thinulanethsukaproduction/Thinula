/* =====================================================================
   Thinula Nethsuka Production v3.0 — Realtime Live Sync Store & UI
   ===================================================================== */

const CFG = window.TN_CONFIG || {};
const WA_NUM = CFG.WHATSAPP_NUMBER || '94706888055';
const sb = (window.supabase && CFG.SUPABASE_URL && CFG.SUPABASE_ANON_KEY)
  ? window.supabase.createClient(CFG.SUPABASE_URL, CFG.SUPABASE_ANON_KEY)
  : null;

function showToast(msg, isErr = false) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.className = 'toast show' + (isErr ? ' err' : '');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove('show'), 4000);
}

/* ---------- Image Shield Protection (no right-click / drag) ---------- */
document.addEventListener('contextmenu', (e) => {
  if (e.target.closest('.protected-photo')) e.preventDefault();
});
document.addEventListener('dragstart', (e) => {
  if (e.target.closest('.protected-photo')) e.preventDefault();
});

/* ---------- Hero Slideshow ---------- */
const slides = document.querySelectorAll('.hero-slide');
const heroDots = document.getElementById('heroDots');
let slideIdx = 0;

if (slides.length && heroDots) {
  heroDots.innerHTML = Array.from(slides).map((_, i) => `<button type="button" class="hero-dot ${i===0?'active':''}" data-i="${i}" aria-label="Slide ${i+1}"></button>`).join('');
  const setSlide = (idx) => {
    slideIdx = (idx + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('active', i === slideIdx));
    heroDots.querySelectorAll('.hero-dot').forEach((d, i) => d.classList.toggle('active', i === slideIdx));
  };
  heroDots.querySelectorAll('.hero-dot').forEach((d) => d.addEventListener('click', () => setSlide(Number(d.dataset.i))));
  setInterval(() => setSlide(slideIdx + 1), 5200);
}

/* ---------- Scroll to top ---------- */
const topBtn = document.getElementById('topBtn');
window.addEventListener('scroll', () => topBtn?.classList.toggle('show', window.scrollY > 450));
topBtn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ---------- Mobile Nav ---------- */
const navbar = document.getElementById('navbar');
document.getElementById('mobileToggle')?.addEventListener('click', () => navbar.classList.toggle('menu-open'));
document.querySelectorAll('.nav-links a').forEach((a) => a.addEventListener('click', () => navbar.classList.remove('menu-open')));

/* ---------- Language Switcher (EN / SI) ---------- */
const I18N = {
  en: {
    nav_services: 'Services', nav_packages: 'Packages', nav_about: 'Founder', nav_portfolio: 'Portfolio', nav_reviews: 'Reviews', nav_albums: 'Client Albums', nav_quote: 'Request Quote',
    hero_badge: 'Founder & CEO · Solo Production House',
    hero_title_1: 'Young Vision.', hero_title_2: 'Broadcast Precision.',
    hero_desc: 'Thinula Nethsuka Production delivers Full HD, 4K & 8K photography, cinematography, droneography, and multi-camera live broadcasting across Sri Lanka.',
    about_desc: 'I am Thinula Nethsuka — Founder & CEO driving Thinula Nethsuka Production. With 3–4+ years of hands-on experience and certified training in Photography, Videography, and Editing, I bring young energy and disciplined broadcast precision to every event.',
  },
  si: {
    nav_services: 'සේවාවන්', nav_packages: 'පැකේජ', nav_about: 'නිර්මාතෘ', nav_portfolio: 'නිර්මාණ', nav_reviews: 'අදහස්', nav_albums: 'Albums', nav_quote: 'මිල ගණන්',
    hero_badge: 'නිර්මාතෘ සහ CEO · තනිව මෙහෙයවන ආයතනය',
    hero_title_1: 'තරුණ දැක්ම.', hero_title_2: 'විකාශන නිරවද්‍යතාවය.',
    hero_desc: 'Thinula Nethsuka Production — Full HD, 4K සහ 8K ඡායාරූපකරණය, සිනමාකරණය, ඩ්‍රෝන් ආවරණය සහ බහු-කැමරා සජීවී විකාශන සේවාවන්.',
    about_desc: 'මම Thinula Nethsuka — නිර්මාතෘ සහ CEO. වසර 3–4+ ප්‍රායෝගික අත්දැකීම් සහ ඡායාරූපකරණය, වීඩියෝකරණය, සංස්කරණය පිළිබඳ සහතිකපත් සමඟ සෑම උත්සවයක්ම ඉහළම තත්ත්වයෙන් නිම කරමි.',
  }
};
let currentLang = 'en';
let announcementData = { enabled: false, en: '', si: '' };

function renderAnnouncement() {
  const wrap = document.getElementById('announcementBar');
  const track = document.getElementById('marqueeTrack');
  if (!wrap || !track) return;
  const text = (currentLang === 'si' ? (announcementData.si || announcementData.en) : announcementData.en) || '';
  if (announcementData.enabled && text.trim()) {
    wrap.classList.remove('hidden');
    track.textContent = text;
    const dur = Math.max(38, Math.min(220, Math.round(text.length * 0.22)));
    track.style.animationDuration = `${dur}s`;
  } else {
    wrap.classList.add('hidden');
  }
}

document.getElementById('langToggle')?.addEventListener('click', () => {
  currentLang = currentLang === 'en' ? 'si' : 'en';
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const v = I18N[currentLang][el.getAttribute('data-i18n')];
    if (v) el.textContent = v;
  });
  document.getElementById('langToggle').textContent = currentLang === 'en' ? 'සිංහල' : 'EN';
  renderAnnouncement();
});

/* ---------- Interactive Packages (Wedding & General Events + Back Button) ---------- */
const PACKAGES = {
  wedding: [
    { id:'w-silver', tier:'Wedding Tier 01', name:'Silver Coverage', res:'Full HD / 4K', summary:'Focused single-day coverage for intimate wedding milestones.', inclusions:['Full ceremony photography','Single-cam highlight film','Color-graded digital gallery','Direct WhatsApp coordination','Custom coverage hours','Request quote for pricing'] },
    { id:'w-gold', tier:'Wedding Tier 02', name:'Gold Coverage', res:'4K Cinema', summary:'Complete photography & cinematography tailored for full-day weddings.', inclusions:['Full-day editorial photography','4K highlight film & teaser','Vertical social media reel','Dedicated vow audio capture','Enhanced portrait retouching','Custom album layout options'] },
    { id:'w-platinum', tier:'Wedding Tier 03', name:'Platinum Coverage', res:'4K / 8K Option', summary:'Signature multi-angle coverage with optional aerial & live broadcast.', inclusions:['Extended multi-angle photography','4K / 8K film & documentary','Express social teaser reels','Aerial drone (permit permitting)','Optional overseas live stream','Priority color grading'] },
    { id:'w-preshoot', tier:'Wedding Tier 04', name:'Pre-Shoot & Engagement', res:'4K Option', summary:'Creative outdoor golden-hour couple session before the wedding day.', inclusions:['Location & light planning','Editorial portrait gallery','Short cinematic save-the-date reel','Retouched hi-res files','Optional drone shots','Flexible scheduling'] },
    { id:'w-homecoming', tier:'Wedding Tier 05', name:'Homecoming & Reception', res:'4K Low-Light', summary:'Vibrant evening reception coverage with stage & ambience capture.', inclusions:['Low-light prime lens stills','Reception highlight reel','Family & couple portraits','Stage lighting capture','Optional live feed abroad','Fast digital preview'] },
    { id:'w-suite', tier:'Wedding Tier 06', name:'Full Multi-Day Suite', res:'Full HD / 4K / 8K', summary:'Bespoke bundle combining pre-shoot, wedding, homecoming & more.', inclusions:['Multi-day custom bundle','Unified cinema & photo pipeline','Drone & multi-cam live options','Consistent color grading','Master archive backup','Tailored WhatsApp quote'] }
  ],
  general: [
    { id:'g-cultural', tier:'General 01', name:'Cultural & Religious', res:'Full HD / 4K Live', summary:'Perahera, Pirith, Katina & traditional religious ceremonies.', inclusions:['Respectful low-light photography','Multi-cam live stream (YT/FB)','Mixer-fed clean audio','Archive & highlight video','Drone aerials (if permitted)','Island-wide coverage'] },
    { id:'g-school', tier:'General 02', name:'School & Academic', res:'Full HD / 4K Live', summary:'Prize givings, sports meets, concerts & annual functions.', inclusions:['Multi-cam stage switching','Branded live stream titles','Stage & award stills','Documentary edit','Social highlight reel','Tailored school quotation'] },
    { id:'g-corporate', tier:'General 03', name:'Corporate & Summits', res:'Full HD / 4K / 8K', summary:'Conferences, AGMs, launches & hybrid corporate broadcasts.', inclusions:['OBS broadcast switching','Panel audio feed sync','Lower-thirds & slide PiP','Keynote stills & reels','Local redundant recording','Technical site check'] },
    { id:'g-birthday', tier:'General 04', name:'Birthdays & Family', res:'4K Option', summary:'Milestone birthdays, anniversaries & family gatherings.', inclusions:['Candid event photography','Short highlight film','Decor & cake highlights','Vertical Instagram/TikTok reel','Fast online gallery','Flexible hours'] },
    { id:'g-concert', tier:'General 05', name:'Concerts & DJ Nights', res:'4K / 8K Option', summary:'Outdoor shows, music nights & dynamic stage lighting.', inclusions:['Stage & crowd cinema','Optional multi-cam live','Fast low-light stills','Promo aftermovie reel','Audio board sync','Drone (safety permitting)'] },
    { id:'g-opening', tier:'General 06', name:'Openings & House Warmings', res:'4K Architecture', summary:'New homes, studios, showrooms & ribbon cuttings.', inclusions:['Wide interior/exterior stills','Ribbon-cutting coverage','Business promo reel','Optional drone exterior','Clean editing & grading','Custom WhatsApp quote'] }
  ]
};

const pkgGrid = document.getElementById('pkgGrid');
const pkgDetail = document.getElementById('pkgDetail');
let activeCollection = 'wedding';

function renderPackages() {
  if (!pkgGrid || !pkgDetail) return;
  pkgDetail.classList.add('hidden');
  pkgGrid.classList.remove('hidden');
  pkgGrid.innerHTML = PACKAGES[activeCollection].map(p => `
    <article class="pkg-card" data-id="${p.id}">
      <div><div class="pkg-tier">${p.tier}</div><h3>${p.name}</h3><p>${p.summary}</p></div>
      <div class="pkg-card-foot"><span style="color:var(--text-muted)">${p.res}</span><span style="color:var(--emerald-bright)">Details →</span></div>
    </article>`).join('');
  pkgGrid.querySelectorAll('.pkg-card').forEach(c => c.addEventListener('click', () => openPkg(c.dataset.id)));
}

function openPkg(id) {
  const p = PACKAGES[activeCollection].find(x => x.id === id);
  if (!p) return;
  const waMsg = encodeURIComponent(`*Quotation Request — Thinula Nethsuka Production*\n• Collection: ${activeCollection}\n• Package: ${p.name}\n• Resolution: ${p.res}\nPlease share a custom quotation.`);
  pkgGrid.classList.add('hidden');
  pkgDetail.classList.remove('hidden');
  pkgDetail.innerHTML = `
    <div class="pkg-detail-top">
      <button type="button" class="btn btn-outline btn-sm" id="pkgBack">← Back</button>
      <span class="res-badge">${p.res}</span>
    </div>
    <div class="pkg-tier">${p.tier}</div>
    <h3 style="font-family:var(--font-display);font-size:1.9rem;margin-bottom:8px;">${p.name}</h3>
    <p style="color:var(--text-muted)">${p.summary}</p>
    <ul class="pkg-detail-list">${p.inclusions.map(i => `<li>${i}</li>`).join('')}</ul>
    <div style="display:flex;flex-wrap:wrap;gap:10px;">
      <a class="btn btn-whatsapp" target="_blank" rel="noopener" href="https://wa.me/${WA_NUM}?text=${waMsg}">Request Quote on WhatsApp</a>
      <button type="button" class="btn btn-primary" id="pkgFill">Fill Form</button>
    </div>`;
  document.getElementById('pkgBack').addEventListener('click', renderPackages);
  document.getElementById('pkgFill').addEventListener('click', () => {
    document.getElementById('packageName').value = p.name;
    document.getElementById('quote').scrollIntoView({ behavior: 'smooth' });
  });
}

document.querySelectorAll('.pkg-tab').forEach(t => t.addEventListener('click', () => {
  document.querySelectorAll('.pkg-tab').forEach(x => x.classList.remove('active'));
  t.classList.add('active');
  activeCollection = t.dataset.collection;
  renderPackages();
}));
renderPackages();

/* ---------- Zoomable Protected Lightbox ---------- */
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbCap = document.getElementById('lbCap');
let zoom = 1;
const applyZoom = () => { lbImg.style.transform = `scale(${zoom})`; };

function openLightbox(src, caption = '') {
  lbImg.src = src; lbCap.textContent = caption; zoom = 1; applyZoom();
  lightbox.classList.add('open');
}
document.getElementById('lbZoomIn')?.addEventListener('click', () => { zoom = Math.min(3, +(zoom + 0.35).toFixed(2)); applyZoom(); });
document.getElementById('lbZoomOut')?.addEventListener('click', () => { zoom = Math.max(0.7, +(zoom - 0.35).toFixed(2)); applyZoom(); });
document.getElementById('lbReset')?.addEventListener('click', () => { zoom = 1; applyZoom(); });
document.getElementById('lbClose')?.addEventListener('click', () => lightbox.classList.remove('open'));
lightbox?.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.classList.remove('open'); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') lightbox.classList.remove('open'); });

function bindPortfolioClicks() {
  document.querySelectorAll('.portfolio-item').forEach((item) => {
    item.onclick = () => {
      const img = item.querySelector('img');
      openLightbox(img.src, item.querySelector('h4')?.textContent || '');
    };
  });
}
bindPortfolioClicks();

document.querySelectorAll('.filter-btn').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const f = btn.dataset.filter;
  document.querySelectorAll('.portfolio-item').forEach(item => {
    item.classList.toggle('hidden', f !== 'all' && item.dataset.category !== f);
  });
}));

/* ---------- FAQ ---------- */
document.querySelectorAll('.faq-q').forEach(btn => btn.addEventListener('click', () => {
  const a = btn.nextElementSibling;
  const open = a.style.maxHeight;
  document.querySelectorAll('.faq-a').forEach(x => x.style.maxHeight = null);
  if (!open) a.style.maxHeight = a.scrollHeight + 'px';
}));

/* ---------- Calendar ---------- */
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const today = new Date();
let viewY = today.getFullYear(), viewM = today.getMonth(), selectedDate = '';
let availabilityMap = {}; // { 'YYYY-MM-DD': 'booked' | 'tentative' }

function pad(n) { return String(n).padStart(2, '0'); }
function renderCalendar() {
  const el = document.getElementById('calDays');
  const title = document.getElementById('calMonth');
  if (!el || !title) return;
  title.textContent = `${MONTHS[viewM]} ${viewY}`;
  el.innerHTML = '';
  const first = new Date(viewY, viewM, 1).getDay();
  const days = new Date(viewY, viewM + 1, 0).getDate();
  const mid = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  for (let i = 0; i < first; i++) el.innerHTML += '<div class="cal-day empty"></div>';
  for (let d = 1; d <= days; d++) {
    const dt = new Date(viewY, viewM, d);
    const ds = `${viewY}-${pad(viewM + 1)}-${pad(d)}`;
    const btn = document.createElement('button');
    btn.type = 'button'; btn.textContent = d;
    if (dt < mid) { btn.className = 'cal-day past'; btn.disabled = true; }
    else if (availabilityMap[ds] === 'booked') { btn.className = 'cal-day booked'; btn.disabled = true; }
    else if (availabilityMap[ds] === 'tentative') { btn.className = 'cal-day tentative'; btn.disabled = true; }
    else {
      btn.className = 'cal-day available' + (ds === selectedDate ? ' selected' : '');
      btn.onclick = () => {
        selectedDate = ds;
        document.getElementById('eventDate').value = ds;
        renderCalendar();
        document.getElementById('quote').scrollIntoView({ behavior: 'smooth' });
      };
    }
    el.appendChild(btn);
  }
}
document.getElementById('prevMonth')?.addEventListener('click', () => { viewM--; if (viewM < 0) { viewM = 11; viewY--; } renderCalendar(); });
document.getElementById('nextMonth')?.addEventListener('click', () => { viewM++; if (viewM > 11) { viewM = 0; viewY++; } renderCalendar(); });
renderCalendar();

/* ---------- Render Dynamic Supabase Keys ---------- */
const GOOGLE_G_SVG = `<svg width="13" height="13" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>`;

function renderDynamicKey(key, data) {
  if (key === 'announcements' && data) {
    announcementData = data;
    renderAnnouncement();
  }
  if (key === 'availability' && Array.isArray(data)) {
    availabilityMap = {};
    data.forEach(d => { if (d.event_date && d.status) availabilityMap[d.event_date] = d.status; });
    renderCalendar();
  }
  if (key === 'reviews' && Array.isArray(data)) {
    const approved = data.filter(r => r.approved === true);
    const wrap = document.getElementById('reviewsContainer');
    if (wrap && approved.length > 0) {
      wrap.innerHTML = `<div class="reviews-grid">${approved.map(r => `
        <article class="review-card">
          <div class="review-head">
            <div class="review-stars">${'★'.repeat(r.rating || 5)}</div>
            <span class="g-badge">${r.source === 'google' ? GOOGLE_G_SVG + ' Google' : (r.source || 'Verified')}</span>
          </div>
          <p style="font-size:.9rem;color:#d1dad5;margin-bottom:14px;">"${r.review_text}"</p>
          <div><strong style="font-size:.88rem;color:#fff;display:block;">${r.client_name}</strong><span style="font-size:.76rem;color:var(--text-muted)">${r.event_label || 'Verified Client'}</span></div>
        </article>`).join('')}</div>`;
    }
  }
  if (key === 'offers' && Array.isArray(data)) {
    const active = data.filter(o => o.active !== false);
    const sec = document.getElementById('offersSection');
    const grid = document.getElementById('offersGrid');
    if (sec && grid && active.length > 0) {
      sec.classList.remove('hidden');
      grid.className = `offers-grid count-${Math.min(3, active.length)}`;
      grid.innerHTML = active.map(o => `
        <div class="offer-card">
          ${o.image_url ? `<img src="${o.image_url}" class="protected-photo" alt="${o.title}" onclick="openLightbox('${o.image_url}','${o.title}')" />` : ''}
          <div class="offer-body">
            <div><strong style="color:#fff;display:block;">${o.title}</strong><span style="font-size:.82rem;color:var(--text-muted)">${o.subtitle || ''}</span></div>
            <a class="btn btn-whatsapp btn-sm" target="_blank" rel="noopener" href="https://wa.me/${WA_NUM}?text=${encodeURIComponent('Hi! I am interested in offer: ' + o.title)}">WhatsApp</a>
          </div>
        </div>`).join('');
    }
  }
  if (key === 'portfolio' && Array.isArray(data)) {
    const pGrid = document.getElementById('portfolioGrid');
    if (!pGrid) return;
    pGrid.querySelectorAll('.dyn-item').forEach(x => x.remove());
    const html = data.map(p => `
      <div class="portfolio-item dyn-item" data-category="${p.category || 'live'}">
        <img src="${p.image_url}" class="protected-photo" alt="${p.title}" loading="lazy" />
        <div class="portfolio-caption"><span>${p.category || 'Work'}</span><h4>${p.title}</h4></div>
      </div>`).join('');
    pGrid.insertAdjacentHTML('afterbegin', html);
    bindPortfolioClicks();
  }
  if (key === 'videos' && Array.isArray(data)) {
    const sec = document.getElementById('videosSection');
    const grid = document.getElementById('videosGrid');
    if (sec && grid && data.length > 0) {
      sec.classList.remove('hidden');
      grid.innerHTML = data.map(v => `
        <div class="service-card">
          <div class="service-body">
            <span class="pkg-tier">${v.category || 'Film'} · ${v.format || '16:9'}</span>
            <h3>${v.title_en || v.title_si || ''}</h3>
            <p>${v.desc_en || ''}</p>
            ${v.url ? `<a href="${v.url}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">Watch Video →</a>` : ''}
          </div>
        </div>`).join('');
    }
  }
}

async function pullAllPublic() {
  if (!sb) return;
  const { data, error } = await sb.from('studio_sync').select('key, data');
  if (!error && Array.isArray(data)) {
    data.forEach(row => renderDynamicKey(row.key, row.data));
  }
}
if (sb) {
  pullAllPublic();
  sb.channel('tn-live-sync')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'studio_sync' }, (payload) => {
      if (payload.new && payload.new.key) renderDynamicKey(payload.new.key, payload.new.data);
    })
    .subscribe();
  window.addEventListener('focus', pullAllPublic);
}

/* ---------- Public Write a Review Modal (Safe RPC) ---------- */
const revModal = document.getElementById('reviewModal');
document.getElementById('openReviewBtn')?.addEventListener('click', () => revModal.classList.add('open'));
document.getElementById('closeReviewBtn')?.addEventListener('click', () => revModal.classList.remove('open'));
document.getElementById('publicReviewForm')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const payload = {
    client_name: document.getElementById('prName').value.trim(),
    event_label: document.getElementById('prEvent').value.trim(),
    rating: Number(document.getElementById('prRating').value) || 5,
    review_text: document.getElementById('prText').value.trim(),
    source: 'website'
  };
  if (!sb) { showToast('Live database not connected yet.', true); return; }
  const { error } = await sb.rpc('submit_public_review', { review: payload });
  if (error) { showToast('Error: ' + error.message, true); return; }
  showToast('Thank you! Your review was submitted for verification.');
  e.target.reset();
  revModal.classList.remove('open');
});

/* ---------- Quotation / Booking Form (Safe RPC + WhatsApp) ---------- */
const eventTypeSel = document.getElementById('eventType');
const customEventWrap = document.getElementById('customEventWrap');
eventTypeSel?.addEventListener('change', () => {
  customEventWrap?.classList.toggle('hidden', eventTypeSel.value !== 'Other Event');
});

document.getElementById('quoteForm')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const eventType = eventTypeSel.value === 'Other Event'
    ? (document.getElementById('customEvent').value.trim() || 'Other Event')
    : eventTypeSel.value;

  const booking = {
    full_name: document.getElementById('fullName').value.trim(),
    phone: document.getElementById('phone').value.trim(),
    email: document.getElementById('email').value.trim() || null,
    event_type: eventType,
    package_name: document.getElementById('packageName').value.trim() || 'Custom',
    resolution: document.getElementById('resolution').value,
    event_date: document.getElementById('eventDate').value,
    location: document.getElementById('location').value.trim(),
    services: Array.from(document.querySelectorAll('input[name="services"]:checked')).map(x => x.value),
    notes: document.getElementById('notes').value.trim() || null
  };

  if (sb) {
    const { error } = await sb.rpc('submit_public_booking', { booking });
    if (error) showToast('Cloud save warning: ' + error.message, true);
    else showToast('Inquiry saved live to Thinula Nethsuka Production!');
  }

  const msg = [
    '*Quotation Request — Thinula Nethsuka Production*',
    `• Name: ${booking.full_name}`,
    `• Contact: ${booking.phone}`,
    `• Event: ${booking.event_type}`,
    `• Package: ${booking.package_name}`,
    `• Resolution: ${booking.resolution}`,
    `• Date: ${booking.event_date}`,
    `• Location: ${booking.location}`,
    booking.services.length ? `• Services: ${booking.services.join(', ')}` : null,
    booking.notes ? `• Notes: ${booking.notes}` : null,
  ].filter(Boolean).join('\n');

  window.open(`https://wa.me/${WA_NUM}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
});
