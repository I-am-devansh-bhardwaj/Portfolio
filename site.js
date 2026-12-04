/**
 * DEVANSH BHARDWAJ — portfolio page
 * Live Jaipur clock, scroll reveals, the floating hero tiles and shapes,
 * work filters, the image viewer and "Ask Devan" (answers come from
 * devan.js).
 */

(function () {
    'use strict';

    const $ = (sel, root = document) => root.querySelector(sel);
    const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const brain = window.DevanBrain;
    let sheetEl = null;

    // ===================================================================
    // CLOCK: always Jaipur time, wherever the visitor is
    // ===================================================================
    function tick() {
        const time = new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata' });
        $$('#localTime, #footTime').forEach(el => { el.textContent = time; });
    }
    tick();
    setInterval(tick, 15000);

    // ===================================================================
    // SCROLL REVEALS & ACTIVE MENU ITEM
    // ===================================================================
    const reveals = $$('.reveal');
    if ('IntersectionObserver' in window && !reduceMotion) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in');
                    io.unobserve(entry.target);
                }
            });
        }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
        reveals.forEach(el => io.observe(el));
    } else {
        reveals.forEach(el => el.classList.add('in'));
    }

    const navLinks = $$('[data-nav]');
    const navNow = $('.nav-now');
    const sections = ['work', 'about', 'experience', 'youtube', 'skills', 'contact'].map(id => document.getElementById(id));
    function syncNav() {
        const y = window.scrollY + window.innerHeight * 0.35;
        let current = null;
        sections.forEach(sec => { if (sec && sec.offsetTop <= y) current = sec.id; });
        // the page ends before Contact can reach the line, so the bottom counts as Contact
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = 'contact';
        navLinks.forEach(a => a.classList.toggle('active', a.dataset.nav === current));
        const label = current && $('.sheet-links [data-nav="' + current + '"] .nm');
        if (navNow) navNow.textContent = label ? label.textContent : '';
    }
    window.addEventListener('scroll', syncNav, { passive: true });
    syncNav();

    // ===================================================================
    // HERO TILES: drift toward the pointer
    // ===================================================================
    const blobs = $$('.blob');
    const shapes = $('.hero-shapes');
    let frame = 0;
    function drift(x, y, reach) {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
            if (shapes && window.scrollY < window.innerHeight) {
                shapes.style.setProperty('--px', (x / window.innerWidth - 0.5).toFixed(3));
                shapes.style.setProperty('--py', (y / window.innerHeight - 0.5).toFixed(3));
            }
            blobs.forEach(blob => {
                const r = blob.getBoundingClientRect();
                const dx = x - (r.left + r.width / 2);
                const dy = y - (r.top + r.height / 2);
                const pull = Math.max(0, 1 - Math.hypot(dx, dy) / reach) * 0.16;
                blob.style.setProperty('--mx', (dx * pull).toFixed(1) + 'px');
                blob.style.setProperty('--my', (dy * pull).toFixed(1) + 'px');
            });
        });
    }
    function rest() {
        cancelAnimationFrame(frame);
        blobs.forEach(blob => { blob.style.setProperty('--mx', '0px'); blob.style.setProperty('--my', '0px'); });
    }
    if (!reduceMotion) {
        if (finePointer) {
            window.addEventListener('pointermove', (e) => drift(e.clientX, e.clientY, 380), { passive: true });
        }
        // a finger on the hero pulls the tiles and shapes too
        const hero = $('.hero');
        if (hero) {
            const onTouch = (e) => { const t = e.touches[0]; if (t) drift(t.clientX, t.clientY, 260); };
            hero.addEventListener('touchstart', onTouch, { passive: true });
            hero.addEventListener('touchmove', onTouch, { passive: true });
            hero.addEventListener('touchend', rest, { passive: true });
            hero.addEventListener('touchcancel', rest, { passive: true });
        }
        // without a mouse, the hero shapes drift as the page scrolls
        if (!finePointer && shapes) {
            window.addEventListener('scroll', () => {
                const t = Math.min(1, window.scrollY / window.innerHeight);
                shapes.style.setProperty('--py', (t * 0.9).toFixed(3));
                shapes.style.setProperty('--px', (Math.sin(t * 3) * 0.25).toFixed(3));
            }, { passive: true });
        }
    }

    // ===================================================================
    // TOUCH: a tap gets the same little animation a mouse hover gets
    // ===================================================================
    const TAP = '.blob, .blob:not(.blob-photo), .btn, .btn.dark, .contact-links a, .devan-fab, .filter, .group-head, .icon-btn, .marquee, .msme, .nav-drop, .nav-drop > a, .nav-menu a, .pill-nav > a, .reply-chip, .sheet-close, .sheet-links li > a, .social-btn, .social-btn.ig, .social-btn.li, .starters button, .timeline li, .video, .work-card';
    const tapTimers = new Map();
    let tapped = [];
    const tapOff = (el, delay) => tapTimers.set(el, setTimeout(() => el.classList.remove('tap'), delay));
    document.addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'mouse') return;
        tapped.forEach(el => tapOff(el, 0));
        tapped = [];
        for (let el = e.target.closest(TAP); el; el = el.parentElement && el.parentElement.closest(TAP)) {
            clearTimeout(tapTimers.get(el));
            el.classList.add('tap');
            tapped.push(el);
        }
    }, { passive: true });
    document.addEventListener('pointerup', () => { tapped.forEach(el => tapOff(el, 450)); tapped = []; }, { passive: true });
    document.addEventListener('pointercancel', () => { tapped.forEach(el => tapOff(el, 250)); tapped = []; }, { passive: true });

    // ===================================================================
    // WORK FILTERS
    // ===================================================================
    const filters = $$('.filter');
    const groups = $$('.group');

    function setFilter(name) {
        filters.forEach(f => {
            const on = f.dataset.filter === name;
            f.classList.toggle('on', on);
            f.setAttribute('aria-pressed', String(on));
        });
        groups.forEach(g => {
            const show = name === 'all' || g.dataset.group === name;
            if (show && g.hidden) {
                g.hidden = false;
                g.classList.remove('pop');
                void g.offsetWidth;
                g.classList.add('pop');
            } else if (!show) {
                g.hidden = true;
            }
        });
    }

    filters.forEach(f => f.addEventListener('click', () => setFilter(f.dataset.filter)));

    // ===================================================================
    // DESKTOP NAV: a soft pill slides to the item under the mouse
    // ===================================================================
    const pill = $('.pill-nav');
    const glide = $('.nav-glide');
    if (pill && glide) {
        $$('.pill-nav > a, .nav-drop > a').forEach(a => {
            a.addEventListener('mouseenter', () => {
                const p = pill.getBoundingClientRect();
                const r = a.getBoundingClientRect();
                glide.style.left = (r.left - p.left) + 'px';
                glide.style.width = r.width + 'px';
                glide.classList.add('on');
            });
        });
        pill.addEventListener('mouseleave', () => glide.classList.remove('on'));
    }

    // PHONES: the Menu button steps aside while reading down, returns on scroll up
    let lastY = window.scrollY;
    window.addEventListener('scroll', () => {
        const y = window.scrollY;
        if (window.innerWidth > 860 || (sheetEl && sheetEl.classList.contains('open'))) {
            pill.classList.remove('nav-away');
            lastY = y;
            return;
        }
        if (y - lastY > 8 && y > 200) pill.classList.add('nav-away');
        else if (lastY - y > 8 || y < 200) pill.classList.remove('nav-away');
        if (Math.abs(y - lastY) > 8) lastY = y;
    }, { passive: true });

    // ===================================================================
    // OLDER VIDEOS: arrows scroll the row; swipe works on its own
    // ===================================================================
    const olderRow = $('.older-row');
    if (olderRow) {
        const btns = $$('[data-older]');
        const syncOlder = () => {
            const max = olderRow.scrollWidth - olderRow.clientWidth - 2;
            btns.forEach(b => { b.disabled = b.dataset.older === '-1' ? olderRow.scrollLeft <= 2 : olderRow.scrollLeft >= max; });
        };
        btns.forEach(b => b.addEventListener('click', () => {
            olderRow.scrollBy({ left: +b.dataset.older * olderRow.clientWidth * 0.9, behavior: reduceMotion ? 'auto' : 'smooth' });
        }));
        olderRow.addEventListener('scroll', syncOlder, { passive: true });
        window.addEventListener('resize', syncOlder);
        syncOlder();
    }

    // ===================================================================
    // MENU (tablets and phones) & WORK GROUP LINKS
    // ===================================================================
    const sheet = $('#navSheet');
    sheetEl = sheet;
    const navToggle = $('.nav-toggle');

    function openSheet() {
        sheet.inert = false;
        sheet.classList.add('open');
        navToggle.setAttribute('aria-expanded', 'true');
        document.documentElement.classList.add('sheet-open');
        setTimeout(() => $('.sheet-links a', sheet).focus({ preventScroll: true }), 60);
    }

    function closeSheet(returnFocus = true) {
        if (!sheet.classList.contains('open')) return;
        sheet.classList.remove('open');
        sheet.inert = true;
        navToggle.setAttribute('aria-expanded', 'false');
        document.documentElement.classList.remove('sheet-open');
        if (returnFocus) navToggle.focus({ preventScroll: true });
    }

    navToggle.addEventListener('click', () => (sheet.classList.contains('open') ? closeSheet() : openSheet()));
    sheet.addEventListener('click', (e) => {
        if (e.target.closest('[data-sheet-close]')) closeSheet();
        else if (e.target.closest('a[href^="#"]')) closeSheet(false);
    });
    // the menu is only for narrow screens; close it if the window grows
    window.matchMedia('(min-width: 1081px)').addEventListener('change', (e) => { if (e.matches) closeSheet(false); });

    // menu links go through scrollToEl, which shows a group hidden by a filter
    // and finishes a long scroll that stopped short
    document.addEventListener('click', (e) => {
        const link = e.target.closest('.pill-nav a[href^="#"], .nav-sheet a[href^="#"]');
        if (!link) return;
        const target = document.getElementById(link.getAttribute('href').slice(1));
        if (!target) return;
        e.preventDefault();
        link.blur();
        scrollToEl(target);
        history.replaceState(null, '', link.getAttribute('href'));
    });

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
    // COPY EMAIL
    // ===================================================================
    function copyText(text) {
        if (navigator.clipboard && window.isSecureContext) {
            return navigator.clipboard.writeText(text).catch(() => legacyCopy(text));
        }
        return legacyCopy(text);
    }

    function legacyCopy(text) {
        return new Promise((resolve, reject) => {
            const ta = document.createElement('textarea');
            ta.value = text;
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

    const copyBtn = $('#copyEmail');
    copyBtn.addEventListener('click', () => {
        copyText(brain.KNOWLEDGE_BASE.email)
            .then(() => { copyBtn.textContent = 'Copied'; })
            .catch(() => { copyBtn.textContent = 'Copy failed'; })
            .finally(() => setTimeout(() => { copyBtn.textContent = 'Copy'; }, 1800));
    });

    // ===================================================================
    // ASK DEVAN
    // ===================================================================
    const panel = $('#devanPanel');
    const fab = $('#devanFab');
    const chat = $('#devanChat');
    const stream = $('#devanStream');
    const welcome = $('#devanWelcome');
    const form = $('#devanForm');
    const input = $('#devanPrompt');
    const sendBtn = form.querySelector('.send');
    const audience = $('#audience');
    let busy = false;

    function openDevan() {
        panel.hidden = false;
        fab.setAttribute('aria-expanded', 'true');
        if (finePointer) setTimeout(() => input.focus({ preventScroll: true }), 60);
    }

    function closeDevan() {
        panel.hidden = true;
        fab.setAttribute('aria-expanded', 'false');
        fab.focus({ preventScroll: true });
    }

    $('#devanClose').addEventListener('click', closeDevan);

    // Chip actions: on this page they scroll to the matching part, or open an image
    function scrollToEl(el) {
        if (!el) return;
        if (el.closest('.group[hidden]')) setFilter('all');
        if (window.innerWidth <= 600 && !panel.hidden) closeDevan();
        el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
        // a long smooth scroll can stop short (e.g. interrupted); finish it if so
        setTimeout(() => {
            const top = el.getBoundingClientRect().top;
            if (top < -20 || top > 220) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 1300);
        if (el.classList.contains('work-card')) {
            el.classList.add('flash');
            setTimeout(() => el.classList.remove('flash'), 1600);
        }
    }

    const ACTIONS = {
        projects: () => scrollToEl($('#work')),
        'project:orbnet': () => scrollToEl($('#work-orbnet')),
        'project:finpro': () => scrollToEl($('#work-finpro')),
        'project:avichal': () => scrollToEl($('#work-avichal')),
        'project:library': () => scrollToEl($('#work-library')),
        'project:nexttool': () => scrollToEl($('#work-nexttool')),
        'project:palarsoft': () => scrollToEl($('#work-palarsoft')),
        'project:nxtsip': () => scrollToEl($('#work-nxtsip')),
        'project:clothing': () => scrollToEl($('#work-clothing')),
        progress: () => scrollToEl($('#group-progress')),
        certificate: () => openLightbox('palarsoft-certificate.jpg', 'Palarsoft internship certificate'),
        'certificate-full': () => openLightbox('palarsoft-certificate.jpg', 'Palarsoft internship certificate'),
        poster: () => openLightbox('hackathon-paradise.jpg', 'Hackathon Paradise poster'),
        hackathon: () => scrollToEl($('#work-hackathon')),
        skills: () => scrollToEl($('#skills')),
        youtube: () => scrollToEl($('#youtube')),
        contact: () => scrollToEl($('#contact'))
    };

    function scrollChat(force) {
        const distance = chat.scrollHeight - chat.scrollTop - chat.clientHeight;
        if (force || distance < 140) chat.scrollTop = chat.scrollHeight;
    }

    function ask(question) {
        const q = (question || '').trim();
        if (!q || busy) return;
        busy = true;
        sendBtn.disabled = true;
        welcome.classList.add('hidden');

        const userMsg = document.createElement('div');
        userMsg.className = 'msg-user';
        userMsg.textContent = q;
        stream.appendChild(userMsg);
        input.value = '';
        scrollChat(true);

        const result = brain.reply(q, audience.value);
        const msg = document.createElement('div');
        msg.className = 'msg-devan';
        msg.innerHTML = '<span class="text"></span><span class="typing"></span>';
        stream.appendChild(msg);
        const textEl = msg.querySelector('.text');
        const raw = result.text;
        let i = 0;

        const finish = () => {
            msg.querySelector('.typing').remove();
            textEl.innerHTML = brain.formatMarkdown(raw);
            const chips = document.createElement('div');
            chips.className = 'reply-chips';
            result.chips.forEach(id => {
                const chip = brain.CHIPS[id];
                if (!chip) return;
                const b = document.createElement('button');
                b.type = 'button';
                b.className = 'reply-chip';
                b.textContent = chip.label;
                b.addEventListener('click', () => {
                    if (chip.url) {
                        if (chip.url.startsWith('mailto:')) window.location.href = chip.url;
                        else window.open(chip.url, '_blank', 'noopener');
                    } else if (chip.action) {
                        (ACTIONS[chip.action] || ACTIONS.projects)();
                    } else if (chip.query) {
                        ask(chip.query);
                    }
                });
                chips.appendChild(b);
            });
            msg.appendChild(chips);
            busy = false;
            sendBtn.disabled = false;
            scrollChat();
        };

        const step = () => {
            if (reduceMotion || i >= raw.length) return finish();
            i = Math.min(raw.length, i + (raw.length > 900 ? 6 : 4));
            textEl.innerHTML = brain.formatMarkdown(raw.slice(0, i));
            scrollChat();
            setTimeout(step, 12);
        };
        setTimeout(step, 220);
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        ask(input.value);
    });

    $$('.starters button').forEach(b => b.addEventListener('click', () => ask(b.dataset.q)));

    // ===================================================================
    // CLICK ROUTING: [data-devan-open], [data-ask], [data-zoom]
    // ===================================================================
    document.addEventListener('click', (e) => {
        if (e.target.closest('[data-devan-open]')) {
            openDevan();
            return;
        }
        const askBtn = e.target.closest('[data-ask]');
        if (askBtn) {
            openDevan();
            ask(askBtn.dataset.ask);
            return;
        }
        const zoom = e.target.closest('[data-zoom]');
        if (zoom) openLightbox(zoom.dataset.zoom, zoom.dataset.alt || '');
    });

    document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;
        if (!lightbox.hidden) closeLightbox();
        else if (sheet.classList.contains('open')) closeSheet();
        else if (!panel.hidden) closeDevan();
        else if (document.activeElement && document.activeElement.closest('.nav-drop')) document.activeElement.blur();
    });
})();
