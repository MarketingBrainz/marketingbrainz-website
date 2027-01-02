/* ============================================================
   MARKETING BRAINZ — main.js
   Centrale JavaScript voor de hele website.
   Hier wijzig je contactgegevens, menu en social links op één plek.
   ============================================================ */

/* Animaties pas aanzetten als JavaScript werkt */
document.documentElement.classList.add('js');

/* ----- 1. SITE-CONFIGURATIE (pas hier je gegevens aan) ----- */
const SITE = {
    phone: '+31 (0)6 14203116',
    phoneRaw: '+31614203116',
    email: 'info@marketingbrainz.nl',
    address: 'Laat 23 B, 1811 EB Alkmaar',
    hours: 'Ma–Vr 9:00 – 17:00',
    socials: {
        instagram: 'https://www.instagram.com/marketingbrainz/',
        linkedin: 'https://www.linkedin.com/company/98493016/',
        facebook: 'https://www.facebook.com/MarketingBrainz/',
        tiktok: 'https://www.tiktok.com/@marketingbrainz'
    }
};

/* Icoon-bibliotheek (inline SVG) */
const ICON = {
    instagram: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="12" r="5" stroke="currentColor" stroke-width="1.5"/><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor"/></svg>',
    linkedin: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 6a2 2 0 100-4 2 2 0 000 4z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    facebook: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3V2z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    tiktok: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M9 12a4 4 0 104 4V4a5 5 0 005 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};

/* Expertise-submenu (gebruikt in nav-dropdown én footer) */
const EXPERTISES = [
    { name: 'Social Advertising', url: 'social-advertising.html' },
    { name: 'Google Advertising', url: 'google-advertising.html' },
    { name: 'Social Media Beheer', url: 'social-media-beheer.html' },
    { name: 'Branding & Design', url: 'branding-en-design.html' },
    { name: 'AI & Automatisering', url: 'ai-en-automatisering.html' }
];

/* ----- 2. NAVIGATIE OPBOUWEN ----- */
function buildNav(active) {
    const sub = EXPERTISES.map(e => `<li><a href="${e.url}">${e.name}</a></li>`).join('');
    const isExp = active === 'expertises' || EXPERTISES.some(e => e.url === active);
    return `
    <nav class="nav" id="nav">
        <div class="nav-top"><div class="container"><a href="tel:${SITE.phoneRaw}">Bel of app: ${SITE.phone}</a><a href="mailto:${SITE.email}">${SITE.email}</a></div></div>
        <div class="container">
            <a href="index.html" class="nav-logo" aria-label="Marketing Brainz home"><img class="logo-l" src="logo.png" alt="Marketing Brainz"><img class="logo-d" src="logo-dark.png" alt="Marketing Brainz"></a>
            <ul class="nav-links" id="navLinks">
                <li><a href="over-ons.html" class="toplink ${active==='over-ons'?'active':''}">Over ons</a></li>
                <li class="has-dropdown">
                    <a href="expertises.html" class="toplink ${isExp?'active':''}">Expertises
                        <svg class="caret" width="11" height="11" viewBox="0 0 24 24" fill="none"><path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
                    </a>
                    <ul class="dropdown">
                        <li><a href="expertises.html">Alle expertises</a></li>
                        ${sub}
                    </ul>
                </li>
                <li><a href="contact.html" class="toplink ${active==='contact'?'active':''}">Contact</a></li>
                <li><a href="contact.html" class="nav-cta">Even brainstormen?</a></li>
            </ul>
            <button class="menu-toggle" id="menuToggle" aria-label="Menu openen"><span></span><span></span><span></span></button>
        </div>
    </nav>`;
}

