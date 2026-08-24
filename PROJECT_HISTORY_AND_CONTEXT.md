# CCNA Mastery Suite — Complete Project History & Context Blueprint

> **Notice for Developers & AI Agents:** This document is the single source of truth for the entire CCNA learning ecosystem developed in this workspace. It encapsulates the full history of conversations, architectural blueprints, design system decisions, component registries, CLI simulation logic, and Linux migration instructions.

---

## 1. Project Suite Overview

The project suite consists of three interconnected codebases designed to provide a comprehensive, interactive, and offline-capable Cisco CCNA (Exam 200-301) learning experience:

```
C:\Users\Gbodimowo/
├── ccna_build/                 # [Phase 1] Modular Curriculum & PDF Compiler
├── ccna-interactive-hub/       # [Phase 2] Lightweight Web Portal & Study Guide Host
└── ccna-studio/                # [Phases 3 & 4] Full-Stack Interactive React/TypeScript Studio
```

| Project Directory | Tech Stack | Role & Functionality |
|---|---|---|
| **`ccna_build`** | Node.js CommonJS, CSS3 | Curriculum assembly engine that compiles Modules 0–6 and Appendices A–B into a master single-source HTML and PDF reference book. |
| **`ccna-interactive-hub`** | Node.js HTTP server, HTML5, Vanilla JS | Lightweight standalone web server hosting the compiled 780KB PDF study guide with an embedded reader and Packet Tracer launch API. |
| **`ccna-studio`** | React 19, TypeScript 6, Vite 8, Express 5 | Next-generation CCNA study platform featuring an 80+ command Cisco IOS terminal simulator, interactive network topology canvas, auto-graded labs, quiz engine, subnetting trainer, and cinematic dark academy UI. |

---

## 2. Chronological Conversation & Development History

### Phase 1: Curriculum Generation & Master Blueprint (`ccna_build`)
- **Objective:** Create a zero-fluff, first-principles CCNA 200-301 master reference curriculum covering all Cisco blueprint domains.
- **Implementation:**
  - Decomposed the curriculum into modular JavaScript modules:
    - `module0.js`: Cisco CLI Foundations & Command Line Navigation
    - `module1.js`: Network Fundamentals, OSI/TCP-IP, IPv4 & IPv6 Subnetting
    - `module2.js`: Switching, VLANs, Trunking (802.1Q), STP/RSTP & EtherChannel
    - `module3.js`: IP Routing, Static Routes, OSPFv2 Single/Multi-Area & First-Hop Redundancy (HSRP)
    - `module4.js`: IP Services, DHCP, NAT/PAT, NTP, DNS & SNMP
    - `module5.js`: Security Fundamentals, Standard/Extended ACLs, Port Security, DHCP Snooping & Dynamic ARP Inspection
    - `module6.js`: Network Automation, SDN Architecture, REST APIs, JSON/YAML/XML & Cisco DNA Center
    - `appendixA.js` & `appendixB.js`: Command quick reference cheat sheets and subnet tables.
  - Developed `build.js` and `styles.js` to assemble and compile the master curriculum into high-resolution formatted output.

### Phase 2: Interactive Web Portal Prototype (`ccna-interactive-hub`)
- **Objective:** Provide a fast web portal to navigate the study guide and trigger local Packet Tracer activities.
- **Implementation:**
  - Created a native Node.js HTTP server in `server.cjs` (Port 3000).
  - Built `public/index.html`, `public/app.js`, and `public/styles.css`.
  - Added the compiled `CCNA_Novice_to_Pro_Study_Guide.pdf` (778KB).
  - Implemented the `/api/launch-packet-tracer` endpoint to detect and execute local Cisco Packet Tracer installations on Windows.

