const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn, exec } = require('child_process');

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');

// Known paths for Cisco Packet Tracer
const PACKET_TRACER_PATHS = [
  'C:\\Program Files\\Cisco Packet Tracer 9.0.1\\bin\\PacketTracer.exe',
  'C:\\Program Files\\Cisco Packet Tracer 8.2.2\\bin\\PacketTracer.exe',
  'C:\\Program Files\\Cisco Packet Tracer 8.2.1\\bin\\PacketTracer.exe',
  'C:\\Program Files\\Cisco Packet Tracer 8.2.0\\bin\\PacketTracer.exe',
  'C:\\Program Files (x86)\\Cisco Packet Tracer 8.2.0\\bin\\PacketTracer.exe',
  'C:\\Program Files\\Cisco Packet Tracer 8.1.1\\bin\\PacketTracer.exe'
];

function findPacketTracer() {
  for (const p of PACKET_TRACER_PATHS) {
    if (fs.existsSync(p)) {
      return p;
    }
  }
  return null;
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

const server = http.createServer((req, res) => {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const parsedUrl = new URL(req.url, `http://${req.headers.host}`);
  const pathname = parsedUrl.pathname;

  // API Endpoint: Launch Cisco Packet Tracer
  if (pathname === '/api/launch-packet-tracer' && req.method === 'POST') {
    const ptPath = findPacketTracer();
    if (!ptPath) {
      // Try generic search or fallback
      exec('where PacketTracer.exe', (err, stdout) => {
        const found = stdout ? stdout.split('\r\n')[0].trim() : null;
        if (found && fs.existsSync(found)) {
          spawn(found, [], { detached: true, stdio: 'ignore' }).unref();
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: true, message: 'Cisco Packet Tracer launched!', path: found }));
        } else {
          res.writeHead(404, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({
            success: false,
            message: 'PacketTracer.exe not found automatically. Please check your installation path.'
          }));
        }
      });
      return;
    }

    try {
      const child = spawn(ptPath, [], {
        detached: true,
        stdio: 'ignore'
      });
      child.unref();

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        success: true,
        message: 'Cisco Packet Tracer launched successfully!',
        path: ptPath
      }));
    } catch (e) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: e.message }));
    }
    return;
  }

  // API Endpoint: Status / Config
  if (pathname === '/api/status' && req.method === 'GET') {
    const ptPath = findPacketTracer();
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      status: 'online',
      packetTracerFound: !!ptPath,
      packetTracerPath: ptPath
    }));
    return;
  }

  // Static File Serving
  let filePath = path.join(PUBLIC_DIR, pathname === '/' ? 'index.html' : pathname);
  
  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      filePath = path.join(PUBLIC_DIR, 'index.html');
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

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
  console.log(`====================================================`);
  console.log(`🚀 CCNA Interactive Hub is running!`);
  console.log(`🔗 Local URL: http://localhost:${PORT}`);
  console.log(`🛠️ Packet Tracer Auto-Detection: ${findPacketTracer() ? 'FOUND (' + findPacketTracer() + ')' : 'NOT DETECTED'}`);
  console.log(`====================================================`);
});