/* ----- 3. FOOTER OPBOUWEN ----- */
function buildFooter() {
    const expLinks = EXPERTISES.map(e => `<li><a href="${e.url}">${e.name}</a></li>`).join('');
    const socials = Object.keys(SITE.socials).map(k =>
        `<a href="${SITE.socials[k]}" target="_blank" rel="noopener" aria-label="${k}">${ICON[k]}</a>`).join('');
    return `
    <footer class="footer">
        <div class="container">
            <div class="footer-grid">
                <div class="footer-brand">
                    <img class="logo-l" src="logo.png" alt="Marketing Brainz"><img class="logo-d" src="logo-dark.png" alt="Marketing Brainz">
                    <p>Jouw fullservice online marketing bureau in Alkmaar.</p>
                </div>
                <div class="footer-col">
                    <h4>Expertises</h4>
                    <ul>${expLinks}</ul>
                </div>
                <div class="footer-col">
                    <h4>Menu</h4>
                    <ul>
                        <li><a href="index.html">Home</a></li>
                        <li><a href="over-ons.html">Over ons</a></li>
                        <li><a href="expertises.html">Expertises</a></li>
                        <li><a href="contact.html">Contact</a></li>
                    </ul>
                </div>
                <div class="footer-col">
                    <h4>Contact</h4>
                    <ul>
                        <li><a href="tel:${SITE.phoneRaw}">${SITE.phone}</a></li>
                        <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
                        <li><a href="https://maps.google.com/?q=${encodeURIComponent(SITE.address)}" target="_blank" rel="noopener">${SITE.address}</a></li>
                    </ul>
                </div>
            </div>
            <div class="footer-bottom">
                <span>&copy; ${new Date().getFullYear()} Marketing Brainz. Alle rechten voorbehouden.</span>
                <div class="footer-bottom-links">
                    <a href="privacy.html">Privacybeleid</a>
                    <a href="#" data-cookie-settings>Cookie-instellingen</a>
                </div>
                <div class="footer-socials">${socials}</div>
            </div>
        </div>
    </footer>`;
}

/* ----- 4. INTERACTIES ----- */
function initChrome() {
    const active = document.body.dataset.page || '';
    // Nav + footer injecteren
    const navMount = document.getElementById('nav-mount');
    const footMount = document.getElementById('footer-mount');
    if (navMount) navMount.innerHTML = buildNav(active);
    if (footMount) footMount.innerHTML = buildFooter();

    // Scroll-effect nav
    const nav = document.getElementById('nav');
    const onScroll = () => { if (nav) nav.classList.toggle('scrolled', window.scrollY > 50); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    // Mobiel menu
    const mt = document.getElementById('menuToggle'), nl = document.getElementById('navLinks');
    if (mt && nl) {
        mt.addEventListener('click', () => {
            const open = nl.classList.toggle('open');
            mt.classList.toggle('active', open);
            mt.setAttribute('aria-expanded', open);
            document.body.style.overflow = open ? 'hidden' : '';
        });
        nl.querySelectorAll('a:not(.has-dropdown > a)').forEach(a => a.addEventListener('click', () => {
            nl.classList.remove('open'); mt.classList.remove('active'); document.body.style.overflow = '';
        }));
    }
}

function initReveal() {
    const obs = new IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    }), { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    document.querySelectorAll('.fade-in').forEach(el => obs.observe(el));
}

function initCounters() {
    const cobs = new IntersectionObserver(es => es.forEach(e => {
        if (!e.isIntersecting) return;
        const c = e.target, t = +c.dataset.target, s = c.dataset.suffix || '';
        const start = performance.now();
        (function u(now) {
            const p = Math.min((now - start) / 2000, 1);
            c.textContent = Math.floor((1 - Math.pow(1 - p, 3)) * t) + s;
            if (p < 1) requestAnimationFrame(u); else c.textContent = t + s;
        })(start);
        cobs.unobserve(c);
    }), { threshold: 0.5 });
    document.querySelectorAll('.stat-num[data-target]').forEach(el => cobs.observe(el));
}

