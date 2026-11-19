/**
 * DEVANSH OS — portfolio
 * A small desktop in the browser: windows, a dock, Spotlight, a terminal, and
 * Devan, the AI twin whose hand-written answers are matched to questions by a
 * keyword scorer (see INTENT MATCHING).
 */

(function () {
    'use strict';

    // ===================================================================
    // WRITTEN ANSWERS
    // ===================================================================
    const KNOWLEDGE_BASE = {
        email: "devanshbhardwaj375@gmail.com",

        about: `I'm a second-year B.Tech CSE student at Global Institute of Technology (GIT), Jaipur, affiliated to Rajasthan Technical University (RTU), Kota. In my first year I started **Orbnet**, an internship discovery platform for students, and signed Avichal Techno Labs as our first paying client. I also spent three months as a paid frontend developer intern at **Palarsoft Internet Pvt. Ltd.**, building client websites and working on AI video pipelines, and I build websites as a freelancer.

Right now most of my spare time goes into data structures and algorithms in C++.`,

        orbnet: `**Orbnet** — founder and lead developer, May 2026 to now.

- An internship discovery platform for students that also helps early-stage startups find talent.
- It tracks the career pages of 80+ companies and brings every internship, trainee and entry-level role into one list, refreshed every 6 hours.
- Avichal Techno Labs signed on as our first paying partner.
- I run it end to end: building the platform, deploying it, onboarding users and running the Google Ads campaigns.
- Organised **Hackathon Paradise**, a 12-hour online hackathon with a ₹10K prize pool.
- Live at [orbnet.in](https://orbnet.in)

Why I started it: in first year I watched classmates who wanted real experience struggle to find internships that taught them anything. Orbnet connects them with startups that need the help.`,

        palarsoft: `**Palarsoft Internet Pvt. Ltd.** — frontend developer intern, April to June 2026. Paid and remote.

- Built responsive multi-page client blog websites from scratch with HTML, CSS, JavaScript and Bootstrap.
- Integrated HeyGen AI avatar videos into client landing pages and marketing material.
- Maintained production code and fixed UI issues from client feedback.

The certificate is issued and verified under the Ministry of Corporate Affairs (MCA), Government of India. It's in the Certificate app if you want to see it.`,

        avichal: `**Avichal Techno Labs website** — freelance project. [avichaltechnolabs.com](https://avichaltechnolabs.com/)

I built the website for Avichal Techno Labs, a software company in Jaipur that makes websites, mobile apps and custom software for businesses.

Avichal Techno Labs was also Orbnet's first paying partner.`,

        library: `**Vidhyasthali Library** — freelance project. [vidhyasthalilibrary.online](https://www.vidhyasthalilibrary.online/)

I designed and built the website for Vidhyasthali Library, a library and reading hall for students in Barmer, Rajasthan.

- Shows off the 32+ desk AC reading hall to students looking for a place to study.
- 12+ classic Hindi and English books students can read online for free. No sign-up.
- Mobile-first layout that loads quickly, built with plain HTML, CSS and JavaScript, with care for typography and SEO.`,

        freelance: `I take on freelance website projects. Two I've shipped:

- **Avichal Techno Labs** — website for a software company in Jaipur. [avichaltechnolabs.com](https://avichaltechnolabs.com/)
- **Vidhyasthali Library** — website for a library and reading hall in Barmer. [vidhyasthalilibrary.online](https://www.vidhyasthalilibrary.online/)

Need a website? [Email me](mailto:devanshbhardwaj375@gmail.com).`,

        skills: `What I work with:

- **Frontend:** HTML, CSS (grid, flexbox, animation), JavaScript (ES6+), Bootstrap 5
- **Problem solving:** C and C++, data structures and algorithms
- **Media:** HeyGen, DaVinci Resolve 19, Canva, prompt engineering
- **Tools:** Git and GitHub, VS Code, MongoDB basics, Google Ads

Right now I'm working through DSA in C++ alongside my B.Tech coursework.`,

        creative: `**Algorithm Soft** is a YouTube channel where I make educational programming videos.

A few videos:

- [The truth of AI with @SidTheITGuy](https://www.youtube.com/watch?v=8cXKNMIJSi8) (14:29)
- [AI will not replace all programmers and jobs](https://www.youtube.com/watch?v=yzb_Qfwg02w) (7:20)
- [Best tips to earn money from coding as a student](https://www.youtube.com/watch?v=HskskuRby7s) (2:30)
- [How to eat food in a FAANG company with the help of DSA](https://www.youtube.com/watch?v=iPamLrQiiwY) (8:07)

Watch the rest at [youtube.com/@algorithmsoft](https://www.youtube.com/@algorithmsoft)`,

        hackathon: `**Hackathon Paradise** — a hackathon I organised through Orbnet on 11 October.

- 100% online, 12 hours, teams of 1–4.
- Three rounds: PPT round, prototype, then a mega final. Open innovation alongside set problem statements.
- ₹10K prize pool: ₹7,000 and goodies for first, a gaming mouse and gear for second, goodies for third.
- Entry was ₹200 per team.
- Sponsored by nexttool.in, Palarsoft Internet Pvt. Ltd., Unauthorized Production and The Darbar.

As the organiser I set up registration, wrote the problem statements and submission guidelines, and coordinated teams, mentors and judging.`,

        certificate: `**Internship certificate — Palarsoft Internet Pvt. Ltd.**

Frontend developer intern, three-month paid programme. The certificate is recognised under the Ministry of Corporate Affairs (MCA), Government of India.

You can view the full-resolution copy and download it in the Certificate app.`,

        projects: `Things I've shipped:

1. **Orbnet** — my startup: internship discovery, with Avichal Techno Labs as first partner. [orbnet.in](https://orbnet.in)
2. **Avichal Techno Labs** — freelance website for a software company in Jaipur. [avichaltechnolabs.com](https://avichaltechnolabs.com/)
3. **Vidhyasthali Library** — freelance website for a library and reading hall in Barmer. [vidhyasthalilibrary.online](https://www.vidhyasthalilibrary.online/)
4. **Client blog platform** — multi-page blog built during my Palarsoft internship.
5. **Algorithm Soft** — a YouTube channel with educational programming videos. [youtube.com/@algorithmsoft](https://www.youtube.com/@algorithmsoft)

Screenshots and links are in the Projects app.`,

        contact: `Email is the quickest way to reach me.

- Email: [devanshbhardwaj375@gmail.com](mailto:devanshbhardwaj375@gmail.com)
- LinkedIn: [devansh-bhardwaj](https://www.linkedin.com/in/devansh-bhardwaj-b82632324/)
- GitHub: [I-am-devansh-bhardwaj](https://github.com/I-am-devansh-bhardwaj)
- Startup: [orbnet.in](https://orbnet.in)
- YouTube: [@algorithmsoft](https://www.youtube.com/@algorithmsoft)
- Based in Jaipur, Rajasthan, India

I'm open to frontend roles, internships and collaborations.`,

        resume: `The short version:

- **Education:** B.Tech CSE, second year — Global Institute of Technology (GIT), Jaipur, affiliated to RTU Kota
- **Experience:** paid frontend developer intern, Palarsoft Internet Pvt. Ltd. (MCA-recognised certificate)
- **Startup:** founder and developer, Orbnet ([orbnet.in](https://orbnet.in))
- **Freelance:** websites for Avichal Techno Labs and Vidhyasthali Library
- **Stack:** HTML, CSS, JavaScript, Bootstrap, C++, HeyGen, DaVinci Resolve`,

        greeting: `Hey, I'm **Devan**, Devansh's AI twin. I answer as him, using words he wrote himself.

Ask me about Orbnet, the Palarsoft internship, his freelance work, Algorithm Soft, Hackathon Paradise, or how DSA in C++ is going.`,

        devan: `I'm **Devan**, Devansh Bhardwaj's AI twin. Think of me as a version of him you can talk to any time.

Ask me anything about his work and I'll answer in his voice: his startup Orbnet, his internship at Palarsoft, the websites he's built, his YouTube channel, or how to get in touch.

This whole site is **Devansh OS**: every app on the desktop is a part of his portfolio. Every answer is written by Devansh himself, so what you read is exactly what he'd tell you.`,

        overview: `I'm a second-year B.Tech CSE student at GIT Jaipur (affiliated to RTU Kota). I founded Orbnet ([orbnet.in](https://orbnet.in)), did a paid frontend internship at Palarsoft, and build websites as a freelancer, including [avichaltechnolabs.com](https://avichaltechnolabs.com/) and [vidhyasthalilibrary.online](https://www.vidhyasthalilibrary.online/).

Some things you could ask about:

- how Orbnet got its first paying partner
- what I shipped at Palarsoft
- where I'm at with C++ and DSA
- how to get in touch`
    };

    // ===================================================================
    // UTILITIES
    // ===================================================================
    const $ = (sel, root = document) => root.querySelector(sel);
    const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

    // Storage can throw in private mode or with site data blocked; never let it break the page
    function safeStorage(kind) {
        return {
            get(key) {
                try { return window[kind].getItem(key); } catch (e) { return null; }
            },
            set(key, value) {
                try { window[kind].setItem(key, value); } catch (e) { /* ignore */ }
            },
            remove(key) {
                try { window[kind].removeItem(key); } catch (e) { /* ignore */ }
            }
        };
    }
    const store = safeStorage('localStorage');
    const session = safeStorage('sessionStorage');

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const phoneQuery = window.matchMedia('(max-width: 900px), (max-height: 520px)');
    const isPhone = () => phoneQuery.matches;
    const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

    function escapeHtml(text) {
        return String(text)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    // Clipboard with a fallback for http:// and file:// where the async API is unavailable
    function copyText(text) {
        if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
        return new Promise((resolve, reject) => {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.setAttribute('readonly', '');
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            try {
                document.execCommand('copy') ? resolve() : reject(new Error('copy failed'));
            } catch (err) {
                reject(err);
            } finally {
                ta.remove();
            }
        });
    }

    function openLink(url) {
        if (url.startsWith('mailto:')) window.location.href = url;
        else window.open(url, '_blank', 'noopener');
    }

    // ===================================================================
    // SOUND (tiny synthesized clicks)
    // ===================================================================
    let audioMuted = store.get('devansh_audio_muted') === '1';
    let audioCtx = null;

    function playChime(type) {
        if (audioMuted) return;
        try {
            if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            if (audioCtx.state === 'suspended') audioCtx.resume();
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            const now = audioCtx.currentTime;
            const tones = {
                open: ['sine', 520, 780, 0.03, 0.12],
                close: ['sine', 600, 380, 0.025, 0.1],
                send: ['sine', 440, 880, 0.035, 0.15],
                receive: ['sine', 587, 880, 0.04, 0.2],
                click: ['triangle', 320, 320, 0.02, 0.05]
            };
            const [wave, from, to, vol, dur] = tones[type] || tones.click;
            osc.type = wave;
            osc.frequency.setValueAtTime(from, now);
            osc.frequency.exponentialRampToValueAtTime(to, now + dur * 0.8);
            gain.gain.setValueAtTime(vol, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
            osc.start(now);
            osc.stop(now + dur);
        } catch (e) {
            // Audio not allowed or not supported
        }
    }

    function setSound(on) {
        audioMuted = !on;
        store.set('devansh_audio_muted', audioMuted ? '1' : '0');
        $('#soundBtn').setAttribute('aria-pressed', String(on));
        $('#soundSwitch').setAttribute('aria-checked', String(on));
        syncControlCenter();
    }

    // ===================================================================
    // NOTIFICATIONS
    // ===================================================================
    function iconFor(app) {
        const src = $(`.dock-item[data-open="${app}"] .app-icon`) || $(`.desk-icon[data-open="${app}"] .app-icon`);
        return src ? src.cloneNode(true) : document.createElement('span');
    }

    function notify({ app = 'devan', title, body, actionLabel, action, timeout = 4500 }) {
        const el = document.createElement('div');
        el.className = 'notice';
        el.setAttribute('role', 'status');
        el.appendChild(iconFor(app));
        const text = document.createElement('div');
        text.className = 'notice-text';
        text.innerHTML = `<p class="notice-title">${escapeHtml(title)}</p>${body ? `<p class="notice-body">${escapeHtml(body)}</p>` : ''}`;
        el.appendChild(text);
        if (actionLabel && action) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'notice-action';
            btn.textContent = actionLabel;
            btn.addEventListener('click', () => { action(); dismiss(); });
            el.appendChild(btn);
        }
        $('#notices').appendChild(el);

        let gone = false;
        function dismiss() {
            if (gone) return;
            gone = true;
            el.classList.add('leaving');
            setTimeout(() => el.remove(), 260);
        }
        el.addEventListener('click', (e) => { if (!e.target.closest('.notice-action')) dismiss(); });
        setTimeout(dismiss, timeout);
    }

    // ===================================================================
    // WINDOW MANAGER
    // ===================================================================
    const APPS = {
        about: { w: 780, h: 570 },
        projects: { w: 920, h: 620 },
        experience: { w: 640, h: 620 },
        youtube: { w: 780, h: 620 },
        hackathon: { w: 840, h: 640 },
        certificate: { w: 760, h: 660 },
        skills: { w: 560, h: 640 },
        contact: { w: 560, h: 660 },
        devan: { w: 460, h: 640 },
        terminal: { w: 680, h: 440 },
        settings: { w: 520, h: 520 }
    };
    const DOCK_SPACE = 92;
    const wins = {};
    let zTop = 100;
    let cascade = 0;

    const menubarHeight = () => $('.menubar').offsetHeight;
    const visibleWins = () => Object.values(wins).filter(w => !w.hidden);

    function buildWindow(section) {
        const id = section.dataset.app;
        const title = section.dataset.title;
        const body = document.createElement('div');
        body.className = 'win-body';
        while (section.firstChild) body.appendChild(section.firstChild);

        const bar = document.createElement('header');
        bar.className = 'win-bar';
        bar.innerHTML = `
            <div class="win-start">
                <div class="win-controls">
                    <button class="wc wc-close" type="button" data-win="close" aria-label="Close ${escapeHtml(title)}"></button>
                    <button class="wc wc-min" type="button" data-win="min" aria-label="Minimize ${escapeHtml(title)}"></button>
                    <button class="wc wc-max" type="button" data-win="max" aria-label="Maximize ${escapeHtml(title)}"></button>
                </div>
                <button class="win-back" type="button" data-win="close">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="15 18 9 12 15 6"></polyline></svg>Home
                </button>
            </div>
            <h2 class="win-title">${escapeHtml(title)}</h2>
            <span></span>`;

        section.appendChild(bar);
        section.appendChild(body);
        section.setAttribute('role', 'dialog');
        section.setAttribute('aria-label', title);
        section.tabIndex = -1;
        wins[id] = section;
        enableDrag(section, bar);
    }

    function placeWindow(win, id, place) {
        const spec = APPS[id];
        const top = menubarHeight() + 12;
        const bottom = window.innerHeight - DOCK_SPACE;
        const w = Math.min(spec.w, window.innerWidth - 24);
        const h = Math.min(spec.h, bottom - top - 8);
        let left;
        let y;

        // Never open on top of the desktop icons
        const icons = $('.desk-icons').getBoundingClientRect();
        const minLeft = icons.width ? icons.right + 16 : 8;

        if (place === 'left' || place === 'right') {
            // Startup layout: About and Devan side by side, centred as a pair
            const pairW = APPS.about.w + 24 + APPS.devan.w;
            const start = Math.max(minLeft, (window.innerWidth - pairW) / 2 + 40);
            left = place === 'left' ? start : start + APPS.about.w + 24;
            y = top + 22;
        } else {
            const offset = (cascade++ % 6) * 28 - 70;
            left = (window.innerWidth - w) / 2 + offset;
            y = top + Math.max(0, (bottom - top - h) * 0.35) + offset * 0.6;
        }

        win.style.width = w + 'px';
        win.style.height = h + 'px';
        win.style.left = clamp(left, Math.min(minLeft, window.innerWidth - w - 8), window.innerWidth - w - 8) + 'px';
        win.style.top = clamp(y, top, Math.max(top, bottom - h)) + 'px';
    }

    function focusWin(win) {
        if (!win || win.hidden) return;
        // Keep window layers below the dock (1400) and menu bar (1500)
        if (zTop > 1200) {
            zTop = 100;
            Object.values(wins).sort((a, b) => (+a.style.zIndex || 0) - (+b.style.zIndex || 0))
                .forEach(w => { w.style.zIndex = ++zTop; });
        }
        if (!win.classList.contains('focused')) {
            $$('.win.focused').forEach(w => w.classList.remove('focused'));
            win.classList.add('focused');
        }
        if (+win.style.zIndex !== zTop) win.style.zIndex = ++zTop;
        $('#menuAppName').textContent = win.dataset.title;
    }

    function focusTopmost() {
        const top = visibleWins().sort((a, b) => (+b.style.zIndex || 0) - (+a.style.zIndex || 0))[0];
        if (top) focusWin(top);
        else $('#menuAppName').textContent = 'Devansh OS';
    }

    function syncState() {
        const open = visibleWins();
        $$('.dock-item').forEach(item => {
            const w = wins[item.dataset.open];
            item.classList.toggle('running', !!w && (!w.hidden || w.classList.contains('minimized')));
        });
        document.body.classList.toggle('app-open', isPhone() && open.length > 0);
        document.body.classList.toggle('field-dim', (isPhone() && open.length > 0) || open.some(w => w.classList.contains('max')));
    }

    // macOS-style zoom: a window grows out of the icon that opened it
    function animateOpen(win, source) {
        if (reduceMotion) return;
        if (isPhone() || !win.animate || !source || !source.getClientRects().length) {
            win.classList.add('opening');
            win.addEventListener('animationend', () => win.classList.remove('opening'), { once: true });
            return;
        }
        const from = source.getBoundingClientRect();
        const to = win.getBoundingClientRect();
        const scale = clamp(from.width / to.width, 0.05, 1);
        const dx = from.left + from.width / 2 - (to.left + to.width / 2);
        const dy = from.top + from.height / 2 - (to.top + to.height / 2);
        win.animate([
            { transform: `translate(${dx}px, ${dy}px) scale(${scale})`, opacity: 0 },
            { opacity: 1, offset: 0.3 },
            { transform: 'none', opacity: 1 }
        ], { duration: 380, easing: 'cubic-bezier(0.2, 0.9, 0.25, 1)' });
    }

    // The dock icon bounces while its app launches
    function bounceDock(id) {
        const item = $(`.dock-item[data-open="${id}"]`);
        if (!item || reduceMotion || isPhone() || !item.animate) return;
        item.animate([
            { transform: 'translateY(0)' },
            { transform: 'translateY(-16px)', offset: 0.3 },
            { transform: 'translateY(0)', offset: 0.6 },
            { transform: 'translateY(-6px)', offset: 0.8 },
            { transform: 'translateY(0)' }
        ], { duration: 650, easing: 'ease-out' });
    }

    // Animate a size/position change (maximize, snap)
    function animateGeometry(win, change) {
        if (reduceMotion) {
            change();
            return;
        }
        win.classList.add('geom-anim');
        change();
        clearTimeout(win.geomTimer);
        win.geomTimer = setTimeout(() => win.classList.remove('geom-anim'), 320);
    }

    function openApp(id, opts = {}) {
        const win = wins[id];
        if (!win) return null;
        closeOsMenu();
        closeControlCenter();
        setMission(false);

        if (win.hidden) {
            const wasRunning = win.classList.contains('minimized');
            if (!isPhone() && (!win.dataset.placed || opts.place)) {
                placeWindow(win, id, opts.place);
                win.dataset.placed = '1';
            }
            win.classList.remove('minimized');
            win.hidden = false;
            animateOpen(win, opts.from || $(`.dock-item[data-open="${id}"]`));
            if (!wasRunning) bounceDock(id);
            playChime('open');
        }
        focusWin(win);
        syncState();

        if (!opts.quiet) {
            if (id === 'terminal') setTimeout(() => $('#termInput').focus({ preventScroll: true }), 60);
            else if (id === 'devan' && finePointer) setTimeout(() => $('#promptInput').focus({ preventScroll: true }), 60);
            else win.focus({ preventScroll: true });
        }
        return win;
    }

    function closeApp(id) {
        const win = wins[id];
        if (!win || win.hidden) return;
        win.hidden = true;
        win.classList.remove('focused', 'max', 'minimized', 'minimizing');
        if (id === 'devan' && 'speechSynthesis' in window) window.speechSynthesis.cancel();
        playChime('close');
        focusTopmost();
        syncState();
    }

    function minimizeApp(id) {
        const win = wins[id];
        if (!win || win.hidden) return;
        const finish = () => {
            win.hidden = true;
            win.classList.remove('minimizing', 'focused');
            win.classList.add('minimized');
            focusTopmost();
            syncState();
        };
        if (reduceMotion) return finish();

        const dockIcon = $(`.dock-item[data-open="${id}"]`);
        const from = win.getBoundingClientRect();
        const to = dockIcon ? dockIcon.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight, width: 0, height: 0 };
        win.style.setProperty('--tx', `${to.left + to.width / 2 - (from.left + from.width / 2)}px`);
        win.style.setProperty('--ty', `${to.top + to.height / 2 - (from.top + from.height / 2)}px`);
        win.classList.add('minimizing');
        setTimeout(finish, 330);
    }

    function toggleMax(id) {
        const win = wins[id];
        if (!win || isPhone()) return;
        const maximize = !win.classList.contains('max');
        animateGeometry(win, () => win.classList.toggle('max', maximize));
        focusWin(win);
        syncState();
    }

    function enableDrag(win, bar) {
        let drag = null;
        const preview = $('#snapPreview');

        // Drag to the left or right edge to fill half the screen, or to the top to maximize
        const zoneAt = (x, y) => {
            if (y <= menubarHeight() + 2) return 'max';
            if (x <= 6) return 'left';
            if (x >= window.innerWidth - 6) return 'right';
            return null;
        };
        const zoneRect = (zone) => {
            const top = menubarHeight() + 8;
            const height = window.innerHeight - top - DOCK_SPACE + 4;
            const half = (window.innerWidth - 24) / 2;
            if (zone === 'left') return { left: 8, top, width: half, height };
            if (zone === 'right') return { left: 16 + half, top, width: half, height };
            return { left: 8, top, width: window.innerWidth - 16, height };
        };
        const showPreview = (zone) => {
            if (!zone) {
                preview.hidden = true;
                return;
            }
            const r = zoneRect(zone);
            Object.assign(preview.style, {
                left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', zIndex: String(zTop - 1)
            });
            preview.hidden = false;
        };
        const snapTo = (zone) => {
            if (zone === 'max') {
                animateGeometry(win, () => win.classList.add('max'));
                syncState();
                return;
            }
            if (!win.dataset.snap) win.dataset.prevSize = `${win.offsetWidth},${win.offsetHeight}`;
            const r = zoneRect(zone);
            win.dataset.snap = zone;
            animateGeometry(win, () => {
                win.style.left = r.left + 'px';
                win.style.top = r.top + 'px';
                win.style.width = r.width + 'px';
                win.style.height = r.height + 'px';
            });
        };
        // Pulling a snapped or maximized window away restores its old size under the pointer
        const unsnap = (e) => {
            const rect = win.getBoundingClientRect();
            const ratio = (e.clientX - rect.left) / rect.width;
            win.classList.remove('max');
            let w = win.offsetWidth;
            let h = win.offsetHeight;
            if (win.dataset.snap) {
                const [pw, ph] = (win.dataset.prevSize || '').split(',').map(Number);
                w = pw || APPS[win.dataset.app].w;
                h = ph || APPS[win.dataset.app].h;
                delete win.dataset.snap;
            }
            win.style.width = w + 'px';
            win.style.height = h + 'px';
            drag.dx = w * ratio;
            drag.dy = e.clientY - rect.top;
            syncState();
        };

        bar.addEventListener('pointerdown', (e) => {
            if (isPhone() || e.button !== 0 || e.target.closest('button') || document.body.classList.contains('mission')) return;
            focusWin(win);
            win.style.zIndex = (zTop += 2);
            drag = { id: e.pointerId, sx: e.clientX, sy: e.clientY, dx: e.clientX - win.offsetLeft, dy: e.clientY - win.offsetTop, moving: false, zone: null };
            bar.setPointerCapture(e.pointerId);
        });
        bar.addEventListener('pointermove', (e) => {
            if (!drag || e.pointerId !== drag.id) return;
            if (!drag.moving) {
                if (Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 4) return;
                drag.moving = true;
                if (win.classList.contains('max') || win.dataset.snap) unsnap(e);
            }
            const x = clamp(e.clientX - drag.dx, 120 - win.offsetWidth, window.innerWidth - 120);
            const y = clamp(e.clientY - drag.dy, menubarHeight(), window.innerHeight - 60);
            win.style.left = x + 'px';
            win.style.top = y + 'px';
            const zone = zoneAt(e.clientX, e.clientY);
            if (zone !== drag.zone) {
                drag.zone = zone;
                showPreview(zone);
            }
        });
        const end = (e) => {
            if (!drag || e.pointerId !== drag.id) return;
            const zone = drag.moving ? drag.zone : null;
            drag = null;
            showPreview(null);
            if (zone) snapTo(zone);
        };
        bar.addEventListener('pointerup', end);
        bar.addEventListener('pointercancel', end);
        bar.addEventListener('dblclick', (e) => {
            if (!e.target.closest('button')) toggleMax(win.dataset.app);
        });
        win.addEventListener('pointerdown', () => focusWin(win), true);
        win.addEventListener('focusin', () => focusWin(win));
    }

    // After the browser window changes size, shrink and move windows so they stay fully on screen
    function keepWindowsOnScreen() {
        if (isPhone()) return;
        const top = menubarHeight() + 8;
        const bottom = window.innerHeight - DOCK_SPACE;
        visibleWins().forEach(win => {
            if (!win.dataset.placed) {
                // Opened full screen on a phone or tablet, now shown as a window: give it a proper spot
                placeWindow(win, win.dataset.app);
                win.dataset.placed = '1';
                return;
            }
            if (win.classList.contains('max')) return;
            const w = Math.min(win.offsetWidth, window.innerWidth - 16);
            const h = Math.min(win.offsetHeight, bottom - top);
            win.style.width = w + 'px';
            win.style.height = h + 'px';
            win.style.left = clamp(win.offsetLeft, 8, window.innerWidth - w - 8) + 'px';
            win.style.top = clamp(win.offsetTop, top, Math.max(top, bottom - h)) + 'px';
        });
    }

    // ===================================================================
    // MENU BAR: logo menu & clock
    // ===================================================================
    const osMenu = $('#osMenu');
    const osMenuBtn = $('#osMenuBtn');

    function closeOsMenu() {
        if (osMenu.hidden) return;
        osMenu.hidden = true;
        osMenuBtn.setAttribute('aria-expanded', 'false');
    }

    osMenuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const open = osMenu.hidden;
        osMenu.hidden = !open;
        osMenuBtn.setAttribute('aria-expanded', String(open));
        if (open) osMenu.querySelector('button').focus();
    });

    const ACTIONS = {
        spotlight: () => openSpotlight(),
        mission: () => setMission(!document.body.classList.contains('mission')),
        'show-desktop': () => visibleWins().forEach(w => minimizeApp(w.dataset.app)),
        restart: () => {
            session.remove('devansh_booted');
            window.location.reload();
        }
    };

    const clock = $('#menuClock');
    function tickClock() {
        const d = new Date();
        const time = d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
        const day = d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
        clock.textContent = isPhone() ? time.replace(/\s?[AP]M$/, '') : `${day}  ${time}`;
        clock.dateTime = d.toISOString();
    }

    // ===================================================================
    // GLOBAL CLICK ROUTING (data-open, data-ask, data-zoom, data-win, ...)
    // ===================================================================
    document.addEventListener('click', (e) => {
        // In Mission Control, clicking a window brings it forward; clicking anything else just leaves
        if (document.body.classList.contains('mission') && !e.target.closest('#missionBtn')) {
            const picked = e.target.closest('.win');
            setMission(false);
            if (picked) {
                focusWin(picked);
                return;
            }
        }
        if (!e.target.closest('#osMenu, #osMenuBtn')) closeOsMenu();
        if (!e.target.closest('#audienceSelector')) setAudienceMenu(false);
        if (!e.target.closest('#controlCenter, #ccBtn')) closeControlCenter();
        if (!e.target.closest('#ctxMenu')) closeContextMenu();
        if (e.target.id === 'desktop') {
            $$('.win.focused').forEach(w => w.classList.remove('focused'));
            $('#menuAppName').textContent = 'Devansh OS';
        }

        const winBtn = e.target.closest('[data-win]');
        if (winBtn) {
            const id = winBtn.closest('.win').dataset.app;
            ({ close: closeApp, min: minimizeApp, max: toggleMax })[winBtn.dataset.win](id);
            return;
        }
        const opener = e.target.closest('[data-open]');
        if (opener) {
            openApp(opener.dataset.open, { from: opener });
            return;
        }
        const ask = e.target.closest('[data-ask]');
        if (ask) {
            askDevan(ask.dataset.ask);
            return;
        }
        const zoom = e.target.closest('[data-zoom]');
        if (zoom) {
            openLightbox(zoom.dataset.zoom, zoom.querySelector('img')?.alt || '');
            return;
        }
        const project = e.target.closest('[data-project].finder-item');
        if (project) {
            selectProject(project.dataset.project);
            return;
        }
        const action = e.target.closest('[data-action]');
        if (action && ACTIONS[action.dataset.action]) {
            closeOsMenu();
            ACTIONS[action.dataset.action]();
        }
    });

    // ===================================================================
    // PROJECTS (finder)
    // ===================================================================
    function selectProject(name) {
        $$('.finder-item').forEach(b => b.classList.toggle('active', b.dataset.project === name));
        $$('.project').forEach(p => p.classList.toggle('active', p.dataset.project === name));
        const main = $('.finder-main');
        if (main) main.scrollTop = 0;
        const item = $(`.finder-item[data-project="${name}"]`);
        if (item && isPhone()) item.scrollIntoView({ inline: 'center', block: 'nearest' });
    }

    function openProject(name) {
        openApp('projects');
        selectProject(name);
    }

    // ===================================================================
    // IMAGE VIEWER
    // ===================================================================
    const lightbox = $('#lightbox');
    const lightboxImg = $('#lightboxImg');
    let lightboxReturn = null;

    function openLightbox(src, alt) {
        lightboxReturn = document.activeElement;
        lightboxImg.src = src;
        lightboxImg.alt = alt || '';
        lightbox.hidden = false;
        $('#lightboxClose').focus();
    }

    function closeLightbox() {
        lightbox.hidden = true;
        if (lightboxReturn && lightboxReturn.focus) lightboxReturn.focus();
    }

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox || e.target.closest('#lightboxClose')) closeLightbox();
    });

    // ===================================================================
    // PROFILE PHOTO, SETTINGS
    // ===================================================================
    const AVATAR_SOURCES = {
        bridge: 'devansh-bridge-hd.jpg',
        cutout: 'avatar_badges.jpg',
        '3d': 'avatar.png'
    };
    let activeAvatar = store.get('devansh_avatar_mode') || 'bridge';
    const currentAvatarSrc = () => AVATAR_SOURCES[activeAvatar] || AVATAR_SOURCES.bridge;

    // Fallback for broken avatar images; stops after one retry so it can't loop
    window.handleAvatarError = function (img) {
        if (img.dataset.fallback) {
            img.onerror = null;
            img.style.visibility = 'hidden';
            return;
        }
        img.dataset.fallback = '1';
        img.src = 'avatar_final.jpg';
    };

    function applyAvatar(mode, animate) {
        activeAvatar = AVATAR_SOURCES[mode] ? mode : 'bridge';
        store.set('devansh_avatar_mode', activeAvatar);
        $$('.seg[data-avatar]').forEach(b => b.classList.toggle('active', b.dataset.avatar === activeAvatar));
        $$('.avatar-img, .reply-avatar img').forEach(img => {
            delete img.dataset.fallback;
            img.style.visibility = '';
            img.src = currentAvatarSrc();
        });
        const photo = $('#heroPhoto');
        if (photo && animate && !reduceMotion) {
            photo.classList.remove('flip');
            void photo.offsetWidth;
            photo.classList.add('flip');
        }
    }

    $$('.seg[data-avatar]').forEach(btn => {
        btn.addEventListener('click', () => {
            applyAvatar(btn.dataset.avatar, true);
            playChime('click');
        });
    });

    $('#soundBtn').addEventListener('click', () => {
        setSound(audioMuted);
        notify({ app: 'settings', title: audioMuted ? 'Sound off' : 'Sound on', timeout: 1800 });
    });
    $('#soundSwitch').addEventListener('click', () => setSound(audioMuted));

    function setTheme(name, announce) {
        const dark = name === 'dark';
        if (dark) document.documentElement.dataset.theme = 'dark';
        else document.documentElement.removeAttribute('data-theme');
        store.set('devansh_theme', dark ? 'dark' : 'light');
        $$('.seg[data-theme-choice]').forEach(b => b.classList.toggle('active', b.dataset.themeChoice === (dark ? 'dark' : 'light')));
        const meta = $('meta[name="theme-color"]');
        if (meta) meta.content = dark ? '#08080a' : '#f3f3f1';
        if (announce) notify({ app: 'settings', title: dark ? 'Dark mode on' : 'Light mode on', timeout: 1800 });
        syncControlCenter();
    }

    $$('.seg[data-theme-choice]').forEach(btn => {
        btn.addEventListener('click', () => {
            setTheme(btn.dataset.themeChoice);
            playChime('click');
        });
    });

    function setMotion(on) {
        document.body.classList.toggle('field-paused', !on);
        store.set('devansh_motion', on ? '1' : '0');
        $('#motionSwitch').setAttribute('aria-checked', String(on));
        syncControlCenter();
    }
    $('#motionSwitch').addEventListener('click', () => setMotion(document.body.classList.contains('field-paused')));

    // About: the photo leans toward the pointer
    if (finePointer && !reduceMotion) {
        const portal = $('#heroPortal');
        let raf = 0;
        window.addEventListener('pointermove', (e) => {
            if (wins.about.hidden) return;
            cancelAnimationFrame(raf);
            raf = requestAnimationFrame(() => {
                const r = portal.getBoundingClientRect();
                const dx = (e.clientX - (r.left + r.width / 2)) / window.innerWidth;
                const dy = (e.clientY - (r.top + r.height / 2)) / window.innerHeight;
                portal.style.setProperty('--ry', (dx * 36).toFixed(2) + 'deg');
                portal.style.setProperty('--rx', (-dy * 36).toFixed(2) + 'deg');
            });
        }, { passive: true });
    }

    // ===================================================================
    // CONTACT
    // ===================================================================
    $('#copyEmailBtn').addEventListener('click', () => {
        copyText(KNOWLEDGE_BASE.email)
            .then(() => notify({ app: 'contact', title: 'Email copied', body: KNOWLEDGE_BASE.email, timeout: 2500 }))
            .catch(() => notify({ app: 'contact', title: 'Copy failed', body: KNOWLEDGE_BASE.email }));
    });

    $('#composeForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const subject = $('#composeSubject').value.trim() || 'Hello from your portfolio';
        const body = $('#composeBody').value.trim();
        window.location.href = `mailto:${KNOWLEDGE_BASE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });

    // ===================================================================
    // INTENT MATCHING & RESPONSES
    // Each intent scores the question by whole-word matches. Specific names
    // ("heygen", "palarsoft") weigh 3, topic words 2, loose words 1, and the
    // highest total wins — so "experience as a hackathon organiser" lands on
    // the hackathon answer instead of whichever generic word matched first.
    // ===================================================================
    const INTENTS = [
        { id: 'certificate', terms: [[3, 'certificates?', 'mca', 'credentials?'], [2, 'verif(y|ied|ication)', 'proof']] },
        { id: 'avichal', terms: [[4, 'avichal', 'avichaltechnolabs', 'techno labs']] },
        { id: 'library', terms: [[3, 'vidhyasthali', 'library', 'barmer'], [1, 'books?', 'reading']] },
        { id: 'freelance', terms: [[3, 'freelanc\\w*', 'clients?', 'client work'], [2, 'websites?', 'hire you for']] },
        { id: 'creative', terms: [[3, 'algorithm soft', 'youtube', 'yt', 'channel'], [2, 'videos?', 'creative']] },
        { id: 'hackathon', terms: [[3, 'hackathons?', 'paradise'], [2, 'organi[sz](er|ing|e|ed)', 'leadership', 'events?', 'prizes?', 'sponsors?', 'competition'], [1, 'lead']] },
        { id: 'orbnet', terms: [[3, 'orbnet'], [2, 'startups?', 'founder', 'found(ed|ing)?', 'entrepreneur\\w*', 'partner']] },
        { id: 'palarsoft', terms: [[3, 'palarsoft'], [2, 'internships?', 'intern', 'experience', 'jobs?', 'career', 'employment'], [1, 'professional', 'company']] },
        { id: 'contact', terms: [[3, 'contact', 'hire', 'hiring', 'email', 'linkedin', 'github', 'get in touch'], [2, 'reach', 'collaborat\\w*', 'message', 'available', 'repos?']] },
        { id: 'resume', terms: [[3, 'resume', 'cv']] },
        { id: 'skills', terms: [[3, 'skills?', 'stack', 'heygen', 'davinci', 'canva', 'prompt engineering', 'c\\+\\+', 'dsa', 'javascript', 'html', 'css', 'bootstrap', 'mongo(db)?', 'data structures'], [2, 'tech(nical|nologies|nology)?', 'languages?', 'algorithms?', 'coding', 'programming', 'tools']] },
        { id: 'projects', terms: [[3, 'projects?', 'shipped', 'showcase'], [1, 'built', 'build', 'work', 'made', 'apps?', 'live']] },
        { id: 'about', terms: [[3, 'about (yourself|you)', 'who are you', 'bio', 'yourself'], [2, 'background', 'college', 'education', 'degree', 'university', 'git jaipur', 'rtu', 'kota', 'story', 'journey'], [1, 'studying', 'student', 'devansh', 'him', 'he']] },
        { id: 'overview', terms: [[3, 'overview', 'summary', 'portfolio', 'everything']] },
        { id: 'devan', terms: [[4, 'devan', 'what is this', 'are you (an )?(ai|bot|robot|real|human)', 'chat ?bot', 'ai twin', 'how does this work', 'devansh os', 'operating system'], [2, 'who am i talking to', 'are you devansh']] }
    ];

    // Compile once: each term becomes a whole-word, case-insensitive regex
    INTENTS.forEach(intent => {
        intent.matchers = [];
        intent.terms.forEach(([weight, ...words]) => {
            words.forEach(w => intent.matchers.push({ weight, re: new RegExp(`(^|[^a-z0-9+])${w}(?![a-z0-9])`, 'i') }));
        });
    });

    function detectIntent(query) {
        const q = query.toLowerCase().replace(/[’']/g, '').trim();
        let best = null;
        let bestScore = 0;
        INTENTS.forEach(intent => {
            const score = intent.matchers.reduce((sum, m) => sum + (m.re.test(q) ? m.weight : 0), 0);
            if (score > bestScore) {
                best = intent.id;
                bestScore = score;
            }
        });
        if (!best && /^(hi|hii+|hello|hey|heya|namaste|yo|sup|greetings|hola)\b/.test(q)) return 'greeting';
        return best;
    }

    const PERSPECTIVE_NOTES = {
        Engineer: "> From the engineering side: semantic HTML, CSS that stays maintainable as a site grows, plain JavaScript where a framework isn't needed, and getting time and space complexity right in C++.",
        Founder: "> From the founder side: ship early, listen to users, and land real partners — Avichal Techno Labs was the first. The rest follows from that.",
        Creator: "> From the creator side: I also run Algorithm Soft, a YouTube channel where I make educational programming videos."
    };

    const CHIPS = {
        about: { label: "About me", query: "Tell me about yourself and your background." },
        orbnet: { label: "Orbnet", query: "Tell me about Orbnet." },
        palarsoft: { label: "Palarsoft internship", query: "What did you do at Palarsoft?" },
        library: { label: "Vidhyasthali Library", query: "Show me the Vidhyasthali Library project." },
        freelance: { label: "Freelance work", query: "What freelance projects have you done?" },
        creative: { label: "Algorithm Soft (YouTube)", query: "Tell me about your YouTube channel, Algorithm Soft." },
        skills: { label: "Skills", query: "What are your core technical skills?" },
        projects: { label: "All projects", query: "Show me all your projects." },
        contact: { label: "Contact", query: "How can I contact you?" },
        hackathon: { label: "Hackathon Paradise", query: "Tell me about Hackathon Paradise." },
        projectsApp: { label: "Open Projects", action: () => openApp('projects') },
        orbnetApp: { label: "Open in Projects", action: () => openProject('orbnet') },
        avichalApp: { label: "Open in Projects", action: () => openProject('avichal') },
        libraryApp: { label: "Open in Projects", action: () => openProject('library') },
        certificateApp: { label: "Open certificate", action: () => openApp('certificate') },
        certificateFull: { label: "View full size", action: () => openLightbox('palarsoft-certificate.jpg', 'Palarsoft internship certificate') },
        viewPoster: { label: "View poster", action: () => openLightbox('hackathon-paradise.jpg', 'Hackathon Paradise poster') },
        hackathonApp: { label: "Event details", action: () => openApp('hackathon') },
        skillsApp: { label: "Open Skills", action: () => openApp('skills') },
        youtubeApp: { label: "Watch videos", action: () => openApp('youtube') },
        contactApp: { label: "Open Contact", action: () => openApp('contact') },
        visitOrbnet: { label: "Visit orbnet.in", url: "https://orbnet.in" },
        visitAvichal: { label: "Visit avichaltechnolabs.com", url: "https://avichaltechnolabs.com/" },
        visitLibrary: { label: "Visit the library site", url: "https://www.vidhyasthalilibrary.online/" },
        visitYoutube: { label: "Visit the channel", url: "https://www.youtube.com/@algorithmsoft" },
        email: { label: "Send an email", url: "mailto:devanshbhardwaj375@gmail.com" },
        linkedin: { label: "LinkedIn", url: "https://www.linkedin.com/in/devansh-bhardwaj-b82632324/" },
        github: { label: "GitHub", url: "https://github.com/I-am-devansh-bhardwaj" }
    };

    const RESPONSES = {
        greeting: ['about', 'orbnet', 'freelance', 'projects'],
        devan: ['about', 'projects', 'contact'],
        orbnet: ['visitOrbnet', 'orbnetApp', 'hackathon'],
        avichal: ['visitAvichal', 'avichalApp', 'freelance'],
        palarsoft: ['certificateApp', 'orbnet', 'skills'],
        certificate: ['certificateFull', 'palarsoft'],
        library: ['visitLibrary', 'libraryApp', 'freelance'],
        freelance: ['visitAvichal', 'visitLibrary', 'email'],
        projects: ['projectsApp', 'freelance', 'creative'],
        skills: ['skillsApp', 'projects', 'palarsoft'],
        creative: ['youtubeApp', 'visitYoutube', 'about'],
        hackathon: ['viewPoster', 'hackathonApp', 'orbnet'],
        about: ['orbnet', 'palarsoft', 'freelance'],
        contact: ['email', 'linkedin', 'github'],
        resume: ['certificateApp', 'email'],
        overview: ['about', 'projects', 'certificateApp', 'contact']
    };

    let currentAudience = 'Recruiter';

    function buildReply(query) {
        const intent = detectIntent(query);
        const key = intent && KNOWLEDGE_BASE[intent] ? intent : 'overview';

        let text = KNOWLEDGE_BASE[key];
        if (!intent) {
            text = "I haven't written an answer for that one yet, so here's the short version.\n\n" + text;
        }
        const note = PERSPECTIVE_NOTES[currentAudience];
        if (note && !['contact', 'greeting', 'devan'].includes(key)) text += '\n\n' + note;

        return { text, chips: RESPONSES[key].map(id => CHIPS[id]) };
    }

    // ===================================================================
    // DEVAN: conversation
    // ===================================================================
    const chatViewport = $('#chatViewport');
    const chatStream = $('#chatMessagesStream');
    const welcome = $('#welcomeHero');
    const promptInput = $('#promptInput');
    const sendBtn = $('#sendBtn');
    let isStreaming = false;
    let streamTimer = null;
    let speakingBtn = null;

    function askDevan(question) {
        openApp('devan', { quiet: true });
        setTimeout(() => handleUserSubmit(question), 80);
    }

    function stopStreaming() {
        if (streamTimer) clearTimeout(streamTimer);
        streamTimer = null;
        isStreaming = false;
        sendBtn.disabled = false;
        if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    }

    function resetConversation() {
        stopStreaming();
        chatStream.innerHTML = '';
        welcome.classList.remove('hidden');
        chatViewport.scrollTop = 0;
        promptInput.value = '';
        promptInput.style.height = 'auto';
    }

    $('#newChatBtn').addEventListener('click', () => {
        resetConversation();
        playChime('click');
    });

    $$('.starter').forEach(btn => btn.addEventListener('click', () => handleUserSubmit(btn.dataset.prompt)));

    function handleUserSubmit(text) {
        if (!text || !text.trim()) return;
        if (isStreaming) {
            notify({ title: 'One moment', body: 'Devan is still answering.', timeout: 2000 });
            return;
        }
        const cleanText = text.trim();
        welcome.classList.add('hidden');
        setAudienceMenu(false);
        playChime('send');
        appendUserMessage(cleanText);
        scrollToBottom(true);
        promptInput.value = '';
        promptInput.style.height = 'auto';

        const reply = buildReply(cleanText);
        isStreaming = true;
        sendBtn.disabled = true;
        streamTimer = setTimeout(() => streamReply(reply), 250);
    }

    function appendUserMessage(text) {
        const msg = document.createElement('div');
        msg.className = 'chat-message user-message';
        msg.innerHTML = `<div class="user-bubble">${escapeHtml(text)}</div>`;
        chatStream.appendChild(msg);
    }

    function streamReply(data) {
        playChime('receive');
        const msg = document.createElement('div');
        msg.className = 'chat-message reply-message';
        msg.innerHTML = `
            <div class="reply-avatar"><img src="${currentAvatarSrc()}" alt="" onerror="this.remove();this.parentElement && (this.parentElement.textContent='D');"></div>
            <div class="reply-content">
                <p class="reply-name">Devan</p>
                <div class="reply-body"><span class="stream-text"></span><span class="typing-cursor"></span></div>
                <div class="reply-actions" hidden>
                    <button class="reply-action copy-btn" type="button">Copy</button>
                    <button class="reply-action speak-btn" type="button">Speak</button>
                </div>
            </div>`;
        chatStream.appendChild(msg);
        scrollToBottom(true);

        const textEl = msg.querySelector('.stream-text');
        const cursor = msg.querySelector('.typing-cursor');
        const actions = msg.querySelector('.reply-actions');
        const raw = data.text;
        const step = raw.length > 900 ? 5 : 3;
        let index = 0;

        function finish() {
            streamTimer = null;
            cursor.remove();
            textEl.innerHTML = formatMarkdown(raw);
            isStreaming = false;
            sendBtn.disabled = false;
            actions.hidden = false;

            if (data.chips.length) {
                const chips = document.createElement('div');
                chips.className = 'reply-chips';
                data.chips.forEach(chip => {
                    const b = document.createElement('button');
                    b.type = 'button';
                    b.className = 'reply-chip';
                    b.textContent = chip.label;
                    b.addEventListener('click', () => {
                        if (chip.url) openLink(chip.url);
                        else if (chip.action) chip.action();
                        else if (chip.query) handleUserSubmit(chip.query);
                    });
                    chips.appendChild(b);
                });
                msg.querySelector('.reply-content').appendChild(chips);
            }
            scrollToBottom();

            const copyBtn = msg.querySelector('.copy-btn');
            copyBtn.addEventListener('click', () => {
                copyText(raw).then(() => {
                    copyBtn.textContent = 'Copied';
                    setTimeout(() => { copyBtn.textContent = 'Copy'; }, 1800);
                }).catch(() => notify({ title: 'Copy is not available here' }));
            });

            const speakBtn = msg.querySelector('.speak-btn');
            if (!('speechSynthesis' in window)) {
                speakBtn.remove();
                return;
            }
            speakBtn.addEventListener('click', () => {
                const wasThis = speakingBtn === speakBtn;
                window.speechSynthesis.cancel();
                if (speakingBtn) speakingBtn.textContent = 'Speak';
                speakingBtn = null;
                if (wasThis) return;
                const utterance = new SpeechSynthesisUtterance(raw.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[*_#`>]/g, ''));
                utterance.rate = 1.05;
                utterance.onend = utterance.onerror = () => {
                    if (speakingBtn === speakBtn) {
                        speakBtn.textContent = 'Speak';
                        speakingBtn = null;
                    }
                };
                speakingBtn = speakBtn;
                speakBtn.textContent = 'Stop';
                window.speechSynthesis.speak(utterance);
            });
        }

        function typeNext() {
            if (index >= raw.length || reduceMotion) {
                finish();
                return;
            }
            index = Math.min(raw.length, index + step);
            textEl.innerHTML = formatMarkdown(raw.substring(0, index));
            scrollToBottom();
            streamTimer = setTimeout(typeNext, 12);
        }
        typeNext();
    }

    // Follow new content only while the reader is already near the bottom
    function scrollToBottom(force) {
        const distance = chatViewport.scrollHeight - chatViewport.scrollTop - chatViewport.clientHeight;
        if (force || distance < 160) chatViewport.scrollTop = chatViewport.scrollHeight;
    }

    // Small block-level Markdown renderer: paragraphs, lists, blockquotes + inline styles
    function formatInline(str) {
        return escapeHtml(str)
            .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
            .replace(/(^|[^*])\*([^*\s][^*]*?)\*(?!\*)/g, '$1<em>$2</em>')
            .replace(/`([^`]+)`/g, '<code>$1</code>')
            .replace(/\[([^\]]+)\]\(((?:https?:|mailto:)[^)\s]+)\)/g, (m, label, url) => {
                const external = url.startsWith('http');
                return `<a href="${url}"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}>${label}</a>`;
            });
    }

    function formatMarkdown(str) {
        if (!str) return '';
        const out = [];
        let listType = null;
        let para = [];
        const flushPara = () => {
            if (para.length) out.push(`<p>${para.join('<br>')}</p>`);
            para = [];
        };
        const closeList = () => {
            if (listType) out.push(`</${listType}>`);
            listType = null;
        };

        str.split('\n').forEach(line => {
            const bullet = line.match(/^\s*[-*]\s+(.*)$/);
            const numbered = line.match(/^\s*\d+\.\s+(.*)$/);
            const quote = line.match(/^>\s?(.*)$/);
            if (bullet || numbered) {
                flushPara();
                const type = bullet ? 'ul' : 'ol';
                if (listType !== type) {
                    closeList();
                    out.push(`<${type}>`);
                    listType = type;
                }
                out.push(`<li>${formatInline((bullet || numbered)[1])}</li>`);
            } else if (quote) {
                flushPara();
                closeList();
                out.push(`<blockquote>${formatInline(quote[1])}</blockquote>`);
            } else if (!line.trim()) {
                flushPara();
                closeList();
            } else {
                closeList();
                para.push(formatInline(line));
            }
        });
        flushPara();
        closeList();
        return out.join('');
    }

    promptInput.addEventListener('input', () => {
        promptInput.style.height = 'auto';
        promptInput.style.height = Math.min(promptInput.scrollHeight, 120) + 'px';
    });
    promptInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
            e.preventDefault();
            handleUserSubmit(promptInput.value);
        }
    });
    sendBtn.addEventListener('click', () => handleUserSubmit(promptInput.value));

    // Audience selector: tailors each answer to who is reading
    const audienceSelector = $('#audienceSelector');
    const audienceBtn = $('#audienceBtn');

    function setAudienceMenu(open) {
        audienceSelector.classList.toggle('open', open);
        audienceBtn.setAttribute('aria-expanded', String(open));
    }

    audienceBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        setAudienceMenu(!audienceSelector.classList.contains('open'));
    });

    $$('.audience-item').forEach(item => {
        item.setAttribute('aria-selected', String(item.classList.contains('active')));
        item.addEventListener('click', () => {
            $$('.audience-item').forEach(i => {
                i.classList.toggle('active', i === item);
                i.setAttribute('aria-selected', String(i === item));
            });
            currentAudience = item.dataset.audience;
            $('#currentAudienceName').textContent = currentAudience;
            setAudienceMenu(false);
            playChime('click');
            notify({ title: `Answers now written for a ${currentAudience.toLowerCase()}`, timeout: 2200 });
        });
    });

    // Voice input via the Web Speech API where the browser supports it
    const voiceBtn = $('#voiceBtn');
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    let recognition = null;

    voiceBtn.addEventListener('click', () => {
        if (!SpeechRecognition) {
            notify({ title: 'Voice input isn’t supported here', body: 'Try Chrome or Edge.' });
            return;
        }
        if (recognition) {
            recognition.stop();
            return;
        }
        recognition = new SpeechRecognition();
        recognition.lang = 'en-US';
        recognition.interimResults = false;
        voiceBtn.classList.add('listening');
        recognition.onresult = (event) => {
            const speech = event.results[0][0].transcript;
            promptInput.value = speech;
            handleUserSubmit(speech);
        };
        recognition.onerror = (event) => {
            notify({ title: event.error === 'not-allowed' ? 'Microphone permission was denied' : 'Voice input cancelled' });
        };
        recognition.onend = () => {
            voiceBtn.classList.remove('listening');
            recognition = null;
        };
        try {
            recognition.start();
        } catch (err) {
            voiceBtn.classList.remove('listening');
            recognition = null;
        }
    });

    // ===================================================================
    // TERMINAL
    // ===================================================================
    const termOut = $('#termOut');
    const termInput = $('#termInput');
    const termPrompt = $('#termPrompt');
    const termHistory = [];
    const bootedAt = Date.now();
    let termIndex = -1;
    let cwd = '~';

    const mdToText = (md) => md
        .replace(/\*\*(.+?)\*\*/g, '$1')
        .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (m, label, url) => (url.replace(/^mailto:/, '') === label ? label : `${label} (${url.replace(/^mailto:/, '')})`))
        .replace(/^>\s?/gm, '')
        .replace(/^- /gm, '  • ');

    function scrollTerm() {
        const body = termOut.closest('.win-body');
        if (body) body.scrollTop = body.scrollHeight;
    }

    function tprint(text, cls) {
        const line = document.createElement('div');
        if (cls) line.className = cls;
        line.innerHTML = escapeHtml(text).replace(/(https?:\/\/[^\s)]+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>');
        termOut.appendChild(line);
        scrollTerm();
    }

    // Only for output assembled here from fixed strings (the neofetch colours), never from what the user typed
    function tprintHTML(html) {
        const line = document.createElement('div');
        line.innerHTML = html;
        termOut.appendChild(line);
        scrollTerm();
    }

    const promptText = () => `devansh@os ${cwd} %`;
    function setCwd(dir) {
        cwd = dir;
        termPrompt.textContent = promptText();
    }

    const uptimeMinutes = () => Math.max(1, Math.round((Date.now() - bootedAt) / 60000));

    const VIDEOS = {
        'the-truth-of-ai.mp4': 'https://www.youtube.com/watch?v=8cXKNMIJSi8',
        'ai-will-not-replace-programmers.mp4': 'https://www.youtube.com/watch?v=yzb_Qfwg02w',
        'earn-money-from-coding.mp4': 'https://www.youtube.com/watch?v=HskskuRby7s',
        'faang-food-with-dsa.mp4': 'https://www.youtube.com/watch?v=iPamLrQiiwY'
    };

    const DIRS = {
        '~': ['About.txt', 'Projects/', 'Experience/', 'Algorithm-Soft/', 'Skills.txt', 'Contact.vcf', 'Certificate.jpg', 'Hackathon-Paradise.jpg'],
        '~/Projects': ['orbnet/', 'avichal/', 'library/', 'blog/', 'hackathon/', 'youtube/'],
        '~/Experience': ['orbnet.md', 'hackathon-paradise.md', 'palarsoft.md', 'freelance.md', 'education.md'],
        '~/Algorithm-Soft': Object.keys(VIDEOS)
    };
    const DIR_ALIASES = { projects: '~/Projects', experience: '~/Experience', 'algorithm-soft': '~/Algorithm-Soft', youtube: '~/Algorithm-Soft' };

    const OPENABLE = {
        about: 'about', projects: 'projects', experience: 'experience', youtube: 'youtube', 'algorithm-soft': 'youtube',
        hackathon: 'hackathon', certificate: 'certificate', skills: 'skills', contact: 'contact', mail: 'contact',
        devan: 'devan', settings: 'settings', terminal: 'terminal',
        orbnet: ['project', 'orbnet'], avichal: ['project', 'avichal'], library: ['project', 'library'], blog: ['project', 'blog']
    };

    const FILES = {
        'about.txt': () => tprint(mdToText(KNOWLEDGE_BASE.about)),
        'skills.txt': () => tprint(mdToText(KNOWLEDGE_BASE.skills)),
        'contact.vcf': () => tprint(mdToText(KNOWLEDGE_BASE.contact)),
        'certificate.jpg': () => { tprint('Opening Certificate.jpg…', 't-dim'); openApp('certificate'); },
        'hackathon-paradise.jpg': () => { tprint('Opening Hackathon Paradise.jpg…', 't-dim'); openLightbox('hackathon-paradise.jpg', 'Hackathon Paradise poster'); },
        'orbnet.md': () => tprint(mdToText(KNOWLEDGE_BASE.orbnet)),
        'hackathon-paradise.md': () => tprint(mdToText(KNOWLEDGE_BASE.hackathon)),
        'palarsoft.md': () => tprint(mdToText(KNOWLEDGE_BASE.palarsoft)),
        'freelance.md': () => tprint(mdToText(KNOWLEDGE_BASE.freelance)),
        'education.md': () => tprint('B.Tech CSE, second year — Global Institute of Technology (GIT), Jaipur, affiliated to Rajasthan Technical University (RTU), Kota. 2025 — 2029.')
    };

    const MAN_PAGE = [
        'DEVANSH(1)                 Devansh OS Manual                 DEVANSH(1)',
        '',
        'NAME',
        '       devansh — builds products that lift off',
        '',
        'SYNOPSIS',
        '       devansh [--founder orbnet] [--frontend] [--freelance] [--youtube]',
        '',
        'DESCRIPTION',
        '       Second-year B.Tech CSE student at GIT Jaipur (affiliated to RTU',
        '       Kota). Founded Orbnet, interned at Palarsoft as a frontend',
        '       developer, and builds websites as a freelancer.',
        '',
        'SEE ALSO',
        '       projects, experience, contact, ask'
    ].join('\n');

    // neofetch: the logo ring in colour, next to the system info
    function neofetch() {
        const c = (color, text) => `<span style="color:${color}">${escapeHtml(text)}</span>`;
        const art = [
            '        ' + c('#4285f4', '|') + '        ',
            '   ' + c('#a35fd0', '\\') + '         ' + c('#9461f7', '/') + '   ',
            ' ' + c('#e8503f', '--') + '    ' + c('#e9e6df', '.-.') + '    ' + c('#ed4a6e', '--') + ' ',
            '       ' + c('#e9e6df', "'-'") + '       ',
            '   ' + c('#f56a2e', '/') + '         ' + c('#f38a3d', '\\') + '   ',
            '        ' + c('#fabd14', '|') + '        '
        ];
        const row = (label, value) => c('#ff7a52', label.padEnd(10)) + escapeHtml(value);
        const info = [
            c('#7ee2b8', 'devansh') + '@' + c('#7ee2b8', 'devansh-os'),
            '------------------',
            row('OS', 'Devansh OS 1.0'),
            row('Host', 'Jaipur, Rajasthan'),
            row('Kernel', 'JavaScript + WebGL'),
            row('Shell', 'devsh'),
            row('Display', `${window.innerWidth} × ${window.innerHeight}`),
            row('Theme', document.documentElement.dataset.theme === 'dark' ? 'Dark' : 'Light'),
            row('Apps', String(Object.keys(APPS).length)),
            row('Uptime', `${uptimeMinutes()} min`),
            row('Status', 'Open to roles'),
            '',
            ['#4285f4', '#9461f7', '#ed4a6e', '#f38a3d', '#fabd14', '#14a37f', '#0ea5c6'].map(col => c(col, '███')).join('')
        ];
        const lines = [];
        for (let i = 0; i < Math.max(art.length, info.length); i++) {
            lines.push((art[i] || ' '.repeat(17)) + '   ' + (info[i] || ''));
        }
        tprintHTML(lines.join('\n'));
    }

    const COMMANDS = {
        help() {
            tprint([
                'Commands',
                '  whoami             who is Devansh',
                '  neofetch           system info',
                '  about              short bio',
                '  projects           things I\'ve shipped',
                '  experience         roles and education',
                '  skills             what I work with',
                '  freelance          freelance websites',
                '  youtube            Algorithm Soft videos',
                '  hackathon          Hackathon Paradise',
                '  contact            how to reach me',
                '  ask <question>     ask Devan anything',
                '  open <app|file>    open an app: projects, youtube, contact, orbnet…',
                '  ls, cd, pwd, cat   look around the files',
                '  man devansh        the manual',
                '  theme light|dark   change the appearance',
                '  history, clear     Ctrl+L clears, Ctrl+C cancels a line',
                '  exit               close the terminal'
            ].join('\n'));
        },
        whoami() {
            tprint('Devansh Bhardwaj — B.Tech CSE student at GIT Jaipur (RTU Kota), founder of Orbnet, frontend developer.', 't-ok');
        },
        neofetch,
        about: () => tprint(mdToText(KNOWLEDGE_BASE.about)),
        projects: () => tprint(mdToText(KNOWLEDGE_BASE.projects)),
        experience: () => tprint(mdToText(KNOWLEDGE_BASE.resume)),
        resume: () => tprint(mdToText(KNOWLEDGE_BASE.resume)),
        skills: () => tprint(mdToText(KNOWLEDGE_BASE.skills)),
        freelance: () => tprint(mdToText(KNOWLEDGE_BASE.freelance)),
        youtube: () => tprint(mdToText(KNOWLEDGE_BASE.creative)),
        hackathon: () => tprint(mdToText(KNOWLEDGE_BASE.hackathon)),
        contact: () => tprint(mdToText(KNOWLEDGE_BASE.contact)),
        ask(args) {
            if (!args) return tprint('usage: ask <question>   e.g. ask what is orbnet', 't-dim');
            tprint(mdToText(buildReply(args).text));
        },
        open(args) {
            const name = (args || '').toLowerCase().replace(/\/$/, '');
            if (VIDEOS[name]) {
                tprint(`Opening ${name} on YouTube…`, 't-dim');
                return openLink(VIDEOS[name]);
            }
            const target = OPENABLE[name];
            if (!target) return tprint(`open: no app called "${args || ''}". Try: open projects`, 't-dim');
            if (Array.isArray(target)) openProject(target[1]);
            else openApp(target);
            tprint(`Opening ${name}…`, 't-dim');
        },
        ls() {
            tprint((DIRS[cwd] || []).join('   '));
        },
        cd(args) {
            const raw = (args || '~').trim().replace(/^["']|["']$/g, '').replace(/\/$/, '');
            const name = raw.toLowerCase();
            if (!name || name === '~' || name === '..' || name === '/home/devansh') return setCwd('~');
            if (DIR_ALIASES[name]) return setCwd(DIR_ALIASES[name]);
            if (cwd === '~/Projects' && OPENABLE[name]) {
                tprint(`${raw} is a project, opening it…`, 't-dim');
                return COMMANDS.open(name);
            }
            tprint(`cd: no such directory: ${raw}`, 't-dim');
        },
        pwd: () => tprint('/home/devansh' + (cwd === '~' ? '' : cwd.slice(1))),
        cat(args) {
            const name = (args || '').toLowerCase();
            if (VIDEOS[name]) return tprint(`cat: ${args}: binary file. Try: open ${name}`, 't-dim');
            const file = FILES[name];
            if (file) file();
            else tprint(`cat: ${args || ''}: No such file. Try: ls`, 't-dim');
        },
        uname: (args) => tprint(args && args.includes('-a') ? 'DevanshOS devansh-os 1.0 JavaScript WebGL Jaipur' : 'DevanshOS'),
        uptime: () => tprint(`up ${uptimeMinutes()} min, 1 user, ${visibleWins().length} windows open`),
        history: () => tprint(termHistory.slice().reverse().map((h, i) => `${String(i + 1).padStart(4)}  ${h}`).join('\n') || '(empty)'),
        man(args) {
            if ((args || '').toLowerCase() !== 'devansh') return tprint(`No manual entry for ${args || 'that'}. Try: man devansh`, 't-dim');
            tprint(MAN_PAGE);
        },
        brew(args) {
            if (!/^install\s+devansh$/i.test(args || '')) return tprint('usage: brew install devansh', 't-dim');
            tprint('==> Downloading devansh 1.0\n==> Pouring devansh (B.Tech CSE · founder of Orbnet · frontend developer)\n==> devansh is installed. Next step: contact', 't-ok');
        },
        apt(args) {
            if (!/^install\s+devansh$/i.test(args || '')) return tprint('usage: sudo apt install devansh', 't-dim');
            tprint('Reading package lists... Done\nSetting up devansh (1.0) ...\ndevansh is ready. Next step: contact', 't-ok');
        },
        github() { tprint('Opening github.com/I-am-devansh-bhardwaj…', 't-dim'); openLink('https://github.com/I-am-devansh-bhardwaj'); },
        linkedin() { tprint('Opening LinkedIn…', 't-dim'); openLink('https://www.linkedin.com/in/devansh-bhardwaj-b82632324/'); },
        date: () => tprint(new Date().toString()),
        echo: (args) => tprint(args || ''),
        theme(args) {
            const choice = (args || '').toLowerCase();
            if (choice !== 'light' && choice !== 'dark') return tprint('usage: theme light | theme dark', 't-dim');
            setTheme(choice, true);
            tprint(`Switched to ${choice} mode.`, 't-ok');
        },
        sudo(args) {
            if (/^apt\b/i.test(args || '')) return COMMANDS.apt(args.replace(/^apt\s*/i, ''));
            tprint('Permission granted. Opening Contact so you can hire Devansh…', 't-ok');
            openApp('contact');
        },
        clear() { termOut.innerHTML = ''; },
        exit() { closeApp('terminal'); }
    };

    function runCommand(input) {
        const line = input.trim();
        tprint(`${promptText()} ${line}`, 't-accent');
        if (!line) return;
        termHistory.unshift(line);
        termIndex = -1;
        const [cmd, ...rest] = line.split(/\s+/);
        const args = rest.join(' ');
        const fn = Object.prototype.hasOwnProperty.call(COMMANDS, cmd.toLowerCase()) ? COMMANDS[cmd.toLowerCase()] : null;
        if (fn) fn(args);
        else if (line.endsWith('?')) COMMANDS.ask(line);
        else tprint(`command not found: ${cmd}. Type "help" for the list.`, 't-dim');
    }

    $('#termForm').addEventListener('submit', (e) => {
        e.preventDefault();
        runCommand(termInput.value);
        termInput.value = '';
    });

    termInput.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
            e.preventDefault();
            termIndex = clamp(termIndex + (e.key === 'ArrowUp' ? 1 : -1), -1, termHistory.length - 1);
            termInput.value = termIndex >= 0 ? termHistory[termIndex] : '';
        } else if (e.key === 'Tab') {
            e.preventDefault();
            const value = termInput.value;
            const space = value.lastIndexOf(' ');
            if (space === -1) {
                const match = Object.keys(COMMANDS).filter(c => c.startsWith(value.toLowerCase()));
                if (value && match.length === 1) termInput.value = match[0] + ' ';
                else if (match.length > 1) tprint(match.join('   '), 't-dim');
            } else {
                const cmd = value.split(/\s+/)[0].toLowerCase();
                const partial = value.slice(space + 1).toLowerCase();
                const pool = cmd === 'cd' ? ['Projects', 'Experience', 'Algorithm-Soft', '..']
                    : cmd === 'cat' ? (DIRS[cwd] || []).filter(n => !n.endsWith('/'))
                        : cmd === 'open' ? Object.keys(OPENABLE).concat(cwd === '~/Algorithm-Soft' ? Object.keys(VIDEOS) : [])
                            : [];
                const match = pool.filter(n => n.toLowerCase().startsWith(partial));
                if (match.length === 1) termInput.value = value.slice(0, space + 1) + match[0];
                else if (match.length > 1) tprint(match.join('   '), 't-dim');
            }
        } else if (e.ctrlKey && e.key.toLowerCase() === 'l') {
            e.preventDefault();
            termOut.innerHTML = '';
        } else if (e.ctrlKey && e.key.toLowerCase() === 'c' && termInput.selectionStart === termInput.selectionEnd) {
            e.preventDefault();
            tprint(`${promptText()} ${termInput.value}^C`, 't-accent');
            termInput.value = '';
        }
    });

    $('#term').addEventListener('click', () => {
        if (!window.getSelection().toString()) termInput.focus({ preventScroll: true });
    });

    tprint('Devansh OS 1.0 — Terminal', 't-ok');
    tprint('Type "help" to see what you can do, or try "neofetch".\n', 't-dim');

    // ===================================================================
    // SPOTLIGHT
    // ===================================================================
    const spotlight = $('#spotlight');
    const spotInput = $('#spotInput');
    const spotResults = $('#spotResults');
    let spotItems = [];
    let spotIndex = 0;
    let spotReturn = null;

    const SPOT_INDEX = [
        { label: 'About me', app: 'about', kw: 'about devansh bio profile who' },
        { label: 'Projects', app: 'projects', kw: 'work portfolio finder' },
        { label: 'Experience', app: 'experience', kw: 'resume cv timeline education career' },
        { label: 'Algorithm Soft', app: 'youtube', kw: 'youtube videos channel' },
        { label: 'Hackathon Paradise', app: 'hackathon', kw: 'event poster orbnet' },
        { label: 'Certificate', app: 'certificate', kw: 'palarsoft internship mca credential' },
        { label: 'Skills', app: 'skills', kw: 'stack tech c++ dsa javascript' },
        { label: 'Contact', app: 'contact', kw: 'email mail hire linkedin github' },
        { label: 'Devan', app: 'devan', kw: 'ai twin chat ask' },
        { label: 'Terminal', app: 'terminal', kw: 'shell command line' },
        { label: 'Settings', app: 'settings', kw: 'photo sound motion preferences' },
        { label: 'Orbnet', app: 'projects', project: 'orbnet', sub: 'Project', kw: 'startup internship platform' },
        { label: 'Avichal Techno Labs', app: 'projects', project: 'avichal', sub: 'Project', kw: 'freelance website' },
        { label: 'Vidhyasthali Library', app: 'projects', project: 'library', sub: 'Project', kw: 'freelance website barmer' },
        { label: 'Client blog platform', app: 'projects', project: 'blog', sub: 'Project', kw: 'palarsoft internship' },
        { label: 'Light mode', app: 'settings', sub: 'Appearance', kw: 'theme white appearance', run: () => setTheme('light', true) },
        { label: 'Dark mode', app: 'settings', sub: 'Appearance', kw: 'theme black night appearance', run: () => setTheme('dark', true) },
        { label: 'Mission Control', app: 'settings', sub: 'Action', kw: 'windows overview expose activities', run: () => setMission(true) },
        { label: 'Copy email address', app: 'contact', sub: 'Action', kw: 'email mail copy', run: () => $('#copyEmailBtn').click() },
        { label: 'GitHub', app: 'contact', sub: 'Link', kw: 'code repos', url: 'https://github.com/I-am-devansh-bhardwaj' },
        { label: 'LinkedIn', app: 'contact', sub: 'Link', kw: 'profile', url: 'https://www.linkedin.com/in/devansh-bhardwaj-b82632324/' }
    ];

    function renderSpot() {
        const q = spotInput.value.trim();
        const words = q.toLowerCase().split(/\s+/).filter(Boolean);
        spotItems = (words.length
            ? SPOT_INDEX.filter(item => words.every(w => `${item.label} ${item.kw}`.toLowerCase().includes(w)))
            : SPOT_INDEX.filter(item => !item.sub)
        ).slice(0, 8);
        if (q) spotItems.push({ label: `Ask Devan: “${q}”`, app: 'devan', sub: 'Devan', ask: q });
        spotIndex = 0;

        spotResults.innerHTML = '';
        spotItems.forEach((item, i) => {
            const li = document.createElement('li');
            li.setAttribute('role', 'option');
            li.className = i === spotIndex ? 'active' : '';
            li.appendChild(iconFor(item.app));
            li.insertAdjacentHTML('beforeend', `<b>${escapeHtml(item.label)}</b><small>${escapeHtml(item.sub || 'App')}</small>`);
            li.addEventListener('click', (e) => {
                e.stopPropagation();
                runSpot(item);
            });
            li.addEventListener('pointermove', () => setSpotIndex(i));
            spotResults.appendChild(li);
        });
    }

    function setSpotIndex(i) {
        spotIndex = i;
        [...spotResults.children].forEach((li, j) => li.classList.toggle('active', j === i));
    }

    function runSpot(item) {
        closeSpotlight(false);
        if (item.ask) askDevan(item.ask);
        else if (item.url) openLink(item.url);
        else if (item.run) item.run();
        else if (item.project) openProject(item.project);
        else openApp(item.app);
    }

    function openSpotlight() {
        spotReturn = document.activeElement;
        spotlight.hidden = false;
        spotInput.value = '';
        renderSpot();
        spotInput.focus();
    }

    function closeSpotlight(restoreFocus = true) {
        if (spotlight.hidden) return;
        spotlight.hidden = true;
        if (restoreFocus && spotReturn && spotReturn.focus) spotReturn.focus();
    }

    $('#spotlightBtn').addEventListener('click', openSpotlight);
    spotInput.addEventListener('input', renderSpot);
    spotInput.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            if (spotItems.length) setSpotIndex((spotIndex + (e.key === 'ArrowDown' ? 1 : -1) + spotItems.length) % spotItems.length);
        } else if (e.key === 'Enter' && spotItems[spotIndex]) {
            e.preventDefault();
            runSpot(spotItems[spotIndex]);
        }
    });
    spotlight.addEventListener('click', (e) => { if (e.target === spotlight) closeSpotlight(); });

    // ===================================================================
    // MAC & LINUX TOUCHES: dock magnification, Control Center,
    // Mission Control and the right-click menu
    // ===================================================================

    // Dock: icons grow under the pointer and push their neighbours aside
    const dockEl = $('.dock');
    if (finePointer && !reduceMotion) {
        const dockItems = $$('.dock-item');
        let dockFrame = 0;
        const magnify = (x) => {
            if (isPhone()) return;
            const base = parseFloat(getComputedStyle(dockEl).getPropertyValue('--dock-icon')) || 50;
            dockItems.forEach(item => {
                if (!item.offsetParent) return;
                const r = item.getBoundingClientRect();
                const t = Math.max(0, 1 - Math.abs(x - (r.left + r.width / 2)) / (base * 2.6));
                item.style.setProperty('--s', (base * (1 + 0.6 * t * t * (3 - 2 * t))).toFixed(1) + 'px');
            });
        };
        dockEl.addEventListener('pointermove', (e) => {
            cancelAnimationFrame(dockFrame);
            dockFrame = requestAnimationFrame(() => magnify(e.clientX));
        });
        dockEl.addEventListener('pointerleave', () => {
            cancelAnimationFrame(dockFrame);
            dockItems.forEach(item => item.style.removeProperty('--s'));
        });
    }

    // Control Center
    const controlCenter = $('#controlCenter');
    const ccBtn = $('#ccBtn');

    function closeControlCenter() {
        if (controlCenter.hidden) return;
        controlCenter.hidden = true;
        ccBtn.setAttribute('aria-expanded', 'false');
    }

    function syncControlCenter() {
        const set = (key, on, label) => {
            const tile = $(`.cc-tile[data-cc="${key}"]`);
            if (!tile) return;
            tile.setAttribute('aria-pressed', String(on));
            tile.querySelector('small').textContent = label;
        };
        const dark = document.documentElement.dataset.theme === 'dark';
        const moving = !document.body.classList.contains('field-paused');
        set('theme', dark, dark ? 'On' : 'Off');
        set('sound', !audioMuted, audioMuted ? 'Off' : 'On');
        set('motion', moving, moving ? 'Moving' : 'Paused');
    }

    ccBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const open = controlCenter.hidden;
        closeOsMenu();
        controlCenter.hidden = !open;
        ccBtn.setAttribute('aria-expanded', String(open));
        if (open) controlCenter.querySelector('.cc-tile').focus({ preventScroll: true });
    });

    $$('.cc-tile[data-cc]').forEach(tile => {
        tile.addEventListener('click', () => {
            const key = tile.dataset.cc;
            if (key === 'theme') setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
            else if (key === 'sound') setSound(audioMuted);
            else if (key === 'motion') setMotion(document.body.classList.contains('field-paused'));
            else if (key === 'mission') {
                closeControlCenter();
                setMission(true);
            }
            playChime('click');
        });
    });

    // Mission Control: every open window, side by side
    let missionTimer = null;

    function setMission(on) {
        clearTimeout(missionTimer);
        const body = document.body;
        if (!on) {
            if (!body.classList.contains('mission')) return;
            body.classList.remove('mission');
            body.classList.add('mission-leaving');
            Object.values(wins).forEach(w => { w.style.transform = ''; });
            missionTimer = setTimeout(() => body.classList.remove('mission-leaving'), 420);
            return;
        }
        if (isPhone()) return;
        const list = visibleWins();
        if (!list.length) {
            notify({ app: 'about', title: 'No windows open', body: 'Open an app from the dock first.', timeout: 2200 });
            return;
        }
        closeOsMenu();
        closeControlCenter();
        closeContextMenu();
        // Switch on after the current click is done, so that same click doesn't close it again
        missionTimer = setTimeout(() => {
            body.classList.remove('mission-leaving');
            body.classList.add('mission');
            const top = menubarHeight() + 44;
            const bottom = window.innerHeight - DOCK_SPACE - 8;
            const left = 40;
            const right = window.innerWidth - 40;
            const n = list.length;
            const cols = Math.min(n, Math.ceil(Math.sqrt(n * 1.5)));
            const rows = Math.ceil(n / cols);
            const cellW = (right - left) / cols;
            const cellH = (bottom - top) / rows;
            list.sort((a, b) => a.offsetLeft - b.offsetLeft).forEach((win, i) => {
                const r = win.getBoundingClientRect();
                const row = Math.floor(i / cols);
                const inRow = row === rows - 1 ? n - row * cols : cols;
                const col = (i % cols) + (cols - inRow) / 2;
                const scale = Math.min((cellW - 32) / r.width, (cellH - 32) / r.height, 0.9);
                const dx = left + cellW * (col + 0.5) - (r.left + r.width / 2);
                const dy = top + cellH * (row + 0.5) - (r.top + r.height / 2);
                win.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) scale(${scale.toFixed(3)})`;
            });
        }, 0);
    }

    // Right-click on the desktop
    const ctxMenu = $('#ctxMenu');

    function closeContextMenu() {
        ctxMenu.hidden = true;
    }

    function openContextMenu(x, y, items) {
        ctxMenu.innerHTML = '';
        items.forEach(item => {
            if (item === '-') {
                ctxMenu.appendChild(document.createElement('hr'));
                return;
            }
            const b = document.createElement('button');
            b.type = 'button';
            b.setAttribute('role', 'menuitem');
            b.innerHTML = `<span>${escapeHtml(item.label)}</span>${item.kbd ? `<kbd>${escapeHtml(item.kbd)}</kbd>` : ''}`;
            b.addEventListener('click', () => {
                closeContextMenu();
                item.run();
            });
            ctxMenu.appendChild(b);
        });
        ctxMenu.hidden = false;
        ctxMenu.style.left = clamp(x, 4, window.innerWidth - ctxMenu.offsetWidth - 4) + 'px';
        ctxMenu.style.top = clamp(y, 4, window.innerHeight - ctxMenu.offsetHeight - 4) + 'px';
        ctxMenu.querySelector('button').focus({ preventScroll: true });
    }

    $('#desktop').addEventListener('contextmenu', (e) => {
        if (isPhone() || e.target.closest('.win')) return;
        e.preventDefault();
        setMission(false);
        const icon = e.target.closest('.desk-icon');
        const dark = document.documentElement.dataset.theme === 'dark';
        const moving = !document.body.classList.contains('field-paused');
        const items = [];
        if (icon) items.push({ label: `Open ${icon.querySelector('.desk-label').textContent}`, run: () => openApp(icon.dataset.open, { from: icon }) }, '-');
        items.push(
            { label: 'Ask Devan…', run: () => openApp('devan') },
            { label: 'Open Terminal', run: () => openApp('terminal') },
            { label: 'Search', kbd: '⌘K', run: openSpotlight },
            '-',
            { label: dark ? 'Use light appearance' : 'Use dark appearance', run: () => setTheme(dark ? 'light' : 'dark', true) },
            { label: moving ? 'Pause wallpaper motion' : 'Resume wallpaper motion', run: () => setMotion(!moving) },
            '-',
            { label: 'Mission Control', kbd: 'F3', run: () => setMission(true) },
            { label: 'Show desktop', run: ACTIONS['show-desktop'] },
            { label: 'About Devansh OS', run: () => openApp('settings') }
        );
        openContextMenu(e.clientX, e.clientY, items);
    });

    window.addEventListener('blur', closeContextMenu);

    // ===================================================================
    // KEYBOARD
    // ===================================================================
    document.addEventListener('keydown', (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            if (spotlight.hidden) openSpotlight();
            else closeSpotlight();
            return;
        }
        if (e.key === 'F3' || (e.ctrlKey && e.key === 'ArrowUp' && !e.target.closest('input, textarea'))) {
            e.preventDefault();
            setMission(!document.body.classList.contains('mission'));
            return;
        }
        if (e.key !== 'Escape') return;
        if (!ctxMenu.hidden) closeContextMenu();
        else if (!controlCenter.hidden) { closeControlCenter(); $('#ccBtn').focus(); }
        else if (document.body.classList.contains('mission')) setMission(false);
        else if (!lightbox.hidden) closeLightbox();
        else if (!spotlight.hidden) closeSpotlight();
        else if (!osMenu.hidden) { closeOsMenu(); osMenuBtn.focus(); }
        else if (audienceSelector.classList.contains('open')) { setAudienceMenu(false); audienceBtn.focus(); }
        else if (isPhone()) {
            const top = visibleWins().sort((a, b) => (+b.style.zIndex || 0) - (+a.style.zIndex || 0))[0];
            if (top) closeApp(top.dataset.app);
        }
    });

    // ===================================================================
    // BOOT & STARTUP
    // ===================================================================
    function boot(done) {
        const el = $('#boot');
        let finished = false;
        const finish = () => {
            if (finished) return;
            finished = true;
            el.classList.add('done');
            setTimeout(() => el.remove(), 450);
            done();
        };
        if (reduceMotion || session.get('devansh_booted')) {
            el.remove();
            finished = true;
            done();
            return;
        }
        session.set('devansh_booted', '1');
        const bar = $('#bootProgress');
        const start = performance.now();
        const step = (now) => {
            const p = Math.min(1, (now - start) / 1100);
            bar.style.width = (p * 100) + '%';
            if (p < 1) requestAnimationFrame(step);
            else finish();
        };
        requestAnimationFrame(step);
        setTimeout(finish, 2600); // in case animation frames are throttled
    }

    function startup() {
        if (!isPhone()) {
            // Side by side only when both fit beside the desktop icons
            const wide = window.innerWidth >= 140 + APPS.about.w + 24 + APPS.devan.w && window.innerHeight >= 700;
            openApp('about', { place: wide ? 'left' : undefined, quiet: true });
            if (wide) openApp('devan', { place: 'right', quiet: true });
            focusWin(wins.about);
        }
        if (!store.get('devansh_seen_hint')) {
            store.set('devansh_seen_hint', '1');
            setTimeout(() => notify({
                app: 'devan',
                title: 'Devan · Devansh’s AI twin',
                body: 'Ask me anything about Devansh: his projects, internship or YouTube.',
                actionLabel: 'Ask',
                action: () => openApp('devan'),
                timeout: 9000
            }), 1200);
        }
    }

    // ===================================================================
    // INIT
    // ===================================================================
    $$('section.win').forEach(buildWindow);
    setTheme(store.get('devansh_theme') === 'dark' ? 'dark' : 'light');
    setSound(!audioMuted);
    setMotion(store.get('devansh_motion') !== '0');
    applyAvatar(activeAvatar, false);
    tickClock();
    setInterval(tickClock, 15000);

    window.addEventListener('resize', () => {
        setMission(false);
        closeContextMenu();
        keepWindowsOnScreen();
        tickClock();
        syncState();
    });

    boot(startup);
})();
