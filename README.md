# Devansh OS — portfolio of Devansh Bhardwaj

B.Tech CSE student at GIT Jaipur (affiliated to RTU Kota), founder of [Orbnet](https://orbnet.in), and frontend developer.

**Live:** https://i-am-devansh-bhardwaj.github.io/Portfolio/

The portfolio is a small operating system in the browser. Each part of my work is an app on the desktop: open it, drag it around, minimise it to the dock, or ask **Devan**, my AI twin, who answers questions about my work in my own words.

## Apps

- **About me**: who I am, at a glance
- **Projects**: Orbnet, the Avichal Techno Labs and Vidhyasthali Library websites (freelance), a client blog platform, Hackathon Paradise and Algorithm Soft
- **Experience**: timeline of roles and education
- **Algorithm Soft**: videos from my YouTube channel
- **Hackathon Paradise**: the hackathon I organised through Orbnet
- **Certificate**: my MCA-recognised Palarsoft internship certificate
- **Skills**, **Contact** (with a compose form), **Settings**
- **Devan**: ask anything, with answers tailored for a recruiter, engineer, founder or creator
- **Terminal**: try `help`, `whoami`, `projects`, `ask what is orbnet`

It borrows the best of macOS and Linux: dock magnification, windows that zoom out of their icons, a Control Center and Mission Control (**F3**); drag a window to a screen edge to snap it, right-click the desktop for a menu, and try `neofetch`, `cd`, `ls` and `man devansh` in the terminal.

Press **⌘K / Ctrl+K** anywhere for Spotlight search. The desktop is light by default, with a dark mode in Settings → Appearance. On phones and tablets in portrait, the desktop becomes a home screen and apps open full screen; on desktop, each window's content adapts to the window's own size.

## Built with

Plain HTML, CSS and JavaScript, with no framework and no build step. The wallpaper is a 3D particle field rendered with WebGL in a single draw call.

```
index.html      desktop, dock and the content of every app
style.css       windows, dock, apps, phone layout
script.js       window manager, Spotlight, terminal, Devan
background.js   WebGL particle wallpaper
```

## Run locally

```bash
python3 -m http.server 3000
```

Then open http://localhost:3000.

## Contact

- Email: [devanshbhardwaj375@gmail.com](mailto:devanshbhardwaj375@gmail.com)
- LinkedIn: [devansh-bhardwaj](https://www.linkedin.com/in/devansh-bhardwaj-b82632324/)
- GitHub: [I-am-devansh-bhardwaj](https://github.com/I-am-devansh-bhardwaj)
- YouTube: [@algorithmsoft](https://www.youtube.com/@algorithmsoft)