/* Reviews: één voor één. De ring om de foto is de klok: loopt die vol, dan volgt de volgende. */
function initReviews() {
    const el = document.getElementById('reviews');
    if (!el) return;
    const slides = [...el.querySelectorAll('.rv')], wie = [...el.querySelectorAll('.rv-wie button')];
    const pauze = document.getElementById('rvPauze');
    let nu = 0;
    function toon(i) {
        nu = (i + slides.length) % slides.length;
        slides.forEach((s, n) => s.classList.toggle('aan', n === nu));
        wie.forEach((b, n) => {
            b.classList.toggle('aan', n === nu);
            b.toggleAttribute('aria-current', n === nu);
            b.style.setProperty('--sec', slides[n].dataset.sec + 's');
        });
        // De volgende foto alvast ophalen
        slides[(nu + 1) % slides.length].querySelector('img').loading = 'eager';
    }
    function uit(stop) {
        el.classList.toggle('uit', stop);
        pauze.setAttribute('aria-label', stop ? 'Afspelen' : 'Pauzeren');
    }
    el.addEventListener('animationend', e => { if (e.animationName === 'vol') toon(nu + 1); });
    wie.forEach((b, i) => b.addEventListener('click', () => toon(i)));
    document.getElementById('rvVorige').addEventListener('click', () => toon(nu - 1));
    document.getElementById('rvVolgende').addEventListener('click', () => toon(nu + 1));
    pauze.addEventListener('click', () => uit(!el.classList.contains('uit')));
    // Lange review op mobiel helemaal openklappen, en dan even niet doorlopen
    el.querySelectorAll('.rv-meer').forEach(b => b.addEventListener('click', () => { b.closest('.rv').classList.add('heel'); b.remove(); uit(true); }));
    // Vegen op mobiel
    let x0 = null;
    el.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    el.addEventListener('touchend', e => {
        const dx = e.changedTouches[0].clientX - x0;
        if (Math.abs(dx) > 50) toon(nu + (dx < 0 ? 1 : -1));
    }, { passive: true });
    // Alleen lopen als de reviews in beeld zijn
    el.classList.add('stil');
    new IntersectionObserver(e => el.classList.toggle('stil', !e[0].isIntersecting), { threshold: .3 }).observe(el);
    toon(0);
    uit(matchMedia('(prefers-reduced-motion: reduce)').matches);
}

/* "... verandert. Wij veranderen mee." */

/* Online marketing verandert: elke keer een ander kanaal */
function initWissel() {
    const el = document.getElementById('wissel');
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const woorden = ['Online marketing', 'Instagram', 'Facebook', 'TikTok', 'Snapchat', 'Reddit', 'Google'];
    let i = 0, zicht = false;
    new IntersectionObserver(e => { zicht = e[0].isIntersecting; }).observe(el);
    setInterval(() => {
        if (!zicht || document.hidden) return;
        const oud = el.lastElementChild, nieuw = document.createElement('span');
        nieuw.textContent = woorden[i = (i + 1) % woorden.length];
        nieuw.className = 'in';
        el.append(nieuw);
        nieuw.getBoundingClientRect();
        nieuw.className = ''; oud.className = 'weg';
        setTimeout(() => oud.remove(), 650);
    }, 2200);
}

/* Werkwijze: de lijn loopt mee met het scrollen */
function initTijdlijn() { document.querySelectorAll('.tijdlijn').forEach(startTijdlijn); }
function startTijdlijn(el) {
    const st = [...el.querySelectorAll('.stap')], balk = [...el.querySelectorAll('.tl-stand i')];
    const nr = el.querySelector('.tl-nr'), wat = el.querySelector('.tl-wat');
    let wacht = false;
    const teken = () => {
        wacht = false;
        if (!el.offsetHeight) return;
        const lijn = innerHeight * .6;
        let nu = 0;
        st.forEach((s, i) => {
            const r = s.getBoundingClientRect(), v = Math.max(0, Math.min(1, (lijn - r.top) / r.height));
            s.style.setProperty('--v', v);
            s.classList.toggle('nog', i > 0 && v === 0);
            if (balk[i]) balk[i].style.setProperty('--v', v);
            if (v > 0) nu = i;
        });
        if (!nr) return;
        nr.textContent = nu + 1;
        wat.textContent = st[nu].dataset.wat;
    };
    const vraag = () => { if (!wacht) { wacht = true; requestAnimationFrame(teken); } };
    addEventListener('scroll', vraag, { passive: true });
    addEventListener('resize', vraag);
    teken();
}

/* Voorbeeldgesprek: de berichten komen één voor één binnen, daarna blijft het staan */
function initChat() {
    const el = document.getElementById('chat');
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const bak = document.getElementById('msgs'), stand = document.getElementById('chatStand'), rust = stand.textContent;
    const rij = [...bak.querySelectorAll('.msg, .dag')];
    const wacht = ms => new Promise(r => setTimeout(r, ms));
    const omlaag = () => bak.scrollTo({ top: bak.scrollHeight, behavior: 'smooth' });
    el.classList.add('loopt');
    rij.slice(2).forEach(m => m.classList.add('wacht'));
    const io = new IntersectionObserver(async e => {
        if (!e[0].isIntersecting) return;
        io.disconnect();
        for (const m of rij.slice(2)) {
            const maurice = m.matches('.msg:not(.mij)');
            await wacht(maurice ? 700 : m.matches('.mij') ? 2000 : 1400);
            if (maurice) {
                el.classList.add('bezig'); stand.textContent = 'is aan het typen...'; omlaag();
                await wacht(1500);
                el.classList.remove('bezig'); stand.textContent = rust;
            }
            m.classList.remove('wacht');
            omlaag();
        }
    }, { threshold: .5 });
    io.observe(el);
}

