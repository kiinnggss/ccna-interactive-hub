# CCNA Interactive Hub - AI Agent Continuation Prompt (Linux)

## PROJECT OVERVIEW
You are continuing development of the **CCNA 200-301 Interactive Study Hub** — a full-stack web application built with vanilla HTML/CSS/JS + Node.js backend. The project was started on Windows and is now being continued on Linux.

## REPOSITORY
- **GitHub:** https://github.com/kiinnggss/ccna-interactive-hub.git
- **Clone:** `git clone https://github.com/kiinnggss/ccna-interactive-hub.git`
- **Run:** `cd ccna-interactive-hub && node server.cjs` → opens at **http://localhost:3000**

## FILE STRUCTURE
```
ccna-interactive-hub/
├── server.cjs              # Node.js HTTP backend (static files + Packet Tracer launcher API)
├── package.json            # Project metadata
├── .gitignore
├── README.md
├── AI_AGENT_PROMPT.md      # This file
├── PROJECT_HISTORY_AND_CONTEXT.md
└── public/
    ├── index.html          # Full SPA with 6 interactive modules, sidebar, modals
    ├── styles.css           # Complete Green/Purple/Yellow/Black themed stylesheet
    ├── app.js              # All interactive logic (OSI explorer, CLI sim, quiz, etc.)
    └── CCNA_Novice_to_Pro_Study_Guide.pdf  # 10-page beginner textbook
```

## COLOR PALETTE (MUST KEEP)
The user explicitly requested these exact colors:
- **Green:** `#00ff88` (neon), `#10b981`, `#059669`
- **Purple:** `#9333ea`, `#c084fc`
- **Yellow/Gold:** `#fbbf24`, `#ffd600`
- **Black/Obsidian:** `#050508`, `#0f0f17`, `#181824`
- **White:** `#ffffff` (for Light Mode backgrounds and Dark Mode text)

## DARK MODE / LIGHT MODE
- Dark Mode is the default. Light Mode is toggled via a button in the sidebar footer.
- Theme is saved to `localStorage`.
- **KNOWN BUG (FIXED but verify):** In Light Mode, some text was invisible (white-on-white). All text tokens now use CSS custom properties `--text-primary`, `--text-secondary`, `--text-muted` which change per theme.

## WHAT HAS BEEN BUILT (All Working)
1. **Sidebar Navigation** — sticky left sidebar with logo, Packet Tracer launcher card, nav links, theme toggle
2. **Hero Section** — gradient banner with CTA buttons
3. **12-Week CCNA Study Roadmap** — 6 domain cards with checkboxes, progress tracking, YouTube video buttons
4. **Module 1: "Explain Like I'm 5" Analogies** — 3 analogy cards (Switch, Router, Firewall) + Interactive 7-Layer OSI Explorer (click layers to see PDU, protocols, analogies)
5. **Subnetting Calculator** — enter IPv4 + CIDR, get Network ID, Broadcast, Usable Hosts, Wildcard
6. **Cisco IOS CLI Terminal Simulator** — emulates Switch> / Switch# / Switch(config)# with commands: enable, conf t, vlan, show ip int brief, show vlan brief, show mac address-table, copy run start, ping, help
7. **Module 3: Longest Prefix Match Routing Simulator** — enter destination IP, see which route in the table matches (highlights the winning route)
8. **Module 4: DHCP DORA Visualizer** — 4-step animated Discover/Offer/Request/Acknowledge cards
9. **Module 5: ACL Packet Filter Tester** — enter source IP + port, evaluate against ACL 101 rules
10. **Module 6: REST API JSON Inspector** — simulated GET to Cisco DNA Center, shows JSON response
11. **3D Flip Exam Flashcards** — click to flip, shows Domain tag + answer
12. **CCNA Practice Quiz** — 5 multiple-choice questions with instant feedback and scoring
13. **In-App PDF Reader Modal** — "Read PDF Book" button opens the study guide PDF inside a modal iframe (no download)
14. **Video Modal Player** — YouTube embed modal that opens when clicking any "Watch Video" button
15. **Top Search Bar** — filters sections by keyword
16. **Toast Notifications** — bottom-right slide-in alerts