### Phase 3: Full-Stack React & CLI Re-Architecture (`ccna-studio`)
- **Objective:** Transform the prototype into a production-grade full-stack Single Page Application (SPA) with a real Cisco IOS simulation engine, auto-grading, and interactive labs.
- **Architecture & Components Built:**
  - **SPA Stack:** Vite 8 + React 19 + TypeScript 6 with HMR and offline design tokens.
  - **Stateful IOS CLI Engine (`src/cli-engine.ts`):**
    - Simulates 9 distinct Cisco IOS command modes:
      1. User EXEC (`Router>`)
      2. Privileged EXEC (`Router#`)
      3. Global Configuration (`Router(config)#`)
      4. Interface Configuration (`Router(config-if)#`)
      5. Subinterface Configuration (`Router(config-subif)#`)
      6. Router OSPF Configuration (`Router(config-router)#`)
      7. Line Console/VTY Configuration (`Router(config-line)#`)
      8. VLAN Configuration (`Router(config-vlan)#`)
      9. DHCP Pool Configuration (`Router(config-dhcp)#`)
    - Implemented 80+ IOS commands including `show running-config`, `show ip interface brief`, `show ip route`, `show vlan brief`, `show ip ospf neighbor`, `show ip nat translations`, `show ip dhcp binding`, and configuration commands with tab completion and history buffer.
  - **Modular UI Component Suite (`src/components/`):**
    - `Terminal.tsx`: Interactive terminal with color-coded syntax output, keyboard history (`↑`/`↓`), auto-scroll, and auto-typing capability.
    - `Sidebar.tsx`: Collapsible module navigator with live completion rings and tool launchers.
    - `Header.tsx`: Top app bar with module title, view mode switcher, and Packet Tracer status indicator.
    - `LessonView.tsx`: Rich HTML curriculum reader with typography styling and code callouts.
    - `ConceptCard.tsx`: Expandable first-principles concept cards with key exam takeaways.
    - `TaskChecklist.tsx`: Auto-graded configuration checklist verifying terminal state mutations.
    - `QuizEngine.tsx`: Multi-question exam simulator with instant feedback and score tracking.
    - `SubnetTrainer.tsx`: Interactive subnetting math trainer with random problem generator.
    - `TopologyDiagram.tsx`: Interactive SVG network canvas with device status indicators and packet flow simulation.
    - `ProgressRing.tsx`: Circular SVG progress indicator tracking completion percentages.
  - **Curriculum Data Modules (`src/data/modules/`):**
    - Typed TypeScript module files (`module0.ts` through `module6.ts`) containing structured lessons, labs, quizzes, and auto-grading criteria.
  - **Express Sidecar (`server.cjs` on port 3001):**
    - Backend integration service for executing native Cisco Packet Tracer `.pkt` lab files.

### Phase 4: Cinematic Dark Academy Visual Revamp
- **Objective:** Upgrade the UI based on 7 visual references in `inspiration/` to create a high-end, atmospheric, cinematic engineering interface.
- **Design Overhaul Executed:**
  - Switched typography to **Space Grotesk** (display headings), **Inter** (UI body), and **JetBrains Mono** (terminal and code).
  - Implemented a multi-tier glassmorphism system using CSS backdrop filters, radial gradients (`hsl(220, 40%, 6%)`), and translucent border highlights.
  - Added fluid animations for tab transitions, terminal typing, progress ring fills, and XP gain badges.
  - Verified full test suite and browser screenshot captures via Puppeteer.

---

## 3. Directory & File Inventory

### `ccna_build/`
```
ccna_build/
├── build.js             # Master compiler and PDF generator
├── styles.js            # Print and screen CSS styles for curriculum
├── module0.js           # CLI Foundations curriculum data
├── module1.js           # Network Fundamentals curriculum data
├── module2.js           # Switching & STP curriculum data
├── module3.js           # Routing & OSPF curriculum data
├── module4.js           # IP Services & NAT curriculum data
├── module5.js           # Security Fundamentals curriculum data
├── module6.js           # Automation & Programmability curriculum data
├── appendixA.js         # Command reference appendix
├── appendixB.js         # Subnetting reference appendix
├── package.json         # Build scripts
├── .gitignore           # Node modules and temporary build files
└── README.md            # Usage documentation
```

### `ccna-interactive-hub/`
```
ccna-interactive-hub/
├── server.cjs           # Cross-platform Node.js HTTP server + Packet Tracer launcher
├── package.json         # Start scripts
├── .gitignore           # Ignored files
├── README.md            # Hub documentation
└── public/
    ├── CCNA_Novice_to_Pro_Study_Guide.pdf  # Master study guide PDF (778KB)
    ├── index.html                          # Interactive portal UI
    ├── app.js                              # Client logic & PDF viewer connector
    └── styles.css                          # Portal styling
```

