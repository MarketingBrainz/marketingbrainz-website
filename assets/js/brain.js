/* Het brein uit het logo, en het staat nooit stil.
   Links een levend netwerk (AI): punten zweven, lijnen kloppen, signalen reizen van punt naar punt.
   Rechts de vloeiende lijn (mens): die golft zachtjes mee en krijgt impulsen door.
   De grens schuift rustig heen en weer, tot de bezoeker zelf de knop pakt. */
(() => {
    const canvas = document.getElementById('brainCanvas');
    const range = document.getElementById('brainRange');
    const say = document.getElementById('brainSay');
    if (!canvas || !range) return;
    const ctx = canvas.getContext('2d');
    const W = 295, H = 205, TAU = Math.PI * 2, R = Math.random;
    const LOGO = 'M142.2 198.3C133.6 197.0 125.9 193.2 119.5 187.0C116.2 183.7 116.0 183.6 114.1 184.9C101.6 193.6 85.4 194.1 70.8 186.2C66.8 184.0 57.7 175.0 57.7 173.2C57.7 173.0 56.8 173.0 55.3 173.2C52.2 173.5 45.7 173.5 43.3 173.2C40.7 172.9 34.7 171.2 33.1 170.4C32.8 170.2 31.8 169.7 31.0 169.3C22.5 165.2 15.4 157.6 11.6 148.5C7.3 138.2 7.8 125.9 12.9 115.4C14.4 112.2 14.4 111.8 13.5 109.3C10.0 99.9 10.9 86.2 15.7 75.7C20.2 65.9 28.6 57.4 37.8 53.2C43.0 50.8 43.0 50.8 43.0 48.9C43.0 36.0 55.9 22.0 70.8 18.6C73.5 18.0 83.5 18.0 84.6 18.6C85.4 19.1 85.2 19.3 88.6 14.8C91.9 10.5 96.2 7.0 101.0 4.7C101.8 4.3 102.8 3.8 103.2 3.6C103.5 3.4 104.3 3.1 104.8 3.0C105.4 2.8 107.0 2.4 108.3 2.0C114.5 0.3 127.8 1.3 130.5 3.7C130.7 3.9 131.0 4.0 131.2 4.0C131.7 4.0 137.6 7.4 138.5 8.3C140.1 9.7 140.4 9.7 142.2 8.4C148.6 3.5 158.2 0.3 167.2 0.2C170.0 0.2 178.1 1.7 181.3 2.8C188.6 5.5 195.7 10.7 200.1 16.4C201.2 17.9 202.2 19.3 202.3 19.4C202.5 19.7 203.8 19.4 207.3 18.5C212.2 17.2 223.5 18.4 227.9 20.6C228.2 20.8 229.1 21.2 229.8 21.5C234.3 23.6 239.2 27.7 242.3 31.8C245.6 36.2 246.7 38.3 248.4 43.8C249.1 46.1 249.1 46.1 251.5 47.2C265.3 54.2 276.1 67.3 280.2 82.3C282.9 92.2 282.9 102.3 280.1 113.1C279.6 115.4 279.6 115.4 281.3 118.8C289.3 134.8 285.0 153.2 270.9 163.8C267.6 166.3 263.0 168.5 259.5 169.4C255.5 170.5 253.5 170.7 249.5 170.7C245.5 170.7 243.8 170.5 240.1 169.5C237.3 168.7 237.1 168.8 236.0 171.0C233.4 176.1 227.5 182.7 222.9 185.8C220.4 187.4 215.4 190.0 214.7 190.0C214.4 190.0 214.0 190.1 213.8 190.3C212.3 191.7 201.4 193.1 196.3 192.5C192.1 192.0 184.6 190.1 184.1 189.3C184.0 189.1 183.8 189.0 183.5 189.0C183.2 189.0 182.3 188.5 181.3 188.0C179.1 186.7 178.6 186.7 176.2 188.8C174.0 190.6 170.0 193.4 168.6 194.0C168.2 194.2 167.6 194.5 167.3 194.6C161.2 198.1 150.9 199.6 142.2 198.3ZM154.0 186.3C174.9 182.5 183.7 163.0 176.2 136.7C172.1 122.0 163.5 109.4 149.9 98.0C142.2 91.5 134.7 81.2 130.5 71.1C130.2 70.5 129.8 69.5 129.5 68.9C127.7 64.8 125.6 55.3 125.0 49.0C124.0 38.5 125.6 30.1 130.3 21.7C132.2 18.2 132.2 18.6 130.2 17.3C112.5 5.2 89.3 20.8 93.8 41.7C94.9 46.7 95.1 46.8 98.8 45.2C102.5 43.6 104.4 43.1 109.2 42.4C116.6 41.4 121.3 46.5 117.6 51.8C116.4 53.7 115.5 54.0 110.8 54.5C99.3 55.6 90.6 64.6 89.8 75.9C89.5 81.0 87.5 83.3 83.7 83.3C79.4 83.3 77.5 80.6 77.8 74.8C78.1 70.2 79.5 65.0 81.4 61.7C81.5 61.4 81.8 60.8 82.0 60.4C82.4 59.4 84.2 56.8 85.3 55.6C86.0 54.8 86.1 54.5 85.7 54.1C84.9 52.9 83.3 49.2 82.6 46.8C81.4 43.2 80.7 32.6 81.5 31.3C82.9 29.1 73.2 29.7 68.2 32.2C58.3 37.0 52.5 48.8 55.4 58.2C56.1 60.3 55.9 60.5 53.7 60.8C49.9 61.3 47.0 62.2 42.8 64.2C35.9 67.6 29.9 73.7 26.8 80.5C26.3 81.6 25.7 82.9 25.5 83.4C25.2 84.0 25.0 84.7 25.0 85.0C25.0 85.3 24.8 86.1 24.5 86.7C23.7 88.7 23.2 99.6 23.8 100.7C24.1 101.1 25.2 101.1 25.4 100.7C25.5 100.4 28.4 98.4 29.4 98.0C29.8 97.8 30.4 97.5 30.7 97.4C35.9 94.1 48.9 91.9 51.8 93.7C57.5 97.1 55.2 105.0 48.6 105.0C38.7 105.0 28.4 111.4 24.0 120.3C21.4 125.6 20.9 127.6 20.9 133.2C20.9 147.5 31.0 159.2 45.2 161.2C46.9 161.4 51.7 161.4 52.0 161.1C52.2 160.9 52.0 158.0 51.6 157.1C51.2 155.9 51.2 147.1 51.6 145.9C51.8 145.4 52.0 144.5 52.0 144.0C52.0 139.9 56.4 130.6 60.8 125.6C64.6 121.2 65.7 119.8 66.0 119.2C66.2 118.8 66.5 118.3 66.6 118.0C67.9 115.8 68.9 112.7 69.2 110.5C69.3 109.6 69.4 108.6 69.4 108.3C70.4 101.5 65.6 92.3 58.7 87.8C51.4 82.9 56.4 72.4 64.0 76.7C74.7 82.8 82.4 96.7 81.5 108.3C80.8 118.1 77.8 125.1 71.7 131.5C69.7 133.6 67.6 136.4 66.7 138.3C66.3 139.2 65.8 140.1 65.6 140.4C58.7 154.2 66.5 171.7 82.5 178.3C87.7 180.4 97.6 180.0 102.9 177.4C109.5 174.1 110.0 173.5 108.9 170.2C106.1 161.9 106.0 152.3 108.6 144.1C109.1 142.3 109.1 142.3 108.0 141.4C98.1 133.7 91.5 122.3 94.4 117.9C97.3 113.5 103.1 114.1 105.4 119.0C109.3 127.5 114.2 132.2 122.5 135.4C126.9 137.2 134.1 137.4 139.0 136.0C146.1 133.9 150.0 136.4 149.1 142.3C148.4 147.5 135.5 150.6 124.3 148.4C119.3 147.3 118.9 148.0 118.9 156.7C118.9 171.1 128.3 182.8 142.5 186.2C143.6 186.4 150.5 186.9 151.3 186.8C151.6 186.8 152.8 186.6 154.0 186.3ZM202.3 180.5C208.0 179.9 211.4 178.8 215.5 176.1C230.2 166.5 232.8 146.3 221.0 133.3C213.7 125.4 210.7 117.4 211.1 107.0C211.3 102.1 211.5 100.7 212.8 96.8C217.9 81.3 234.8 70.7 237.5 81.3C238.3 84.4 237.3 86.2 233.3 88.8C227.0 93.0 223.0 100.6 223.0 108.4C223.0 115.0 224.9 119.4 230.9 126.2C233.7 129.4 238.0 136.7 238.0 138.2C238.0 138.5 238.2 139.1 238.5 139.7C239.7 142.6 240.7 149.2 240.6 153.5C240.5 157.3 240.5 157.3 244.9 158.2C250.7 159.4 256.5 158.5 261.3 155.5C282.7 142.8 273.4 111.2 248.5 111.6C241.2 111.8 237.7 105.9 242.6 101.4C246.5 97.8 259.6 99.3 267.4 104.2C269.9 105.8 270.1 105.2 270.1 97.7C270.1 80.2 260.4 64.9 244.5 57.4C241.7 56.1 240.0 55.4 238.8 55.1C238.0 54.9 237.8 54.5 237.7 52.7C237.2 40.1 226.7 30.0 214.3 30.0C208.0 30.0 207.5 30.4 208.3 34.3C210.2 42.3 208.8 53.1 205.0 60.8C203.8 63.1 203.8 63.5 204.8 65.4C207.6 70.7 209.1 82.8 207.5 86.1C206.7 87.6 205.3 89.0 204.6 89.0C204.3 89.0 204.0 89.1 203.9 89.3C203.3 90.3 199.5 89.6 198.0 88.3C196.2 86.8 196.0 86.1 196.0 81.6C196.0 73.8 193.8 68.2 188.6 63.3C186.8 61.6 183.1 59.0 182.3 59.0C182.2 59.0 181.6 58.8 181.1 58.5C179.1 57.5 176.7 57.0 174.0 56.8C169.0 56.6 167.0 55.1 166.5 51.2C165.8 45.1 174.7 42.7 183.6 46.5C184.2 46.8 184.9 47.0 185.1 47.0C185.8 47.0 189.7 49.1 192.2 50.8C195.5 53.0 195.4 53.0 196.4 49.0C197.9 42.5 196.5 33.2 193.2 27.8C178.5 3.9 144.1 9.0 137.5 36.2C135.9 42.7 137.3 55.3 140.7 64.2C144.7 74.5 150.2 82.2 159.2 90.0C164.1 94.3 168.5 98.6 171.8 102.7C174.0 105.3 175.3 107.2 179.2 113.2C180.3 114.9 182.3 118.8 183.6 121.7C183.9 122.3 184.2 123.1 184.4 123.4C185.0 124.7 187.6 132.5 188.3 135.2C192.1 150.1 191.8 164.8 187.4 174.0C187.1 174.6 186.6 175.4 186.4 175.7C185.1 177.3 196.6 181.5 200.5 180.8C200.9 180.7 201.7 180.6 202.3 180.5Z';
    const rustig = matchMedia('(prefers-reduced-motion: reduce)').matches;

    let kleur, vonk;
    const kleuren = () => { const c = getComputedStyle(canvas); kleur = c.getPropertyValue('--brain').trim(); vonk = c.getPropertyValue('--spark').trim(); };

    /* ── Vorm: de logolijn als reeksen punten, zodat hij kan bewegen ── */
    const logo = new Path2D(LOGO);
    const lijnen = LOGO.split('M').filter(Boolean).map(deel => {
        const g = deel.match(/-?[\d.]+/g).map(Number), uit = [];
        let x = g[0], y = g[1];
        for (let i = 2; i + 5 < g.length; i += 6) {
            const [a, b, c, e, X, Y] = g.slice(i, i + 6), n = Math.max(1, Math.round(Math.hypot(X - x, Y - y) / 2.5));
            for (let j = 0; j < n; j++) {
                const t = j / n, u = 1 - t;
                uit.push([u*u*u*x + 3*u*u*t*a + 3*u*t*t*c + t*t*t*X, u*u*u*y + 3*u*u*t*b + 3*u*t*t*e + t*t*t*Y]);
            }
            x = X; y = Y;
        }
        return uit;
    });
    // Hart van de lijn: elk randpunt een stukje naar binnen, daar lopen de impulsen
    const banen = lijnen.map(l => l.map((p, i) => {
        const q = l[(i + 1) % l.length], o = l[(i - 1 + l.length) % l.length];
        const dx = q[0] - o[0], dy = q[1] - o[1], n = Math.hypot(dx, dy) || 1;
        for (const z of [5, -5, 3, -3]) {
            const x = p[0] - dy / n * z, y = p[1] + dx / n * z;
            if (ctx.isPointInPath(logo, x, y, 'evenodd')) return [x, y];
        }
        return p;
    }));
    const omtrek = new Path2D('M' + lijnen.reduce((a, b) => a.length > b.length ? a : b).join('L') + 'Z');

    /* ── AI-helft: fijne datapunten plus een netwerk van knopen ── */
    const stof = [];
    for (let y = 1; y < H; y += 3) for (let x = 1; x < W; x += 3)
        if (ctx.isPointInPath(logo, x, y, 'evenodd')) stof.push({ x, y, a: R() * TAU, v: .4 + R() * 1.1, ver: R() ** 3, dy: R() - .5, wit: R() < .1 });
    const knopen = [];
    for (let i = 0; i < 3000 && knopen.length < 74; i++) {
        const x = R() * W, y = R() * H;
        if (ctx.isPointInPath(omtrek, x, y) && knopen.every(k => Math.hypot(k.x - x, k.y - y) > 19))
            knopen.push({ x, y, a: R() * TAU, v: .5 + R() * 1.1, r: 1.5 + R() * 1.5, buren: [], flits: 0 });
    }
    const draden = [];
    knopen.forEach((a, i) => knopen.slice(i + 1).forEach(b => {
        if (Math.hypot(a.x - b.x, a.y - b.y) < 37) { draden.push({ a, b, f: R() * TAU, v: .4 + R() * .8 }); a.buren.push(b); b.buren.push(a); }
    }));
    const signalen = Array.from({ length: 12 }, () => ({ t: 2 }));
    const impulsen = Array.from({ length: 7 }, () => ({ rest: 0 }));

    let w = 0, h = 0, split = W / 2, inBeeld = true, loopt = false, vorige = 0, zelf = -1e9;
    let muis = null, kracht = 0;

    /* Alles beweegt in dezelfde golf, met een duwtje van de muis */
    function golf(x, y, t) {
        let X = x + Math.sin(t * .9 + y * .035) * 1.7 + Math.sin(t * .55 + x * .02) * 1.1;
        let Y = y + Math.cos(t * .8 + x * .03) * 1.9;
        if (kracht > .01) {
            const dx = x - muis[0], dy = y - muis[1], d = Math.hypot(dx, dy) || 1, f = Math.max(0, 1 - d / 52);
            X += dx / d * f * f * 15 * kracht; Y += dy / d * f * f * 15 * kracht;
        }
        return [X, Y];
    }
    function stip(x, y, r) { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); }

    function teken(t, dt) {
        const d = canvas.width / w, s = w * .8 / W * (1 + Math.sin(t * .8) * .012);
        const ox = w * .17 + (w * .8 - W * s) / 2, oy = (h - H * s) / 2;
        ctx.setTransform(d, 0, 0, d, 0, 0);
        ctx.clearRect(0, 0, w, h);
        ctx.setTransform(d * s, 0, 0, d * s, d * ox, d * oy);

        // Mens: de vloeiende lijn
        ctx.save();
        ctx.beginPath(); ctx.rect(split, -30, W + 60, H + 60); ctx.clip();
        ctx.beginPath();
        for (const l of lijnen) { l.forEach((p, i) => { const q = golf(p[0], p[1], t); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }); ctx.closePath(); }
        ctx.fillStyle = kleur; ctx.fill('evenodd');
        ctx.strokeStyle = ctx.fillStyle = vonk; ctx.lineCap = 'round';
        for (const p of impulsen) {
            if (p.rest <= 0) {
                if (rustig) continue;
                const b = R() < .55 ? banen.reduce((x, y) => x.length > y.length ? x : y) : banen[R() * banen.length | 0];
                Object.assign(p, { b, i: R() * b.length, rest: 2 + R() * 3, z: R() < .5 ? 1 : -1, duur: 0 });
            }
            p.rest -= dt; p.duur += dt; p.i += p.z * dt * 30;
            const n = p.b.length, zicht = Math.min(1, p.duur * 2, p.rest * 2);
            for (let j = 0; j < 15; j++) {
                const q = p.b[((Math.round(p.i) - p.z * j) % n + n) % n], g = golf(q[0], q[1], t);
                ctx.globalAlpha = Math.max(0, zicht) * (1 - j / 15) * .85;
                stip(g[0], g[1], 1.9 - j * .09);
            }
        }
        ctx.restore();

        // AI: netwerk
        const plek = k => {
            const los = Math.min(Math.max((split - k.x) / 150, 0), 1), g = golf(k.x, k.y, t);
            k.X = g[0] - los * los * 16 + Math.sin(t * k.v + k.a) * 3;
            k.Y = g[1] + Math.cos(t * k.v * .7 + k.a) * 3;
            k.zicht = Math.min(Math.max((split - k.X) / 22, 0), 1);
        };
        knopen.forEach(plek);
        ctx.strokeStyle = kleur; ctx.lineWidth = .7;
        for (const l of draden) {
            const z = Math.min(l.a.zicht, l.b.zicht);
            if (!z) continue;
            ctx.globalAlpha = z * (.3 + .22 * Math.sin(t * l.v * 1.6 + l.f));
            ctx.beginPath(); ctx.moveTo(l.a.X, l.a.Y); ctx.lineTo(l.b.X, l.b.Y); ctx.stroke();
        }
        // AI: datapunten die naar links losser worden
        for (const p of stof) {
            if (p.x > split) continue;
            const k = Math.min((split - p.x) / 150, 1), weg = k * k * p.ver * 90, q = golf(p.x, p.y, t);
            const x = q[0] - weg + Math.sin(t * p.v + p.a) * k * 2.4;
            const y = q[1] + p.dy * weg * .9 + Math.cos(t * p.v * .8 + p.a) * k * 2.4;
            const g = 2.5 - k * .9 + Math.sin(t * 2 * p.v + p.a) * .35 * k;
            ctx.fillStyle = p.wit ? vonk : kleur;
            ctx.globalAlpha = 1 - k * (p.ver * .5 + .2);
            ctx.fillRect(x - g / 2, y - g / 2, g, g);
        }
        // AI: knopen en de signalen ertussen
        for (const k of knopen) {
            if (!k.zicht) continue;
            k.flits = Math.max(0, k.flits - dt * 1.6);
            const r = k.r + Math.sin(t * k.v * 1.5 + k.a) * .4 + k.flits * 1.6;
            ctx.fillStyle = kleur; ctx.globalAlpha = k.zicht * (.16 + k.flits * .25); stip(k.X, k.Y, r * 2.8);
            ctx.fillStyle = k.flits > .25 ? vonk : kleur; ctx.globalAlpha = k.zicht; stip(k.X, k.Y, r);
        }
        ctx.fillStyle = vonk;
        if (!rustig) for (const g of signalen) {
            g.t += dt * 1.5;
            if (g.t >= 1) {
                if (g.b) g.b.flits = 1;
                const van = g.b && g.b.zicht > .3 && R() < .85 ? g.b : knopen[R() * knopen.length | 0];
                g.a = van; g.b = van.buren[R() * van.buren.length | 0] || van; g.t = 0;
            }
            for (let j = 0; j < 5; j++) {
                const f = Math.max(0, g.t - j * .05);
                ctx.globalAlpha = Math.min(g.a.zicht, g.b.zicht) * (1 - j / 5);
                stip(g.a.X + (g.b.X - g.a.X) * f, g.a.Y + (g.b.Y - g.a.Y) * f, 1.7 - j * .2);
            }
        }
        ctx.globalAlpha = 1;
    }

    const grens = () => range.value / 100 * (W + 4) - 2;
    function lus(ms) {
        if (!inBeeld || document.hidden) { loopt = false; return; }
        const dt = Math.max(0, Math.min((ms - vorige) / 1000, .05)); vorige = ms;
        // Zolang niemand schuift, verandert het brein vanzelf
        if (ms - zelf > 7000) {
            const doel = 50 + Math.sin(ms / 2600) * 21;
            range.value = +range.value + (doel - range.value) * .03;
            zeg();
        }
        split += (grens() - split) * .12;
        kracht += ((muis && muis.raak ? 1 : 0) - kracht) * .08;
        teken(ms / 1000, dt);
        requestAnimationFrame(lus);
    }
    function start() { if (!loopt && !rustig) { loopt = true; vorige = performance.now(); requestAnimationFrame(lus); } }
    function zeg() {
        const v = +range.value, t = v > 88 ? 'Razendsnel in het verwerken van data.' : v > 62 ? 'Meer inzichten in minder tijd.' : v >= 38 ? 'Het beste van beide.' : v >= 12 ? 'Creativiteit, ervaring en persoonlijk inzicht.' : 'Strategie begint met het begrijpen van mensen.';
        if (say.textContent !== t) { say.textContent = t; range.setAttribute('aria-valuetext', t); }
    }
    const pak = () => { zelf = performance.now(); };
    range.addEventListener('pointerdown', pak);
    range.addEventListener('input', () => { pak(); zeg(); if (rustig) { split = grens(); teken(0, 0); } });
    canvas.addEventListener('pointermove', e => {
        const r = canvas.getBoundingClientRect(), s = w * .8 / W;
        muis = [(e.clientX - r.left - w * .17) / s, (e.clientY - r.top - (h - H * s) / 2) / s]; muis.raak = true;
    });
    canvas.addEventListener('pointerleave', () => { if (muis) muis.raak = false; });

    kleuren();
    new ResizeObserver(() => {
        const r = canvas.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
        if (!r.width) return;
        w = r.width; h = r.height; canvas.width = w * d; canvas.height = h * d;
        teken(performance.now() / 1000, 0);
    }).observe(canvas);
    new IntersectionObserver(e => { inBeeld = e[0].isIntersecting; if (inBeeld) start(); }).observe(canvas);
    document.addEventListener('visibilitychange', start);
    start();
})();
