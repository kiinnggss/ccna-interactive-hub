# CCNA Interactive Hub — AI Agent Self-Executing Prompt

> **AI AGENT: Read this file FIRST when you start working on this project. It contains everything you need to know.**

---

## YOUR MISSION
You are an AI coding agent continuing development of the **CCNA 200-301 Interactive Study Hub**. This web app was started on Windows and is now being developed on Linux. Read this entire file, then start fixing and building.

## HOW TO RUN
```bash
cd ccna-interactive-hub
node server.cjs
# Server starts at http://localhost:3000
```
No `npm install` needed — the backend uses only native Node.js modules (`http`, `fs`, `path`, `child_process`).

## FILE STRUCTURE
```
ccna-interactive-hub/
├── server.cjs              # Node.js HTTP backend (static files + Packet Tracer launcher API)
├── package.json            # Project metadata
├── .gitignore
├── README.md
├── AI_AGENT_PROMPT.md      # THIS FILE — your instructions
├── PROJECT_HISTORY_AND_CONTEXT.md  # Detailed build history
└── public/
    ├── index.html          # Full SPA — 6 modules, sidebar nav, video/PDF modals
    ├── styles.css           # Green/Purple/Yellow/Black themed stylesheet with Dark/Light modes
    ├── app.js              # All interactive logic (676 lines)
    └── CCNA_Novice_to_Pro_Study_Guide.pdf  # 10-page beginner PDF textbook
```

## COLOR PALETTE (DO NOT CHANGE)
The user explicitly chose these colors — keep them everywhere:
- **Green:** `#00ff88` (neon glow), `#10b981`, `#059669` (light mode)
- **Purple:** `#9333ea`, `#c084fc` (light variant)
- **Yellow/Gold:** `#fbbf24`, `#ffd600`
- **Black/Obsidian:** `#050508`, `#0f0f17`, `#181824`
- **White:** `#ffffff` (Light Mode backgrounds, Dark Mode text)

## DARK MODE / LIGHT MODE
- **Dark Mode** is the default
- Light Mode toggle is in sidebar footer, saved to `localStorage`
- All text uses CSS custom properties (`--text-primary`, `--text-secondary`, `--text-muted`) that change per theme
- **Rule:** In Light Mode, text must be DARK (slate/navy). No white-on-white ever.

## WHAT HAS BEEN BUILT (All Working)
1. **Sidebar Navigation** — sticky left sidebar with logo, Packet Tracer launcher card, nav links to each module, theme toggle
2. **Hero Section** — gradient banner with CTA buttons to terminal and subnetting tool
3. **12-Week CCNA Study Roadmap** — 6 domain cards with checkboxes, progress tracking, YouTube video buttons per domain
4. **Module 1: "Explain Like I'm 5" Analogies** — 3 analogy cards (Switch = Mail Room, Router = Airport, Firewall = Bouncer) + Interactive 7-Layer OSI Explorer (click any layer → see PDU, protocols, analogy)
5. **Subnetting Calculator** — enter IPv4 + CIDR prefix → get Network ID, Broadcast, First/Last Usable Host, Wildcard Mask
6. **Cisco IOS CLI Terminal Simulator** — emulates Switch> / Switch# / Switch(config)# / Switch(config-vlan)# with real commands: `enable`, `conf t`, `vlan <id>`, `show ip int brief`, `show vlan brief`, `show mac address-table`, `copy run start`, `ping <ip>`, `help`
7. **Module 3: Longest Prefix Match (LPM) Routing Simulator** — enter a destination IP, see which route in the table matches using longest prefix match logic (highlights winning route)
8. **Module 4: DHCP DORA Visualizer** — 4-step animated Discover/Offer/Request/Acknowledge cards with step-by-step animation button
9. **Module 5: ACL Packet Filter Tester** — enter source IP + port, evaluate against ACL 101 rules (first-match + implicit deny)
10. **Module 6: REST API JSON Inspector** — simulated GET to Cisco DNA Center, shows formatted JSON device response
11. **3D Flip Exam Flashcards** — click to flip, shows Domain tag + answer on back
12. **CCNA Practice Quiz** — 5 multiple-choice questions with instant correct/incorrect feedback and score tracking
13. **In-App PDF Reader Modal** — "Read PDF Book" button opens study guide PDF inside a fullscreen modal iframe with page thumbnails (no download)
14. **Video Modal Player** — YouTube embed modal with purple glow border that opens when clicking any "Watch Video" button
15. **Top Search Bar** — dynamically filters sections by keyword
16. **Toast Notifications** — bottom-right slide-in alerts for actions

---

## PRIORITY 1 FIX: YouTube Video IDs Are ALL Broken

The video modal UI works perfectly, but EVERY video ID in `public/index.html` is wrong — they all show "Video unavailable" when clicked.