/* Bel-knop met foto, verschijnt zodra je even aan het lezen bent */
function initBel() {
    if (['contact', 'privacy'].includes(document.body.dataset.page)) return;
    const a = document.createElement('a');
    a.className = 'bel';
    a.href = 'tel:' + SITE.phoneRaw;
    a.innerHTML = '<img src="assets/maurice-hoofd.jpg" alt="" width="48" height="48"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.4 11.4 0 00.57 3.6 1 1 0 01-.25 1z"/></svg><span><b>Even sparren?</b><span>Bel Maurice</span></span>';
    document.body.append(a);
    const kijk = () => a.classList.toggle('in', scrollY > 700 && innerHeight + scrollY < document.documentElement.scrollHeight - 500);
    addEventListener('scroll', kijk, { passive: true });
    kijk();
}

/* Advertenties per kanaal: de telefoons schuiven door */
/* Video's in de telefoons spelen alleen als ze in beeld en vooraan staan */
function initVideo() {
    const v = [...document.querySelectorAll('.iph video')];
    if (!v.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const zicht = new Set();
    const kijk = () => v.forEach(x => {
        const t = x.closest('.iph'), aan = zicht.has(x) && (t.classList.contains('nu') || t.classList.contains('los'));
        if (aan && x.paused) { x.currentTime = 0; x.play().catch(() => {}); } else if (!aan && !x.paused) x.pause();
    });
    const io = new IntersectionObserver(es => { es.forEach(e => zicht[e.isIntersecting ? 'add' : 'delete'](e.target)); kijk(); }, { threshold: .3 });
    v.forEach(x => { x.muted = true; io.observe(x); new MutationObserver(kijk).observe(x.closest('.iph'), { attributeFilter: ['class'] }); });
}

function initKanalen() {
    const el = document.querySelector('.toon');
    if (!el) return;
    const tel = [...el.querySelectorAll('.iph')], tabs = [...el.querySelectorAll('.toon-tabs button')];
    const n = tel.length, balk = el.querySelector('.toon-tabs');
    let nu = 0, zicht = false, sinds = Date.now();
    const stil = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const toon = i => {
        nu = (i + n) % n; sinds = Date.now();
        tel.forEach((t, k) => { t.classList.toggle('nu', k === nu); t.classList.toggle('voor', k === (nu - 1 + n) % n); t.classList.toggle('na', k === (nu + 1) % n); });
        tabs.forEach(t => t.setAttribute('aria-pressed', t.dataset.k === tel[nu].dataset.k));
        const t = tabs.find(t => t.dataset.k === tel[nu].dataset.k);
        balk.scrollTo({ left: t.offsetLeft - (balk.clientWidth - t.offsetWidth) / 2, behavior: 'smooth' });
    };
    /* Een kanaal kiezen: naar de eerstvolgende advertentie van dat kanaal */
    tabs.forEach(t => t.addEventListener('click', () => {
        for (let s = 1; s <= n; s++) if (tel[(nu + s) % n].dataset.k === t.dataset.k) return toon(nu + s);
    }));
    tel.forEach((t, i) => t.addEventListener('click', () => { if (i !== nu) toon(i); }));
    let x0 = 0;
    const vak = el.querySelector('.toon-vak');
    vak.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    vak.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 40) toon(nu + (d < 0 ? 1 : -1)); }, { passive: true });
    new IntersectionObserver(e => { zicht = e[0].isIntersecting; }, { threshold: .4 }).observe(vak);
    /* De advertenties blijven doorlopen: een video staat 7 seconden in beeld, een foto 4 */
    setInterval(() => {
        if (!zicht || stil || document.hidden) { sinds = Date.now(); return; }
        if (Date.now() - sinds > (tel[nu].querySelector('video') ? 7000 : 4000)) toon(nu + 1);
    }, 250);
}

