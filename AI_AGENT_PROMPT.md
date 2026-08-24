# AI AGENT PROMPT & REPOSITORY CONTEXT: CCNA Interactive Hub

> **INSTRUCTION FOR INCOMING AI AGENT:**  
> You are continuing development or maintenance on **`ccna-interactive-hub`** (origin folder: `ccna-interactive-hub`).  
> Read this document completely to understand the project origins, architecture, endpoints, and commands.

---

## 1. Project Origin & Purpose
- **Origin:** Created as Phase 2 of the CCNA Mastery ecosystem.
- **Core Mission:** Provide a zero-overhead, browser-accessible study portal that hosts the compiled 780KB `CCNA_Novice_to_Pro_Study_Guide.pdf` and provides a local API endpoint to trigger Cisco Packet Tracer executable labs directly from the web browser.

---

## 2. File & Architecture Inventory

```
ccna-interactive-hub/
├── server.cjs           # Cross-platform Node.js HTTP server (port 3000)
├── package.json         # Scripts and package metadata
├── .gitignore           # Ignored files
├── README.md            # Quick start documentation
├── AI_AGENT_PROMPT.md   # This AI context & prompt document
└── public/
    ├── CCNA_Novice_to_Pro_Study_Guide.pdf  # 778KB Master CCNA Curriculum PDF
    ├── index.html                          # Portal interface with PDF embed & lab launcher
    ├── app.js                              # Client-side interaction logic
    └── styles.css                          # Clean UI stylesheets
```

---

## 3. Server Endpoints & Integration

### A. Static File Serving
- Serves all assets from the `public/` folder including the PDF study guide, CSS, JavaScript, and fonts.

### B. Packet Tracer Launch Endpoint (`POST /api/launch-packet-tracer`)
- Automatically detects Cisco Packet Tracer binary installations across Windows and Linux.
- Windows paths scanned:
  - `C:\\Program Files\\Cisco Packet Tracer 9.0.1\\bin\\PacketTracer.exe`
  - `C:\\Program Files\\Cisco Packet Tracer 8.2.2\\bin\\PacketTracer.exe`
  - Fallback via `where PacketTracer.exe`
- Linux paths scanned:
  - `/opt/pt/bin/PacketTracer`
  - `/usr/local/bin/PacketTracer`
  - `/usr/bin/packettracer`
  - Fallback via `which PacketTracer`
- Supports custom binary path via environment variable: `PT_BIN=/path/to/PacketTracer`

---

## 4. How to Run on Linux / macOS / Windows

```bash
# 1. Install dependencies
npm install

# 2. Start the server
npm start
```
The application will be live at `http://localhost:3000`.

---

## 5. Guidelines for Future AI Agents
1. **Lightweight Design:** Keep this project standalone with minimal external dependencies.
2. **Cross-Platform Pathing:** Always ensure path resolution uses Node.js `path.join()` and accounts for Linux vs Windows separators.