### `ccna-studio/`
```
ccna-studio/
├── index.html                  # Main SPA entry point with Google Fonts
├── vite.config.ts              # Vite configuration + API reverse proxy to :3001
├── tsconfig.json               # TypeScript base config
├── tsconfig.app.json           # Application TypeScript config
├── tsconfig.node.json          # Node TypeScript config
├── package.json                # Dependencies: React 19, TypeScript 6, Vite 8, Express 5
├── package-lock.json           # Locked dependency tree
├── .gitignore                  # Git ignore rules (node_modules, dist, logs)
├── .oxlintrc.json              # Oxlint linting configuration
├── server.cjs                  # Cross-platform Express sidecar (PT integration)
├── README.md                   # Studio documentation
├── PROJECT_HISTORY_AND_CONTEXT.md # This master context document
├── inspiration/                # Visual reference assets and design inspiration
│   ├── b592f088a3e484df8ec7a7b59c9ade9f.webp
│   ├── eb40a47dd96ff4a1d8c48a34b088ad8a.webp
│   ├── original-066e13efa4adc686797663c98b9886e5.webp
│   ├── original-09446383780f5e7a18e390b7adc03948.jpg
│   ├── original-249b1784842dc71c029b41793f9ca4fa.webp
│   ├── original-c17c8d67c4770225e309a44d5fed5470.gif
│   └── original-d02ed97f802a0cda552e58568cc3665c.webp
├── public/
│   ├── favicon.svg             # App favicon
│   └── icons.svg               # SVG sprite definitions
└── src/
    ├── main.tsx                # React DOM root render
    ├── App.tsx                 # Master state & view orchestrator
    ├── types.ts                # TypeScript domain type definitions
    ├── cli-engine.ts           # Cisco IOS state machine & parser (80+ commands)
    ├── store.ts                # LocalStorage persistence manager
    ├── index.css               # Cinematic dark academy design system
    ├── components/
    │   ├── ConceptCard.tsx     # Expandable concept cards
    │   ├── Header.tsx          # Top bar with view switcher & PT launcher
    │   ├── LessonView.tsx      # Curriculum text renderer
    │   ├── ProgressRing.tsx    # Circular SVG progress gauge
    │   ├── QuizEngine.tsx      # Multi-choice quiz simulator
    │   ├── Sidebar.tsx         # Module navigation & completion tracking
    │   ├── SubnetTrainer.tsx   # Subnetting practice engine
    │   ├── TaskChecklist.tsx   # Auto-graded lab tasks
    │   ├── Terminal.tsx        # Cisco IOS simulated console
    │   └── TopologyDiagram.tsx # Interactive SVG network topology
    └── data/
        ├── index.ts            # Module aggregation registry
        └── modules/
            ├── module0.ts      # CLI Foundations module data
            ├── module1.ts      # Network Fundamentals module data
            ├── module2.ts      # Switching & STP module data
            ├── module3.ts      # Routing & OSPF module data
            ├── module4.ts      # IP Services & NAT module data
            ├── module5.ts      # Security Fundamentals module data
            └── module6.ts      # Network Automation module data
```

---

## 4. Key Architectural Patterns & Data Structures

### A. IOS State Machine (`src/types.ts` & `src/cli-engine.ts`)
```typescript
export interface CliState {
  hostname: string;
  mode: CliMode; // "user" | "priv" | "config" | "config-if" | "config-subif" | "config-router" | "config-line" | "config-vlan" | "config-dhcp"
  currentInterface?: string;
  currentSubinterface?: string;
  currentRouterProtocol?: string;
  currentVlan?: number;
  currentDhcpPool?: string;
  interfaces: Record<string, InterfaceConfig>;
  routes: RouteConfig[];
  vlans: Record<number, VlanConfig>;
  acls: Record<string, AclRule[]>;
  ospfConfig?: OspfConfig;
  dhcpPools: Record<string, DhcpPoolConfig>;
  natRules: NatRule[];
  passwords: Record<string, string>;
  services: Record<string, boolean>;
  banner?: string;
  enableSecret?: string;
}
```

### B. Progress Persistence (`src/store.ts`)
```typescript
export interface AppProgress {
  completedTasks: Record<number, string[]>;   // moduleId -> taskId[]
  quizScores: Record<number, number>;        // moduleId -> score%
  quizAnswers: Record<number, Record<number, number>>; // moduleId -> questionIdx -> answerIdx
  subnetProblemsSolved: number;
  subnetStreak: number;
  totalXp: number;
}
```

---

## 5. Linux Migration & Deployment Guide

When cloning and running these repositories on Linux (Ubuntu, Debian, Fedora, Arch, etc.):

### Prerequisites
- **Node.js**: v18.0.0 or later (v20+ recommended)
- **npm** or **pnpm**
- **Git**
- Optional: **Cisco Packet Tracer for Linux** (`.deb` package from Cisco Networking Academy)

### Running CCNA Studio on Linux
```bash
# 1. Navigate to the project directory
cd ccna-studio

# 2. Install all dependencies
npm install

# 3. Start the backend sidecar (Packet Tracer integration)
npm run server &

# 4. Start the Vite development frontend
npm run dev -- --host
```
The application will be accessible at `http://localhost:5173` (and over your local network if using `--host`).

### Cisco Packet Tracer on Linux Configuration
The `server.cjs` backend automatically searches for Linux Packet Tracer binaries in:
- `/opt/pt/bin/PacketTracer`
- `/usr/local/bin/PacketTracer`
- `/usr/bin/packettracer`

If installed in a custom location, specify the environment variable:
```bash
export PT_BIN="/path/to/PacketTracer"
npm run server
```

---

## 6. Future Development Roadmap & Next Steps

When continuing development in a new session or environment:
1. **Packet Tracer Automation API**: Expand the sidecar server to parse `.pkt` XML structures or communicate with Packet Tracer IPC.
2. **Additional CCNA Labs**: Add multi-switch VLAN trunking and multi-area OSPF topologies to `TopologyDiagram.tsx`.
3. **Timed Full-Length Exam Mode**: Implement a 120-minute, 100-question weighted CCNA 200-301 practice exam mode.
4. **Offline Export / PWA**: Package `ccna-studio` as an Electron app or Progressive Web App (PWA) for 100% offline study.
