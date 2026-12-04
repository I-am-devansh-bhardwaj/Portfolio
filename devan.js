/**
 * DEVAN — the shared brain behind "Ask Devan"
 * Hand-written answers, a keyword scorer that picks the right one, and the
 * follow-up chips. The page (site.js) renders them, so a fact only ever
 * needs correcting here.
 *
 * Chips are data: { label, query } asks Devan again, { label, url } opens a
 * link, { label, action } names something the page does (site.js maps the
 * action names to scrolling or opening an image).
 */

(function () {
    'use strict';

    // ===================================================================
    // WRITTEN ANSWERS
    // ===================================================================
    const KNOWLEDGE_BASE = {
        email: "devanshbhardwaj375@gmail.com",

        about: `I'm Devansh, a B.Tech Computer Science and Engineering student at Global Institute of Technology (GIT), Jaipur, affiliated with RTU Kota. I'm an entrepreneur and the founder of **Orbnet** (our internship platform for students), a freelance web developer, and the creator of **NextTool**.

I also have industry experience from a paid internship at **Palarsoft Internet Pvt. Ltd.**, where I worked on full-stack development and real-world projects.

Right now most of my spare time goes into data structures and algorithms in C++.`,

        orbnet: `**Orbnet**: founder and lead developer, May 2026 to now.

- An internship discovery platform for students that also helps early-stage startups find talent.
- It tracks the career pages of 80+ companies and brings every internship, trainee and entry-level role into one list, refreshed every 6 hours.
- Orbnet is a registered MSME. Udyam number: UDYAM-RJ-17-0709210.
- I run it end to end: building the front end and back end, deploying it, onboarding users and running the Google Ads campaigns.
- Organised **Hackathon Paradise**, a 12-hour online hackathon with a ₹10K prize pool.
- Live at [orbnet.in](https://orbnet.in). Follow it on [LinkedIn](https://www.linkedin.com/company/116884240/) and [Instagram](https://www.instagram.com/orbnet.in/).

Why I started it: in first year I watched classmates who wanted real experience struggle to find internships that taught them anything. Orbnet connects them with startups that need the help.`,

        palarsoft: `**Palarsoft Internet Pvt. Ltd.**: paid internship, April to June 2026, remote. I worked on full-stack development and real-world projects.

- Worked on the company website, [palarsoft.online](https://palarsoft.online/).
- Built responsive multi-page blog sites for clients with HTML, CSS, JavaScript and Bootstrap.
- Added HeyGen AI avatar videos to client landing pages and marketing material.
- Fixed UI issues on live sites from client feedback.

The certificate is recognised under the Ministry of Corporate Affairs (MCA), Government of India. You can view it right here.`,

        finpro: `**Shree Falodi Finpro**: client project, in progress.

It's a website for Shree Falodi Finpro, a loan advisory in Kota, Rajasthan: a page for each kind of loan and insurance, an EMI calculator and lender comparisons. I'm doing the front end.

It's still in progress and it's a client's site, so I don't show the design or link to it here.`,

        avichal: `**Avichal Techno Labs**: client project. [avichaltechnolabs.com](https://avichaltechnolabs.com/)

Avichal Techno Labs is an IT solutions and digital marketing company in Jaipur. We handle their website ourselves, start to finish, including the 3D lotus that opens the home page.`,

        library: `**Vidhyasthali Library**: client project. [vidhyasthalilibrary.online](https://www.vidhyasthalilibrary.online/)

I designed and built the website for Vidhyasthali Library, a library and reading hall for students in Barmer, Rajasthan.

- Shows off the 32+ desk AC reading hall to students looking for a place to study.
- 12+ classic Hindi and English books students can read online for free. No sign-up.
- Mobile-first layout that loads quickly, built with plain HTML, CSS and JavaScript, with care for typography and SEO.`,

        freelance: `Client projects:

- **Avichal Techno Labs**: IT solutions and digital marketing company in Jaipur. Live at [avichaltechnolabs.com](https://avichaltechnolabs.com/)
- **Vidhyasthali Library**: reading hall in Barmer. Live at [vidhyasthalilibrary.online](https://www.vidhyasthalilibrary.online/)
- **Shree Falodi Finpro**: loan advisory in Kota. In progress; I'm doing the front end.
- **A clothing brand website**: in progress. It's confidential, so no name or link yet.
- **Nxtsip**: online store for a water brand. In progress; I did all the e-commerce work.

Need a website? [Email me](mailto:devanshbhardwaj375@gmail.com).`,

        skills: `What I work with:

- **Frontend:** HTML, CSS (grid, flexbox, animation), JavaScript (ES6+), Bootstrap 5
- **Backend:** Node.js, Express, MongoDB
- **Problem solving:** C and C++, data structures and algorithms
- **Media:** HeyGen, DaVinci Resolve 19, Canva, prompt engineering
- **Tools:** Git and GitHub, VS Code, Google Ads, AI coding assistants

Right now I'm working through DSA in C++ alongside my B.Tech coursework.`,

        creative: `**Algorithm Soft** is a YouTube channel where I make educational programming videos.

A few videos:

- [The truth of AI with @SidTheITGuy](https://www.youtube.com/watch?v=8cXKNMIJSi8) (14:29)
- [AI will not replace all programmers and jobs](https://www.youtube.com/watch?v=yzb_Qfwg02w) (7:20)
- [Best tips to earn money from coding as a student](https://www.youtube.com/watch?v=HskskuRby7s) (2:30)
- [How to eat food in a FAANG company with the help of DSA](https://www.youtube.com/watch?v=iPamLrQiiwY) (8:07)

Watch the rest at [youtube.com/@algorithmsoft](https://www.youtube.com/@algorithmsoft)`,

        hackathon: `**Hackathon Paradise**: a hackathon I organised through Orbnet on 11 October.

- 100% online, 12 hours, teams of 1–4.
- Three rounds: PPT round, prototype, then a mega final. Open innovation alongside set problem statements.
- ₹10K prize pool: ₹7,000 and goodies for first, a gaming mouse and gear for second, goodies for third.
- Entry was ₹200 per team.
- Sponsored by nexttool.in, Palarsoft Internet Pvt. Ltd., Unauthorized Production and The Darbar.

As the organiser I set up registration, wrote the problem statements and submission guidelines, and coordinated teams, mentors and judging.`,

        nexttool: `**NextTool**: my personal project. [nexttool.in](https://www.nexttool.in/)

A free toolkit site with 30+ tools: merge and split PDFs, compress images, make QR codes, build a resume, and more.

- Everything runs in the browser, so your files never leave your device.
- Free, with no sign-up.
- It was one of the sponsors of Hackathon Paradise.`,

        nxtsip: `**Nxtsip**: client project, in progress.

An online store for Nxtsip, a drinking water brand that sells by the case to homes, offices and shops. The site tells the brand's story in 3D and has a 3D bottle you can turn on every product page.

My part was all the e-commerce work:
- shop and product pages, sizes and stock
- cart, coupons, free-delivery progress and wholesale discounts that apply on their own
- checkout with Razorpay (UPI, cards, netbanking, wallets) or cash on delivery
- an order page that tracks each order and lets the customer pay again if a payment failed
- the admin panel for products, stock, prices, orders, payments and coupons

Built with React, Node.js (Express) and MySQL. It hasn't launched yet, so I don't link it here.`,

        inprogress: `On my desk right now:

- **Nxtsip**: online store for a water brand. I did all the e-commerce work: cart, coupons, checkout with Razorpay or cash on delivery, order tracking and the admin panel.

- **Shree Falodi Finpro**: website for a loan advisory in Kota. I'm doing the front end. It's a client's site, so I don't show the design or link it.
- **A clothing brand website**: being built now. The project is confidential and I don't have permission to show it yet, so I can't share the name, a link or screenshots.

Screenshots go up here once they're live and I'm allowed to show them.`,

        certificate: `**Internship certificate, Palarsoft Internet Pvt. Ltd.**

A three-month paid internship, done remotely. The certificate is recognised under the Ministry of Corporate Affairs (MCA), Government of India.

You can view the full-resolution copy and download it right here.`,

        projects: `Here's everything, sorted:

**Our platform**
- **Orbnet**: internship platform for students. [orbnet.in](https://orbnet.in)
- **Hackathon Paradise**: 12-hour online hackathon we ran through Orbnet.

**Client projects**
- **Avichal Techno Labs**: [avichaltechnolabs.com](https://avichaltechnolabs.com/)
- **Vidhyasthali Library**: [vidhyasthalilibrary.online](https://www.vidhyasthalilibrary.online/)

**In progress**
- **Nxtsip**: online store for a water brand, with 3D. I did all the e-commerce work.
- **Shree Falodi Finpro** (front end) and a **clothing brand website** (confidential).

**Personal project**
- **NextTool**: 30+ free browser tools. [nexttool.in](https://www.nexttool.in/)

**Paid internship**
- **Palarsoft**: the company site ([palarsoft.online](https://palarsoft.online/)) and blog sites for clients.

Plus **Algorithm Soft**, my YouTube channel.`,

        contact: `Email is the quickest way to reach me.

- Email: [devanshbhardwaj375@gmail.com](mailto:devanshbhardwaj375@gmail.com)
- LinkedIn: [devansh-bhardwaj](https://www.linkedin.com/in/devansh-bhardwaj-b82632324/)
- GitHub: [I-am-devansh-bhardwaj](https://github.com/I-am-devansh-bhardwaj)
- Startup: [orbnet.in](https://orbnet.in)
- YouTube: [@algorithmsoft](https://www.youtube.com/@algorithmsoft)
- Based in Jaipur, Rajasthan, India

I'm open to full-stack roles, internships and collaborations.`,

        resume: `The short version:

- **Education:** B.Tech CSE, second year, Global Institute of Technology (GIT), Jaipur, affiliated with RTU Kota
- **Experience:** paid internship at Palarsoft Internet Pvt. Ltd., full-stack development on real projects (MCA-recognised certificate)
- **Startup:** founder and developer, Orbnet ([orbnet.in](https://orbnet.in)), a registered MSME (UDYAM-RJ-17-0709210)
- **Client work:** Avichal Techno Labs and Vidhyasthali Library (live); Nxtsip (e-commerce), Shree Falodi Finpro (front end) and a clothing brand site (in progress)
- **Personal project:** NextTool ([nexttool.in](https://www.nexttool.in/))
- **Stack:** HTML, CSS, JavaScript, Bootstrap, Node.js, Express, MongoDB, C++`,

        greeting: `Hey, I'm **Devan**, Devansh's AI twin. I answer as him, using words he wrote himself.

Ask me about Orbnet, his client websites, NextTool, the Palarsoft internship, Algorithm Soft, Hackathon Paradise, or how DSA in C++ is going.`,

        devan: `I'm **Devan**, Devansh Bhardwaj's AI twin. Think of me as a version of him you can talk to any time.

Ask me anything about his work and I'll answer in his voice: his startup Orbnet, his internship at Palarsoft, the websites he's built, his YouTube channel, or how to get in touch.

Every answer is written by Devansh himself, so what you read is exactly what he'd tell you.`,

        overview: `I'm Devansh, a B.Tech CSE student at GIT Jaipur (affiliated with RTU Kota). I'm the founder of Orbnet ([orbnet.in](https://orbnet.in)), a freelance web developer for clients like [avichaltechnolabs.com](https://avichaltechnolabs.com/) and [vidhyasthalilibrary.online](https://www.vidhyasthalilibrary.online/), and the creator of [NextTool](https://www.nexttool.in/). I also did a paid internship at Palarsoft, where I worked on full-stack development.

Some things you could ask about:

- how Orbnet finds internships for students
- what I shipped at Palarsoft
- where I'm at with C++ and DSA
- how to get in touch`
    };

    // ===================================================================
    // INTENT MATCHING
    // Each intent scores the question by whole-word matches. Specific names
    // ("heygen", "palarsoft") weigh 3, topic words 2, loose words 1, and the
    // highest total wins — so "experience as a hackathon organiser" lands on
    // the hackathon answer instead of whichever generic word matched first.
    // ===================================================================
    const INTENTS = [
        { id: 'certificate', terms: [[3, 'certificates?', 'mca', 'credentials?'], [2, 'verif(y|ied|ication)', 'proof']] },
        { id: 'finpro', terms: [[4, 'finpro', 'falodi', 'shree falodi', 'finora'], [2, 'loans?']] },
        { id: 'avichal', terms: [[4, 'avichal', 'avichaltechnolabs', 'techno labs']] },
        { id: 'library', terms: [[3, 'vidhyasthali', 'library', 'barmer'], [1, 'books?', 'reading']] },
        { id: 'nexttool', terms: [[4, 'nexttool', 'next tool', 'nexttool\\.in'], [3, 'personal projects?', 'side projects?'], [1, 'pdfs?', 'qr']] },
        { id: 'freelance', terms: [[3, 'freelanc\\w*', 'clients?', 'client work'], [2, 'websites?', 'hire you for']] },
        { id: 'nxtsip', terms: [[4, 'nxtsip', 'next ?sip', 'water brand', 'water bottles?', 'beverages?', 'drinking water'], [3, 'e-?commerce', 'ecom', 'online store', 'razorpay', 'checkout', 'payment gateway'], [1, 'cart', 'water']] },
        { id: 'inprogress', terms: [[4, 'in progress', 'work in progress', 'upcoming', 'pipeline', 'cloth(ing|es)?', 'apparel', 'fashion', 'garments?', 't-?shirts?', 'confidential'], [3, 'working on', 'currently building', 'right now', 'cooking']] },
        { id: 'creative', terms: [[3, 'algorithm soft', 'youtube', 'yt', 'channel'], [2, 'videos?', 'creative']] },
        { id: 'hackathon', terms: [[3, 'hackathons?', 'paradise'], [2, 'organi[sz](er|ing|e|ed)', 'leadership', 'events?', 'prizes?', 'sponsors?', 'competition'], [1, 'lead']] },
        { id: 'orbnet', terms: [[3, 'orbnet', 'msme', 'udyam', 'registered company', 'company registration', 'instagram', 'insta'], [2, 'startups?', 'founder', 'found(ed|ing)?', 'entrepreneur\\w*']] },
        { id: 'palarsoft', terms: [[6, 'palarsoft'], [2, 'internships?', 'intern', 'experience', 'jobs?', 'career', 'employment'], [1, 'professional', 'company']] },
        { id: 'contact', terms: [[3, 'contact', 'hire', 'hiring', 'email', 'linkedin', 'github', 'get in touch'], [2, 'reach', 'collaborat\\w*', 'message', 'available', 'repos?']] },
        { id: 'resume', terms: [[3, 'resume', 'cv']] },
        { id: 'skills', terms: [[3, 'skills?', 'stack', 'full ?stack', 'back ?end', 'node(\\.?js)?', 'express', 'heygen', 'davinci', 'canva', 'prompt engineering', 'c\\+\\+', 'dsa', 'javascript', 'html', 'css', 'bootstrap', 'mongo(db)?', 'data structures'], [2, 'tech(nical|nologies|nology)?', 'languages?', 'algorithms?', 'coding', 'programming', 'tools']] },
        { id: 'projects', terms: [[3, 'projects?', 'shipped', 'showcase'], [1, 'built', 'build', 'work', 'made', 'apps?', 'live']] },
        { id: 'about', terms: [[3, 'about (yourself|you)', 'who are you', 'bio', 'yourself'], [2, 'background', 'college', 'education', 'degree', 'university', 'git jaipur', 'rtu', 'kota', 'story', 'journey'], [1, 'studying', 'student', 'devansh', 'him', 'he']] },
        { id: 'overview', terms: [[3, 'overview', 'summary', 'portfolio', 'everything']] },
        { id: 'devan', terms: [[4, 'devan', 'what is this', 'are you (an )?(ai|bot|robot|real|human)', 'chat ?bot', 'ai twin', 'how does this work'], [2, 'who am i talking to', 'are you devansh']] }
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

    // ===================================================================
    // FOLLOW-UP CHIPS
    // ===================================================================
    const PERSPECTIVE_NOTES = {
        Engineer: "> From the engineering side: semantic HTML and CSS that stays maintainable, plain JavaScript where a framework isn't needed, Node.js and Express with MongoDB on the back end, and getting time and space complexity right in C++.",
        Founder: "> From the founder side: ship early, listen to users, and fix what they actually run into.",
        Creator: "> From the creator side: I also run Algorithm Soft, a YouTube channel where I make educational programming videos."
    };

    const CHIPS = {
        about: { label: "About me", query: "Tell me about yourself and your background." },
        orbnet: { label: "Orbnet", query: "Tell me about Orbnet." },
        palarsoft: { label: "Palarsoft internship", query: "What did you do at Palarsoft?" },
        library: { label: "Vidhyasthali Library", query: "Show me the Vidhyasthali Library project." },
        freelance: { label: "Client work", query: "What freelance projects have you done?" },
        creative: { label: "Algorithm Soft (YouTube)", query: "Tell me about your YouTube channel, Algorithm Soft." },
        skills: { label: "Skills", query: "What are your core technical skills?" },
        projects: { label: "All projects", query: "Show me all your projects." },
        contact: { label: "Contact", query: "How can I contact you?" },
        hackathon: { label: "Hackathon Paradise", query: "Tell me about Hackathon Paradise." },
        nexttool: { label: "NextTool", query: "Tell me about NextTool." },
        nxtsip: { label: "Nxtsip", query: "Tell me about the Nxtsip website." },
        nxtsipApp: { label: "Show the card", action: 'project:nxtsip' },
        inprogress: { label: "In progress", query: "What are you working on right now?" },
        projectsApp: { label: "See all work", action: 'projects' },
        orbnetApp: { label: "See screenshots", action: 'project:orbnet' },
        finproApp: { label: "Show the card", action: 'project:finpro' },
        finproCard: { label: "Shree Falodi Finpro", action: 'project:finpro' },
        avichalApp: { label: "See screenshots", action: 'project:avichal' },
        libraryApp: { label: "See screenshots", action: 'project:library' },
        certificateApp: { label: "View certificate", action: 'certificate' },
        certificateFull: { label: "View full size", action: 'certificate-full' },
        viewPoster: { label: "View poster", action: 'poster' },
        hackathonApp: { label: "Event details", action: 'hackathon' },
        skillsApp: { label: "Skills breakdown", action: 'skills' },
        youtubeApp: { label: "Watch videos", action: 'youtube' },
        contactApp: { label: "Contact details", action: 'contact' },
        visitOrbnet: { label: "Visit orbnet.in", url: "https://orbnet.in" },
        orbnetLinkedin: { label: "Orbnet on LinkedIn", url: "https://www.linkedin.com/company/116884240/" },
        orbnetInstagram: { label: "Orbnet on Instagram", url: "https://www.instagram.com/orbnet.in/" },
        visitAvichal: { label: "Visit avichaltechnolabs.com", url: "https://avichaltechnolabs.com/" },
        visitNexttool: { label: "Visit nexttool.in", url: "https://www.nexttool.in/" },
        visitPalarsoft: { label: "Visit palarsoft.online", url: "https://palarsoft.online/" },
        nexttoolApp: { label: "See screenshots", action: 'project:nexttool' },
        palarsoftApp: { label: "See the work", action: 'project:palarsoft' },
        progressApp: { label: "See what's in progress", action: 'progress' },
        visitLibrary: { label: "Visit the library site", url: "https://www.vidhyasthalilibrary.online/" },
        visitYoutube: { label: "Visit the channel", url: "https://www.youtube.com/@algorithmsoft" },
        email: { label: "Send an email", url: "mailto:devanshbhardwaj375@gmail.com" },
        linkedin: { label: "LinkedIn", url: "https://www.linkedin.com/in/devansh-bhardwaj-b82632324/" },
        github: { label: "GitHub", url: "https://github.com/I-am-devansh-bhardwaj" }
    };

    const RESPONSES = {
        greeting: ['about', 'orbnet', 'freelance', 'nexttool'],
        devan: ['about', 'projects', 'contact'],
        orbnet: ['visitOrbnet', 'orbnetLinkedin', 'orbnetInstagram', 'hackathon'],
        finpro: ['finproApp', 'inprogress', 'email'],
        nexttool: ['visitNexttool', 'nexttoolApp', 'projects'],
        nxtsip: ['nxtsipApp', 'inprogress', 'email'],
        inprogress: ['progressApp', 'nxtsip', 'email'],
        avichal: ['visitAvichal', 'avichalApp', 'freelance'],
        palarsoft: ['certificateApp', 'visitPalarsoft', 'palarsoftApp'],
        certificate: ['certificateFull', 'palarsoft'],
        library: ['visitLibrary', 'libraryApp', 'freelance'],
        freelance: ['visitAvichal', 'visitLibrary', 'inprogress', 'email'],
        projects: ['projectsApp', 'nexttool', 'inprogress'],
        skills: ['skillsApp', 'projects', 'palarsoft'],
        creative: ['youtubeApp', 'visitYoutube', 'about'],
        hackathon: ['viewPoster', 'hackathonApp', 'orbnet'],
        about: ['orbnet', 'palarsoft', 'freelance'],
        contact: ['email', 'linkedin', 'github'],
        resume: ['certificateApp', 'email'],
        overview: ['about', 'projects', 'certificateApp', 'contact']
    };

    // Pick the answer for a question, with the note for the chosen reader appended
    function reply(query, audience) {
        const intent = detectIntent(query);
        const key = intent && KNOWLEDGE_BASE[intent] ? intent : 'overview';
        let text = KNOWLEDGE_BASE[key];
        if (!intent) text = "I haven't written an answer for that one yet, so here's the short version.\n\n" + text;
        const note = PERSPECTIVE_NOTES[audience];
        if (note && !['contact', 'greeting', 'devan'].includes(key)) text += '\n\n' + note;
        return { key, text, chips: RESPONSES[key] };
    }

    // ===================================================================
    // SMALL MARKDOWN RENDERER (paragraphs, lists, quotes, bold, links)
    // ===================================================================
    function escapeHtml(text) {
        return String(text)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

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

    window.DevanBrain = { KNOWLEDGE_BASE, CHIPS, detectIntent, reply, escapeHtml, formatMarkdown };
})();
