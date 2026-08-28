const http = require('http');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');

/**
 * Universal Dynamic Discovery Engine for Cisco Packet Tracer
 * Priority 1: Exact Start Menu Shortcut specified by user
 * Priority 2: Program Files and Dynamic Wildcard Version Scans
 */
function findPacketTracer() {
  const isWin = process.platform === 'win32';

  if (isWin) {
    // 1. Specified Start Menu Shortcut Path
    const userLnk = 'C:\\ProgramData\\Microsoft\\Windows\\Start Menu\\Programs\\Cisco Packet Tracer\\Cisco Packet Tracer.lnk';
    if (fs.existsSync(userLnk)) return { type: 'lnk', path: userLnk, binDir: 'C:\\Program Files\\Cisco Packet Tracer 9.0.1\\bin' };

    // 2. Direct binary in 9.0.1 / 8.x / 7.x
    const knownExes = [
      'C:\\Program Files\\Cisco Packet Tracer 9.0.1\\bin\\PacketTracer.exe',
      'C:\\Program Files\\Cisco Packet Tracer 9.0.0\\bin\\PacketTracer.exe',
      'C:\\Program Files\\Cisco Packet Tracer 8.2.2\\bin\\PacketTracer.exe',
      'C:\\Program Files\\Cisco Packet Tracer 8.2.1\\bin\\PacketTracer.exe',
      'C:\\Program Files\\Cisco Packet Tracer 8.2.0\\bin\\PacketTracer.exe',
      'C:\\Program Files (x86)\\Cisco Packet Tracer 8.2.0\\bin\\PacketTracer.exe',
      'C:\\Program Files\\Cisco Packet Tracer 8.1.1\\bin\\PacketTracer.exe',
      'C:\\Program Files\\Cisco Packet Tracer 8.0.0\\bin\\PacketTracer.exe'
    ];

    for (const exe of knownExes) {
      if (fs.existsSync(exe)) {
        return { type: 'exe', path: exe, binDir: path.dirname(exe) };
      }
    }

    // 3. Dynamic scan across Program Files directories
    const roots = [
      process.env['ProgramFiles'] || 'C:\\Program Files',
      process.env['ProgramFiles(x86)'] || 'C:\\Program Files (x86)',
      process.env['LOCALAPPDATA'] ? path.join(process.env['LOCALAPPDATA'], 'Programs') : null
    ].filter(Boolean);

    for (const r of roots) {
      if (fs.existsSync(r)) {
        try {
          const dirs = fs.readdirSync(r);
          for (const d of dirs) {
            if (/cisco\s*packet\s*tracer/i.test(d)) {
              const testBin = path.join(r, d, 'bin', 'PacketTracer.exe');
              if (fs.existsSync(testBin)) return { type: 'exe', path: testBin, binDir: path.dirname(testBin) };
            }
          }
        } catch (e) {}
      }
    }
  } else if (process.platform === 'darwin') {
    const macPath = '/Applications/Cisco Packet Tracer.app';
    if (fs.existsSync(macPath)) return { type: 'app', path: macPath };
  } else {
    const linuxPath = '/usr/local/bin/packettracer';
    if (fs.existsSync(linuxPath)) return { type: 'bin', path: linuxPath };
  }

  return null;
}

/**
 * Universal Native Launcher with Working Directory Configuration
 */
function launchPacketTracer(ptInfo, callback) {
  if (process.platform === 'win32') {
    let cmd;
    if (ptInfo.type === 'lnk') {
      // Launch shortcut via explorer or PowerShell Start-Process
      cmd = `powershell -NoProfile -Command "Start-Process -FilePath '${ptInfo.path}'"`;
    } else {
      // Direct executable with working directory set to bin folder
      const escapedPath = ptInfo.path.replace(/'/g, "''");
      const escapedDir = ptInfo.binDir.replace(/'/g, "''");
      cmd = `powershell -NoProfile -Command "Start-Process -FilePath '${escapedPath}' -WorkingDirectory '${escapedDir}'"`;
    }

    exec(cmd, (err) => {
      if (err) {
        // Fallback: Use explorer.exe to launch shortcut
        exec(`explorer.exe "${ptInfo.path}"`, (expErr) => {
          callback(expErr);
        });
      } else {
        callback(null);
      }
    });
  } else if (process.platform === 'darwin') {
    exec(`open "${ptInfo.path}"`, callback);
  } else {
    exec(`"${ptInfo.path}" &`, callback);
  }
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json',
  '.pdf': 'application/pdf',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const parsedUrl = new URL(req.url, `http://${req.headers.host}`);
  const pathname = decodeURIComponent(parsedUrl.pathname);

  // API: Launch Cisco Packet Tracer
  if (pathname === '/api/launch-packet-tracer' && req.method === 'POST') {
    const ptInfo = findPacketTracer();
    if (!ptInfo) {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        success: false,
        message: 'Cisco Packet Tracer was not found on your system.'
      }));
      return;
    }

    launchPacketTracer(ptInfo, (err) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, error: err.message }));
      } else {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          success: true,
          message: 'Cisco Packet Tracer launched successfully!',
          path: ptInfo.path
        }));
      }
    });
    return;
  }

  // API: Status
  if (pathname === '/api/status' && req.method === 'GET') {
    const ptInfo = findPacketTracer();
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      status: 'online',
      packetTracerFound: !!ptInfo,
      packetTracerPath: ptInfo ? ptInfo.path : null
    }));
    return;
  }

  // Static Files
  let filePath = path.join(PUBLIC_DIR, pathname === '/' ? 'index.html' : pathname);
  
  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      filePath = path.join(PUBLIC_DIR, 'index.html');
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    if (ext === '.pdf') {
      res.setHeader('Content-Disposition', 'inline; filename="CCNA_Novice_to_Pro_Study_Guide.pdf"');
    }

    fs.readFile(filePath, (readErr, content) => {
      if (readErr) {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('404 Not Found');
        return;
      }
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content);
    });
  });
});

server.listen(PORT, () => {
  const pt = findPacketTracer();
  console.log(`====================================================`);
  console.log(`🚀 CCNA Interactive Hub is running!`);
  console.log(`🔗 Local URL: http://localhost:3000`);
  console.log(`🛠️ Detected Packet Tracer: ${pt ? pt.path : 'Not Detected'}`);
  console.log(`====================================================`);
});