### What You Must Do:
1. Go to YouTube and search for each topic below
2. Get the **video ID** (the `v=XXXXXXXXXXX` part from the YouTube URL)
3. **TEST** each ID by loading `https://www.youtube.com/embed/{VIDEO_ID}` — if it plays, it's good. If it says "unavailable", try another.
4. Update the `onclick="openVideoModal('VIDEO_ID', 'Title')"` in `public/index.html`

### Videos To Find (12 total):

**In the Roadmap Section (6 cards):**
| Week | Topic | Search YouTube For |
|------|-------|--------------------|
| Week 1-2 | OSI Model & Fundamentals | `Jeremy's IT Lab Free CCNA OSI Model Day 3` |
| Week 3-4 | VLANs & Trunking | `Jeremy's IT Lab Free CCNA VLANs Day 16` |
| Week 5-6 | OSPF Routing | `Jeremy's IT Lab Free CCNA OSPF Day 26` |
| Week 7-8 | NAT & PAT | `Jeremy's IT Lab Free CCNA NAT Day 44` |
| Week 9-10 | Access Control Lists | `Jeremy's IT Lab Free CCNA Standard ACLs Day 34` |
| Week 11-12 | Automation & APIs | `David Bombal REST API network automation intro` |

**In the Module Section Headers (6 buttons):**
| Module | Topic | Search YouTube For |
|--------|-------|--------------------|
| Module 1 header | Networking Intro | `NetworkChuck you need to learn networking CCNA` |
| Subnetting header | Subnetting | `Jeremy's IT Lab Free CCNA Subnetting Day 13` |
| Module 3 header | Routing/OSPF | `Jeremy's IT Lab Free CCNA OSPF routing` |
| Module 4 header | DHCP | `Jeremy's IT Lab Free CCNA DHCP Day 39` |
| Module 5 header | ACLs (Extended) | `Jeremy's IT Lab Free CCNA Extended ACLs Day 35` |
| Module 6 header | REST APIs | `David Bombal REST API network automation` |

### How Video Buttons Look in index.html:
```html
<button class="btn-video-chip" onclick="openVideoModal('VIDEO_ID_HERE', 'Video Title')">
```

---

## PRIORITY 2: Cisco Packet Tracer on Linux

The `server.cjs` backend has a `findPacketTracer()` function with multi-OS support. On Linux it checks:
- `/usr/local/bin/packettracer`
- `/opt/pt/bin/PacketTracer`
- `/usr/bin/packettracer`

**Action:** Run `which packettracer` or `find / -name "PacketTracer" -type f 2>/dev/null` to find the actual path on this machine. If it's different, add it to the `findPacketTracer()` function in `server.cjs`.

The launcher uses `exec('"${ptInfo.path}" &', callback)` on Linux to spawn it in the background.

---

## PRIORITY 3: Test Everything
After fixing videos, test ALL of these:
- [ ] Dark Mode renders correctly (neon green/purple/yellow on black)
- [ ] Light Mode renders correctly (dark text on white, no invisible text)
- [ ] "Read PDF Book" button opens in-app modal reader (NOT a download)
- [ ] Every "Watch Video" button plays YouTube inside the modal
- [ ] "Launch Packet Tracer" button works (if installed)
- [ ] CLI terminal: type `enable` → `conf t` → `vlan 10` → `show vlan brief`
- [ ] Subnetting calculator: enter `192.168.1.50` with `/24`
- [ ] Routing simulator: enter `10.1.5.45` → should match `/24` route
- [ ] DORA animation button steps through D→O→R→A
- [ ] ACL tester: test `192.168.1.50` on port `80` → should permit
- [ ] Quiz: answer questions, check scoring
- [ ] Search bar: type "VLAN" → should filter sections

---

## PRIORITY 4: Enhancements (After Fixes)
- Expand quiz from 5 to 20+ questions with countdown timer and domain breakdown
- Add more flashcards covering all 6 CCNA exam domains
- Add STP (Spanning Tree Protocol) interactive visualizer
- Add wireless networking module (802.11, WLC)
- Make layout responsive for mobile/tablet
- Add downloadable `.pkt` Packet Tracer lab starter files in `public/labs/`

---

## HARD RULES
1. **Keep the exact color palette** — Green, Purple, Yellow, Black, White
2. **Dark Mode default** — Light Mode must have dark readable text
3. **PDF = in-app modal** — never download, never navigate away
4. **Videos = in-app modal** — never navigate to YouTube, always embed
5. **Teaching style = "Explain Like I'm 5"** — baby analogies, zero networking jargon assumed
6. **No npm dependencies** — pure native Node.js only (`http`, `fs`, `path`, `child_process`)
7. **Always commit and push** after making changes: `git add -A && git commit -m "description" && git push`