function initFaq() {
    document.querySelectorAll('.faq-q').forEach(q => q.addEventListener('click', () => {
        const item = q.closest('.faq-item');
        const a = item.querySelector('.faq-a');
        const open = item.classList.toggle('open');
        a.style.maxHeight = open ? a.scrollHeight + 'px' : '0';
    }));
}

function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const msg = (form.closest('.form-card') || document).querySelector('.form-success');
        const showSuccess = () => {
            if (msg) { msg.classList.add('show'); msg.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
            form.reset();
        };
        // Verstuurt naar Netlify Forms (werkt zodra de site op Netlify staat).
        // Lokaal mislukt de POST onschuldig — de succesmelding verschijnt dan alsnog.
        const body = new URLSearchParams(new FormData(form)).toString();
        fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body })
            .then(showSuccess)
            .catch(showSuccess);
    });
}

/* ----- 5b. COOKIEBANNER (Google Consent Mode v2) ----- */
const CONSENT_KEY = 'mb_cookie_consent';

function setConsent(choice) {
    try { localStorage.setItem(CONSENT_KEY, choice); } catch (e) {}
    if (typeof gtag === 'function') {
        gtag('consent', 'update', { analytics_storage: choice === 'accepted' ? 'granted' : 'denied' });
    }
    (window.dataLayer = window.dataLayer || []).push({ event: 'cookie_consent_update', cookie_consent: choice });
}

function showCookieBanner() {
    if (document.getElementById('cookie-banner')) return;
    const el = document.createElement('div');
    el.id = 'cookie-banner';
    el.className = 'cookie-banner';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-live', 'polite');
    el.setAttribute('aria-label', 'Cookietoestemming');
    el.innerHTML = `
        <div class="cookie-text">
            <strong>Mogen we cookies gebruiken? 🍪</strong>
            <p>We gebruiken analytische cookies (Google Analytics) om te zien hoe onze website wordt gebruikt en hem te verbeteren. Dat doen we alleen als jij dat goed vindt. <a href="privacy.html">Lees meer</a></p>
        </div>
        <div class="cookie-actions">
            <button type="button" class="btn btn-s" data-consent="declined">Alleen noodzakelijk</button>
            <button type="button" class="btn btn-p" data-consent="accepted">Accepteren</button>
        </div>`;
    el.addEventListener('click', e => {
        const btn = e.target.closest('[data-consent]');
        if (!btn) return;
        setConsent(btn.dataset.consent);
        el.classList.remove('show');
        setTimeout(() => el.remove(), 300);
    });
    document.body.appendChild(el);
    requestAnimationFrame(() => el.classList.add('show'));
}

function initCookieBanner() {
    let stored = null;
    try { stored = localStorage.getItem(CONSENT_KEY); } catch (e) {}
    if (!stored) showCookieBanner();
    document.addEventListener('click', e => {
        if (e.target.closest('[data-cookie-settings]')) { e.preventDefault(); showCookieBanner(); }
    });
}


/* ----- 5c. EEN GEHEEL: doel kiezen, tekst die oplicht en de lijn door de pagina ----- */
function initDoelen() {
    const el = document.querySelector('.doelen');
    if (!el) return;
    const alle = [...el.querySelectorAll('.doel')];
    el.addEventListener('click', e => {
        const b = e.target.closest('.doel button');
        if (!b) return;
        alle.forEach(d => {
            const aan = d.contains(b);
            d.classList.toggle('aan', aan);
            d.querySelector('button').setAttribute('aria-expanded', aan);
        });
    });
}

/* Woord voor woord oplichten tijdens het scrollen */
function initOplicht() {
    const el = document.getElementById('oplicht');
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    el.innerHTML = el.textContent.trim().split(/\s+/).map(w => `<span>${w}</span>`).join(' ');
    const w = [...el.children];
    bijScroll(() => {
        const r = el.getBoundingClientRect();
        if (!r.height) return;
        const v = (innerHeight * .88 - r.top) / (innerHeight * .42 + r.height * .4);
        w.forEach((s, i) => s.classList.toggle('uit', i / w.length > v));
    });
}

