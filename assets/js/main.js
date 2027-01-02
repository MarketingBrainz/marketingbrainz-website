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
    { name: 'Data & Tracking', url: 'data-en-tracking.html' },
    { name: 'AI & Automatisering', url: 'ai-en-automatisering.html' },
    { name: 'Eventmarketing', url: 'eventmarketing.html' }
];

/* ----- 2. NAVIGATIE OPBOUWEN ----- */
function buildNav(active) {
    const sub = EXPERTISES.map(e => `<li><a href="${e.url}">${e.name}</a></li>`).join('');
    const isExp = active === 'expertises' || EXPERTISES.some(e => e.url === active);
    return `
    <nav class="nav" id="nav">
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
                <li><a href="klantcases.html" class="toplink ${active==='klantcases'?'active':''}">Klantcases</a></li>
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
                    <p>Persoonlijk online marketingbureau uit Alkmaar. Slimme marketing, meetbare groei.</p>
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
                        <li><a href="klantcases.html">Klantcases</a></li>
                        <li><a href="brainz-check.html">Brainz Check</a></li>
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
        // Op mobiel schuift de rij met klanten mee
        const rij = wie[nu].parentElement;
        if (rij.scrollWidth > rij.clientWidth) rij.scrollTo({ left: wie[nu].offsetLeft - rij.clientWidth / 2 + 46, behavior: 'smooth' });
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

/* Goede marketing begint met begrijpen wat ... nodig heeft: elke keer een ander bedrijf */
function initWissel() {
    const el = document.getElementById('wissel');
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const woorden = el.dataset.woorden.split('|');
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

/* Chat: een kort gesprek in drie stappen. Het bericht komt via Netlify Forms (formulier "chat" in contact.html) bij Maurice binnen. */
function initPraat() {
    if (document.body.dataset.page === 'privacy') return;
    const x = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
    const el = document.createElement('div');
    el.className = 'praat';
    el.innerHTML = `
        <div class="pr-tip"><button type="button" class="pr-tip-open"><b>Maurice van Marketing Brainz</b>Heb je een vraag over je marketing? Ik denk graag met je mee.</button><button type="button" class="pr-weg" aria-label="Melding sluiten">${x}</button></div>
        <section class="pr-venster" role="dialog" aria-labelledby="prNaam" hidden>
            <header><img src="assets/maurice-hoofd.jpg" alt="" width="52" height="52"><p><b id="prNaam">Maurice</b>Ma t/m vr van 9.00 tot 17.00 uur</p><button type="button" class="pr-dicht" aria-label="Chat sluiten">${x}</button></header>
            <div class="pr-gesprek" aria-live="polite"></div>
            <form novalidate></form>
            <footer><span>Liever direct contact?</span><a href="https://wa.me/${SITE.phoneRaw.replace('+', '')}" target="_blank" rel="noopener">WhatsApp</a><a href="tel:${SITE.phoneRaw}">Bellen</a><a href="mailto:${SITE.email}">E-mail</a></footer>
        </section>
        <button type="button" class="pr-knop" aria-expanded="false" aria-label="Chat met Maurice"><img src="assets/maurice-hoofd.jpg" alt="" width="60" height="60"><i><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3.5c-5 0-9 3.5-9 7.9 0 2.3 1.1 4.3 2.9 5.8L5 21l4.3-1.9c.9.2 1.8.3 2.7.3 5 0 9-3.5 9-8s-4-7.9-9-7.9z"/></svg></i></button>`;
    document.body.append(el);
    const q = s => el.querySelector(s), venster = q('.pr-venster'), gesprek = q('.pr-gesprek'), form = q('form'), knop = q('.pr-knop');
    const stil = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const data = {};
    let gestart = false, terug = knop;

    const zeg = (tekst, wie) => {
        const p = document.createElement('p');
        p.className = wie || 'pr-wij';
        p.textContent = tekst;
        gesprek.append(p);
        gesprek.scrollTop = gesprek.scrollHeight;
    };
    const antwoord = (tekst, daarna) => {
        const t = document.createElement('p');
        t.className = 'pr-wij pr-typt';
        t.innerHTML = '<i></i><i></i><i></i>';
        gesprek.append(t);
        gesprek.scrollTop = gesprek.scrollHeight;
        setTimeout(() => { t.remove(); zeg(tekst); daarna && daarna(); gesprek.scrollTop = gesprek.scrollHeight; }, stil ? 0 : 750);
    };
    const invoer = (html, klaar) => {
        form.innerHTML = html;
        form.onsubmit = e => {
            e.preventDefault();
            const fout = [...form.querySelectorAll('[required]')].find(v => !v.value.trim() || !v.checkValidity());
            if (fout) { form.querySelector('.pr-fout').textContent = fout.dataset.fout; fout.focus(); return; }
            klaar();
        };
        gesprek.scrollTop = gesprek.scrollHeight;
        const eerste = form.querySelector('input, textarea');
        if (eerste && !venster.hidden) eerste.focus({ preventScroll: true });
    };

    function start() {
        gestart = true;
        zeg('Hi! Leuk dat je er bent. Waar kan ik je mee helpen?');
        const keuze = document.createElement('div');
        keuze.className = 'pr-keuze';
        ['Ik wil meer klanten of verkopen', 'Ik zoek hulp met social media', 'Ik wil een nieuwe website of huisstijl', 'Ik heb een andere vraag'].forEach(t => {
            const b = document.createElement('button');
            b.type = 'button';
            b.textContent = t;
            b.onclick = () => {
                data.onderwerp = t;
                keuze.remove();
                zeg(t, 'pr-jij');
                antwoord(t.includes('andere') ? 'Stel je vraag gerust, dan kijk ik even met je mee.' : 'Mooi, daar denk ik graag over mee! Kun je kort vertellen wat je doet en wat je wilt bereiken?', bericht);
            };
            keuze.append(b);
        });
        gesprek.append(keuze);
    }
    function bericht() {
        invoer('<label><span class="pr-onzicht">Je bericht</span><textarea rows="3" required data-fout="Typ eerst even je bericht." placeholder="Typ hier je bericht"></textarea></label><p class="pr-fout" role="alert"></p><button class="btn btn-p">Volgende</button>', () => {
            data.bericht = form.querySelector('textarea').value.trim();
            form.innerHTML = '';
            zeg(data.bericht, 'pr-jij');
            antwoord('Dank je wel! Wie ben je en hoe kan ik je het beste bereiken?', gegevens);
        });
    }
    function gegevens() {
        invoer('<label>Je naam<input name="naam" autocomplete="name" required data-fout="Vul nog even je naam in."></label><label>Je e-mailadres of telefoonnummer<input name="contact" autocomplete="email" required pattern="(.+@.+\\..+|[0-9 \\+\\(\\)\\-]{8,})" data-fout="Vul een e-mailadres of telefoonnummer in waarop ik je kan bereiken."></label><p hidden><input name="bot-field" tabindex="-1" autocomplete="off"></p><p class="pr-fout" role="alert"></p><button class="btn btn-p">Verstuur</button><small>We gebruiken je gegevens alleen om te reageren. Lees ook onze <a href="privacy.html">privacyverklaring</a>.</small>', verstuur);
    }
    async function verstuur() {
        const b = form.querySelector('.btn'), v = n => form.elements[n].value.trim();
        data.naam = v('naam'); data.contact = v('contact');
        b.disabled = true;
        try {
            await stuurBericht({ 'bot-field': v('bot-field'), ...data });
            form.innerHTML = '';
            q('.pr-dicht').focus({ preventScroll: true });
            zeg(data.naam + ', ' + data.contact, 'pr-jij');
            antwoord(window.MB_VOORBEELD ? 'Dit is het voorbeeld van je website, dus er is niets verstuurd. Straks leest een bezoeker hier: “Je bericht is binnen. Ik neem op een werkdag zo snel mogelijk contact met je op!”' : 'Je bericht is binnen. Ik neem op een werkdag zo snel mogelijk contact met je op!');
        } catch (e) {
            b.disabled = false;
            form.querySelector('.pr-fout').textContent = 'Het versturen lukt nu even niet. Probeer het nog een keer of stuur me een WhatsApp-bericht.';
        }
    }

    const tipWeg = () => { el.classList.remove('tip'); try { sessionStorage.setItem('mb_chat_tip', '1'); } catch (e) {} };
    function open(aan) {
        if (aan) { terug = document.activeElement && document.activeElement !== document.body && !el.querySelector('.pr-tip').contains(document.activeElement) ? document.activeElement : knop; tipWeg(); }
        venster.hidden = !aan;
        el.classList.toggle('open', aan);
        knop.setAttribute('aria-expanded', aan);
        if (!aan) return terug.focus({ preventScroll: true });
        if (!gestart) start();
        (form.querySelector('input, textarea') || gesprek.querySelector('button') || q('.pr-dicht')).focus({ preventScroll: true });
    }
    knop.onclick = () => open(venster.hidden);
    q('.pr-tip-open').onclick = () => open(true);
    q('.pr-weg').onclick = tipWeg;
    q('.pr-dicht').onclick = () => open(false);
    addEventListener('keydown', e => { if (e.key === 'Escape' && !venster.hidden) open(false); });
    // Het laatste bericht blijft in beeld als het invulveld groter wordt
    new ResizeObserver(() => { gesprek.scrollTop = gesprek.scrollHeight; }).observe(gesprek);
    document.querySelectorAll('[data-praat]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); open(true); }));

    // Eén keer per bezoek een korte uitnodiging, pas als iemand even aan het lezen is
    let gezien = false;
    try { gezien = !!sessionStorage.getItem('mb_chat_tip'); } catch (e) {}
    if (!gezien) setTimeout(() => venster.hidden && el.classList.add('tip'), 8000);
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

/* Brainz Check: zeven vragen, daarna een beknopt advies op basis van vaste regels. Er wordt niets verstuurd tot iemand zelf gegevens invult. */
const CHECK = [
    ['bedrijf', 'Wat voor bedrijf heb je?', ['Evenement of festival', 'Webshop', 'Sportschool of studio', 'Makelaardij', 'Horeca of leisure', 'Lokale onderneming', 'Zakelijke dienstverlening']],
    ['doel', 'Wat is je belangrijkste doelstelling?', ['Meer tickets verkopen', 'Meer online verkopen', 'Meer aanvragen of leden', 'Meer naamsbekendheid']],
    ['kanalen', 'Op welke kanalen ben je momenteel actief?', ['Facebook of Instagram', 'TikTok of Snapchat', 'LinkedIn', 'Google Ads', 'Nog geen van deze'], true],
    ['budget', 'Hoeveel investeer je maandelijks in advertenties?', ['Nog niets', 'Tot € 500', '€ 500 tot € 2.500', 'Meer dan € 2.500']],
    ['kosten', 'Weet je wat een nieuwe klant je kost?', ['Ja, precies', 'Ongeveer', 'Nee']],
    ['meten', 'Meet je alle belangrijke acties op je website?', ['Ja', 'Een deel', 'Nee, of ik weet het niet']],
    ['knelpunt', 'Waar loop je momenteel tegenaan?', ['Ik weet niet wat mijn marketing oplevert', 'Ik krijg bezoekers, maar weinig aanvragen of verkopen', 'Ik heb te weinig tijd voor social media', 'Mijn advertenties worden duurder', 'Ik weet niet waar ik moet beginnen']]
];
function checkAdvies(a) {
    const uit = [], k = a.kanalen || [], zet = (t, p, url, l) => { if (uit.length < 3 && !uit.some(u => u.url === url)) uit.push({ t, p, url, l }); };
    const event = a.bedrijf.startsWith('Evenement') || a.doel.includes('tickets'), google = k.includes('Google Ads');
    if (a.knelpunt.includes('oplevert') || a.meten.startsWith('Nee')) zet('Breng eerst je metingen op orde.', 'Zonder goede metingen weet je niet welke campagne een aanvraag of verkoop oplevert. Daarna kun je gerichter kiezen waar je budget naartoe gaat.', 'data-en-tracking.html', 'Data & Tracking');
    if (a.knelpunt.includes('bezoekers')) zet('Onderzoek waar bezoekers afhaken.', 'Je hebt al aandacht. Een duidelijkere pagina, een sterker aanbod of een eenvoudiger formulier kan meer opleveren dan extra bezoekers.', 'branding-en-design.html', 'Branding & Design');
    if (a.knelpunt.includes('tijd')) zet('Werk met een vaste contentplanning.', 'Met een maandplanning blijf je zichtbaar zonder dat je er iedere dag mee bezig bent. Je kunt dit ook volledig uitbesteden.', 'social-media-beheer.html', 'Social Media Beheer');
    if (a.knelpunt.includes('duurder')) zet('Test nieuwe beelden en doelgroepen.', 'Wie dezelfde advertentie te vaak ziet, reageert minder. Nieuwe varianten laten zien wat op dit moment aanslaat.', 'social-advertising.html', 'Social Advertising');
    if (event) zet('Bouw je campagne op per fase van de ticketverkoop.', 'Begin met een pre-registratie en stem je campagnes af op het verloop van de verkoop. Zo zie je op tijd of je op koers ligt.', 'eventmarketing.html', 'Eventmarketing');
    if (!google && !event && !a.doel.includes('naams')) zet('Word zichtbaar bij mensen die al zoeken.', a.bedrijf === 'Webshop' ? 'Met Google Search en Shopping bereik je mensen die gericht zoeken naar producten zoals die van jou.' : 'Met Google Ads bereik je mensen op het moment dat ze zoeken naar wat jij aanbiedt.', 'google-advertising.html', 'Google Advertising');
    if (k.includes('Nog geen van deze') || a.budget === 'Nog niets' || a.knelpunt.includes('beginnen')) zet('Begin met één of twee kanalen.', 'Kies de kanalen waar jouw doelgroep het meest actief is en start met een budget waarmee je kunt testen. Uitbreiden kan daarna altijd nog.', 'social-advertising.html', 'Social Advertising');
    if (a.kosten !== 'Ja, precies' || a.meten !== 'Ja') zet('Bereken wat een nieuwe klant mag kosten.', 'Met die grens beoordeel je iedere campagne op wat het je bedrijf oplevert.', 'data-en-tracking.html', 'Data & Tracking');
    zet('Breng je merk vaker onder de aandacht.', 'Met goede content en gerichte advertenties bouw je herkenning op bij mensen die je nog niet kennen.', 'social-advertising.html', 'Social Advertising');
    zet('Laat AI je helpen met terugkerend werk.', 'Denk aan rapportages en het uitwerken van nieuwe varianten. Zo houd je meer tijd over voor strategie.', 'ai-en-automatisering.html', 'AI & Automatisering');
    return uit;
}
function stuurBericht(velden) {
    if (window.MB_VOORBEELD) return Promise.resolve();
    return fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ 'form-name': 'chat', pagina: location.pathname, ...velden }).toString() }).then(r => { if (!r.ok) throw r.status; });
}
function initCheck() { document.querySelectorAll('[data-check]').forEach(startCheck); }
function startCheck(el) {
    const a = {};
    let i = 0;
    const focus = () => { const h = el.querySelector('h3'); h.tabIndex = -1; h.focus({ preventScroll: true }); const r = el.getBoundingClientRect(); if (r.top < 80) scrollBy({ top: r.top - 100, behavior: 'smooth' }); };
    function vraag(eerste) {
        const [id, titel, opties, meer] = CHECK[i];
        el.innerHTML = `<div class="ck-balk"><span>Vraag ${i + 1} van ${CHECK.length}</span><i><i style="width:${(i + 1) / CHECK.length * 100}%"></i></i></div><h3>${titel}</h3>${meer ? '<p class="ck-tip">Je kunt meerdere antwoorden kiezen.</p>' : ''}<div class="ck-opties">${opties.map(o => `<button type="button" aria-pressed="${[].concat(a[id] || []).includes(o)}">${o}</button>`).join('')}</div><div class="ck-voet">${i ? '<button type="button" class="ck-terug">Vorige vraag</button>' : ''}${meer ? '<button type="button" class="btn btn-p ck-verder">Volgende</button>' : ''}</div>`;
        const verder = el.querySelector('.ck-verder'), knoppen = [...el.querySelectorAll('.ck-opties button')];
        const kan = () => { if (verder) verder.disabled = !(a[id] || []).length; };
        kan();
        knoppen.forEach((b, n) => b.onclick = () => {
            const o = opties[n];
            if (!meer) { a[id] = o; return volgende(); }
            const geen = opties[opties.length - 1], nu = a[id] || [];
            a[id] = nu.includes(o) ? nu.filter(x => x !== o) : o === geen ? [geen] : [...nu.filter(x => x !== geen), o];
            knoppen.forEach((k, m) => k.setAttribute('aria-pressed', a[id].includes(opties[m])));
            kan();
        });
        if (verder) verder.onclick = volgende;
        const t = el.querySelector('.ck-terug');
        if (t) t.onclick = () => { i--; vraag(); };
        if (!eerste) focus();
    }
    const volgende = () => { i++; i < CHECK.length ? vraag() : uitslag(); };
    function uitslag() {
        const adv = checkAdvies(a);
        el.innerHTML = `<h3>Hier zie ik kansen voor jouw bedrijf.</h3><ol class="ck-advies">${adv.map(x => `<li><b>${x.t}</b><p>${x.p}</p><a class="textlink" href="${x.url}">Bekijk ${x.l.replace('&', '&amp;')}</a></li>`).join('')}</ol>
        <form novalidate><p><b>Wil je dit persoonlijk bespreken?</b> Laat je gegevens achter, dan neem ik contact met je op.</p><div class="ck-velden"><label>Je naam<input name="naam" autocomplete="name" required></label><label>Je e-mailadres of telefoonnummer<input name="contact" autocomplete="email" required></label></div><p hidden><input name="bot-field" tabindex="-1" autocomplete="off"></p><p class="pr-fout" role="alert"></p><div class="ck-voet"><button class="btn btn-p">Bespreek mijn uitkomst</button><button type="button" class="ck-terug">Opnieuw beginnen</button></div><small>We gebruiken je gegevens en antwoorden alleen om te reageren. Lees ook onze <a href="privacy.html">privacyverklaring</a>.</small></form>`;
        el.querySelector('.ck-terug').onclick = () => { Object.keys(a).forEach(k => delete a[k]); i = 0; vraag(); };
        const f = el.querySelector('form'), fout = el.querySelector('.pr-fout');
        f.onsubmit = async e => {
            e.preventDefault();
            const naam = f.elements.naam.value.trim(), contact = f.elements.contact.value.trim();
            if (!naam) { fout.textContent = 'Vul nog even je naam in.'; return f.elements.naam.focus(); }
            if (!/.+@.+\..+|^[0-9 +()\-]{8,}$/.test(contact)) { fout.textContent = 'Vul een e-mailadres of telefoonnummer in waarop ik je kan bereiken.'; return f.elements.contact.focus(); }
            const b = f.querySelector('.btn'); b.disabled = true;
            try {
                await stuurBericht({ onderwerp: 'Brainz Check', naam, contact, 'bot-field': f.elements['bot-field'].value, bericht: CHECK.map(([id, t]) => `${t} ${[].concat(a[id]).join(', ')}`).join('\n') });
                f.innerHTML = `<p class="ck-klaar" role="status">${window.MB_VOORBEELD ? 'Dit is het voorbeeld van je website, dus er is niets verstuurd.' : 'Je uitkomst is binnen. Ik neem op een werkdag zo snel mogelijk contact met je op!'}</p>`;
            } catch (x) { b.disabled = false; fout.textContent = 'Het versturen lukt nu even niet. Probeer het nog een keer of stuur me een WhatsApp-bericht.'; }
        };
        focus();
    }
    vraag(true);
}