## WHAT NEEDS FIXING / CONTINUING

### CRITICAL: YouTube Video IDs Are Broken
The video buttons exist and the modal works, but the YouTube video IDs embedded in the `onclick` handlers are WRONG — they show "Video unavailable". You need to:
1. Search YouTube for the correct, **embeddable** video for each topic
2. Verify each video actually plays when embedded via `https://www.youtube.com/embed/{VIDEO_ID}`
3. Update the `openVideoModal('VIDEO_ID', 'Title')` calls in `public/index.html`

**Videos needed (search YouTube and find REAL working embeddable IDs):**

| Location in HTML | Topic | Current Broken ID | Suggested Search Query |
|---|---|---|---|
| Week 1-2 roadmap card | OSI Model | `W8BSG8P4k84` | `Jeremy's IT Lab OSI Model CCNA Day 3` |
| Week 3-4 roadmap card | VLANs | `a1Im6GYaSno` | `Jeremy's IT Lab VLANs CCNA Day 16` |
| Week 5-6 roadmap card | OSPF | `Z25t023-R-o` | `Jeremy's IT Lab OSPF CCNA Day 26` |
| Week 7-8 roadmap card | NAT/PAT | `FTUV0t6JaDA` | `Jeremy's IT Lab NAT CCNA Day 44` |
| Week 9-10 roadmap card | ACLs | `sJ8PXmiAkvs` | `Jeremy's IT Lab Standard ACLs CCNA Day 34` |
| Week 11-12 roadmap card | Automation/APIs | `qT3J21V6S8w` | `David Bombal REST API network automation` |
| Module 1 section header | Networking Intro | `G3QZt1g4YmI` | `NetworkChuck you need to learn networking` |
| Subnetting section header | Subnetting | `bQ8sdpGQu8c` | `Jeremy's IT Lab Subnetting CCNA Day 13` |
| Module 3 section header | Routing/OSPF | `Z25t023-R-o` | `Jeremy's IT Lab OSPF Day 26` |
| Module 4 section header | DHCP | `rL2hAhFq2xo` | `Jeremy's IT Lab DHCP CCNA Day 39` |
| Module 5 section header | ACLs (Extended) | `dUttKY_CNXE` | `Jeremy's IT Lab Extended ACLs Day 35` |
| Module 6 section header | REST APIs | `qT3J21V6S8w` | `David Bombal intro REST APIs` |

### Cisco Packet Tracer Launcher (Linux Adaptation)
The `server.cjs` backend has a universal launcher that works on Windows, Mac, and Linux. On Linux, it looks for:
- `/usr/local/bin/packettracer`
- `/opt/pt/bin/PacketTracer`
- `/usr/bin/packettracer`

If Packet Tracer is installed elsewhere on the Linux machine, add that path to the `findPacketTracer()` function in `server.cjs`.

### Potential Enhancements To Add
- More quiz questions (expand from 5 to 20+, add timer, domain-specific breakdown)
- Downloadable `.pkt` Packet Tracer lab starter files in `public/labs/`
- Responsive mobile layout (currently desktop-optimized)
- STP (Spanning Tree Protocol) interactive visualizer
- Wireless networking module (802.11, WLC concepts)
- More flashcards covering all 6 exam domains

## TECH STACK
- **Frontend:** Vanilla HTML5, CSS3 (custom properties, grid, flexbox), Vanilla JS (ES6+)
- **Backend:** Node.js (native `http`, `fs`, `path`, `child_process` — NO npm dependencies needed)
- **Icons:** Font Awesome 6 (loaded from CDN in index.html)
- **Fonts:** Plus Jakarta Sans + Fira Code (loaded from Google Fonts CDN)
- **No build step needed** — just `node server.cjs`

## IMPORTANT RULES
1. Keep the Green/Purple/Yellow/Black color palette
2. Keep Dark Mode as default, Light Mode must have readable dark text (no white-on-white)
3. The PDF book should open IN-APP via the modal, NOT download
4. All YouTube videos should open in the in-app modal player, NOT navigate away
5. Test everything in a browser after changes
6. The teaching style should be "Explain Like I'm 5" — baby analogies, zero jargon assumed