function bijScroll(f) {
    let wacht = false;
    const vraag = () => { if (!wacht) { wacht = true; requestAnimationFrame(() => { wacht = false; f(); }); } };
    addEventListener('scroll', vraag, { passive: true });
    addEventListener('resize', vraag);
    f();
}

/* De lijn uit het brein loopt van sectie naar sectie mee en eindigt bij de afsluiter */
function initLijn() {
    const eerste = document.querySelector('.change');
    if (!eerste) return;
    const thuis = eerste.parentElement, doel = thuis.querySelector('.cta-section');
    const NS = 'http://www.w3.org/2000/svg', rustig = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const svg = document.createElementNS(NS, 'svg'), pad = document.createElementNS(NS, 'path'), punt = document.createElementNS(NS, 'circle');
    svg.setAttribute('class', 'lijn'); svg.setAttribute('aria-hidden', 'true'); punt.setAttribute('r', 6);
    svg.append(pad, punt); thuis.append(svg); thuis.classList.add('heeft-lijn');
    let lang = 0, tabel = [], begin = 0, maat = '';
    const meet = () => {
        const W = thuis.clientWidth, top = thuis.getBoundingClientRect().top;
        if (!W) return;
        const vak = [...thuis.querySelectorAll(':scope > section')].filter(s => !s.classList.contains('hero'));
        const y = vak.map(s => s.getBoundingClientRect().top - top);
        const nieuw = W + '|' + y.map(Math.round);
        if (nieuw === maat) return;
        maat = nieuw;
        const c = thuis.querySelector('.change .container'), gut = parseFloat(getComputedStyle(c).paddingLeft), kant = c.getBoundingClientRect().left + gut;
        const weg = Math.min(56, kant * .55), x = [weg, W - weg];
        const ruim = Math.min(120, W * .075 + 20);
        begin = y[0];
        let k = 0, d = `M${W / 2} ${y[0]}C${W / 2} ${y[0] + ruim * .7} ${x[0]} ${y[0] + ruim * .1} ${x[0]} ${y[0] + ruim}`;
        vak.slice(1, -1).forEach((s, i) => {
            if (s.classList.contains('vervolg')) return;
            const b = y[i + 1], a = x[k], n = x[k ^= 1];
            d += `V${b - ruim * .8}C${a} ${b + ruim * .35} ${n} ${b - ruim * .35} ${n} ${b + ruim * .8}`;
        });
        const eind = y[vak.length - 1];
        d += `V${eind - ruim}C${x[k]} ${eind} ${W / 2} ${eind - ruim * .7} ${W / 2} ${eind}`;
        svg.setAttribute('viewBox', `0 0 ${W} ${eind}`); svg.style.height = eind + 'px';
        pad.setAttribute('d', d);
        lang = pad.getTotalLength();
        pad.style.strokeDasharray = lang;
        // Hoogte per stukje lijn, zodat de punt gelijk oploopt met het scrollen
        tabel = Array.from({ length: 601 }, (_, i) => pad.getPointAtLength(lang * i / 600).y);
        for (let i = 1; i < tabel.length; i++) tabel[i] = Math.max(tabel[i], tabel[i - 1]);
        teken();
    };
    const teken = () => {
        if (!lang || !thuis.clientWidth) return;
        const y = rustig ? 1e9 : innerHeight * .62 - thuis.getBoundingClientRect().top;
        let i = tabel.findIndex(t => t > y);
        let v = i < 0 ? 1 : i < 1 ? 0 : (i - 1 + (y - tabel[i - 1]) / (tabel[i] - tabel[i - 1] || 1)) / 600;
        pad.style.strokeDashoffset = lang * (1 - v);
        const p = pad.getPointAtLength(lang * v);
        punt.setAttribute('cx', p.x); punt.setAttribute('cy', p.y);
        punt.style.opacity = v > 0 && v < 1 ? 1 : 0;
    };
    new ResizeObserver(meet).observe(thuis);
    meet();
    bijScroll(teken);
}

/* ----- 6. START ----- */
document.addEventListener('DOMContentLoaded', () => {
    initChrome();
    initReveal();
    initCounters();
    initFaq();
    initReviews();
    initTijdlijn();
    initDoelen();
    initOplicht();
    initLijn();
    initChat();
    initWissel();
    initKanalen();
    initVideo();
    initBel();
    initContactForm();
    initCookieBanner();
});