function initKanalen() {
    const el = document.querySelector('.toon');
    if (!el) return;
    const tel = [...el.querySelectorAll('.iph')], tabs = [...el.querySelectorAll('.toon-tabs button')];
    const n = tel.length, balk = el.querySelector('.toon-tabs'), tekst = document.getElementById('toonTekst');
    let nu = 0, zicht = false, sinds = Date.now();
    const stil = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const toon = i => {
        nu = (i + n) % n; sinds = Date.now();
        tel.forEach((t, k) => { t.classList.toggle('nu', k === nu); t.classList.toggle('voor', k === (nu - 1 + n) % n); t.classList.toggle('na', k === (nu + 1) % n); });
        tabs.forEach(t => t.setAttribute('aria-pressed', t.dataset.k === tel[nu].dataset.k));
        const t = tabs.find(t => t.dataset.k === tel[nu].dataset.k);
        if (tekst.textContent !== t.dataset.t) tekst.textContent = t.dataset.t;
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
    /* De advertenties blijven doorlopen: een video staat 3,5 seconde in beeld, een foto 2,4 */
    setInterval(() => {
        if (!zicht || stil || document.hidden) { sinds = Date.now(); return; }
        if (Date.now() - sinds > (tel[nu].querySelector('video') ? 3500 : 2400)) toon(nu + 1);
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


/* ----- 5c. TEKST DIE OPLICHT ----- */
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

/* Links naar een plek op dezelfde pagina */
function initSpring() {
    document.querySelectorAll('[data-spring]').forEach(a => a.addEventListener('click', e => {
        const doel = document.querySelector(a.getAttribute('href'));
        if (!doel) return;
        e.preventDefault(); e.stopPropagation();
        doel.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }));
}

/* ----- 6. START ----- */
document.addEventListener('DOMContentLoaded', () => {
    initChrome();
    initReveal();
    initCounters();
    initFaq();
    initReviews();
    initTijdlijn();
    initOplicht();
    initChat();
    initWissel();
    initKanalen();
    initVideo();
    initPraat();
    initCheck();
    initSpring();
    initContactForm();
    initCookieBanner();
});
