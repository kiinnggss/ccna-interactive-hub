// CCNA Master Hub - Interactive Frontend Engine (Full Master Edition)

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initOSIExplorer();
  initSubnetCalculator();
  initTerminalSimulator();
  initRoutingSimulator();
  initDORAAnimation();
  initACLTester();
  initAPIInspector();
  initSearchFilter();
  initQuizEngine();
  initPacketTracerLauncher();
  initProgressTracker();
});

// Toast Manager
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  let icon = '<i class="fa-solid fa-info-circle"></i>';
  if (type === 'success') icon = '<i class="fa-solid fa-circle-check text-success"></i>';
  if (type === 'error') icon = '<i class="fa-solid fa-triangle-exclamation text-danger"></i>';

  toast.innerHTML = `${icon} <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

// Theme Switcher (Dark / Light)
function initTheme() {
  const toggleBtn = document.getElementById('theme-toggle');
  const html = document.documentElement;
  
  const savedTheme = localStorage.getItem('ccna-theme') || 'dark';
  html.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  toggleBtn.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('ccna-theme', newTheme);
    updateThemeIcon(newTheme);
    showToast(`Switched to ${newTheme} mode`, 'info');
  });
}

function updateThemeIcon(theme) {
  const icon = document.querySelector('#theme-toggle i');
  if (theme === 'dark') {
    icon.className = 'fa-solid fa-moon';
  } else {
    icon.className = 'fa-solid fa-sun';
  }
}

// Packet Tracer Integration
function initPacketTracerLauncher() {
  const launchBtn = document.getElementById('btn-launch-pt');
  const launchTerminalBtn = document.getElementById('btn-launch-pt-from-terminal');
  const statusIndicator = document.getElementById('pt-status');

  fetch('/api/status')
    .then(r => r.json())
    .then(data => {
      if (data.packetTracerFound) {
        statusIndicator.innerHTML = '<span class="status-dot"></span> Packet Tracer 9.0.1 Ready';
      } else {
        statusIndicator.innerHTML = '<span class="status-dot" style="background:#ef4444;box-shadow:none"></span> PT Not Detected';
      }
    })
    .catch(() => {
      statusIndicator.innerHTML = '<span class="status-dot"></span> Static Mode';
    });

  const handleLaunch = () => {
    showToast('Launching Cisco Packet Tracer 9.0.1...', 'info');
    fetch('/api/launch-packet-tracer', { method: 'POST' })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          showToast('Cisco Packet Tracer opened successfully!', 'success');
        } else {
          showToast(data.message || 'Unable to launch Packet Tracer automatically.', 'error');
        }
      })
      .catch(err => {
        showToast('Error connecting to backend: ' + err.message, 'error');
      });
  };

  if (launchBtn) launchBtn.addEventListener('click', handleLaunch);
  if (launchTerminalBtn) launchTerminalBtn.addEventListener('click', handleLaunch);
}

// Video Modal Player
function openVideoModal(videoId, title) {
  const modal = document.getElementById('video-modal');
  const iframe = document.getElementById('video-iframe');
  const titleEl = document.getElementById('video-modal-title');

  titleEl.innerHTML = `<i class="fa-brands fa-youtube text-danger"></i> ${title}`;
  iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
  modal.classList.add('active');
}

function closeVideoModal() {
  const modal = document.getElementById('video-modal');
  const iframe = document.getElementById('video-iframe');
  modal.classList.remove('active');
  iframe.src = '';
}

// In-App PDF Reader Modal
function openPdfModal() {
  const modal = document.getElementById('pdf-modal');
  const iframe = document.getElementById('pdf-iframe');
  iframe.src = '/CCNA_Novice_to_Pro_Study_Guide.pdf#toolbar=1&navpanes=1';
  modal.classList.add('active');
  showToast('Opened CCNA PDF Study Guide in Reader', 'info');
}

function closePdfModal() {
  const modal = document.getElementById('pdf-modal');
  const iframe = document.getElementById('pdf-iframe');
  modal.classList.remove('active');
  iframe.src = '';
}

// OSI Layer Explorer
const OSI_DATA = {
  7: {
    title: 'Layer 7: Application Layer',
    pdu: 'Data',
    analogy: 'The human user drafting an email or entering a URL.',
    protocols: 'HTTP, HTTPS, DNS, DHCP, SSH, Telnet, FTP, SNMP',
    desc: 'Directly interfaces with end-user software to initiate communication.'
  },
  6: {
    title: 'Layer 6: Presentation Layer',
    pdu: 'Data',
    analogy: 'The translator and security officer (SSL/TLS encryption, compression, formatting).',
    protocols: 'TLS, SSL, JPEG, ASCII, PNG, MIDI',
    desc: 'Translates syntax, handles data encryption/decryption, and data compression.'
  },
  5: {
    title: 'Layer 5: Session Layer',
    pdu: 'Data',
    analogy: 'Keeping a phone line connected and synchronized until both parties hang up.',
    protocols: 'NetBIOS, RPC, PPTP, SIP',
    desc: 'Establishes, maintains, and synchronizes conversations between applications.'
  },
  4: {
    title: 'Layer 4: Transport Layer',
    pdu: 'Segment (TCP) / Datagram (UDP)',
    analogy: 'Choosing Certified Mail with Signature (TCP) vs Regular Postcard (UDP). Adds Port numbers!',
    protocols: 'TCP (Port 80, 443, 22), UDP (Port 53, 67, 123)',
    desc: 'Provides end-to-end segmentation, port addressing, flow control, and reliability.'
  },
  3: {
    title: 'Layer 3: Network Layer',
    pdu: 'Packet',
    analogy: 'The Postal Truck / Airport Hub inspecting the postal zip code to navigate across cities.',
    protocols: 'IPv4, IPv6, ICMP, IPsec, OSPF, BGP, Routers',
    desc: 'Logical IP addressing, path determination, and packet routing across networks.'
  },
  2: {
    title: 'Layer 2: Data Link Layer',
    pdu: 'Frame',
    analogy: 'The Apartment Lobby Mailroom reading the apartment room number (MAC address).',
    protocols: 'Ethernet (802.3), Wi-Fi (802.11), 802.1Q VLANs, ARP, Switches',
    desc: 'Hardware MAC addressing, frame switching, and error detection (FCS/CRC).'
  },
  1: {
    title: 'Layer 1: Physical Layer',
    pdu: 'Bits (1s & 0s)',
    analogy: 'The physical paved asphalt road, copper wire, or radio frequencies.',
    protocols: 'Cat6 RJ45, Single/Multi-mode Fiber, 2.4/5GHz Radio Waves, Hubs',
    desc: 'Transmits raw electrical, optical, or radio pulses over physical media.'
  }
};

function initOSIExplorer() {
  const layers = document.querySelectorAll('.osi-layer');
  layers.forEach(layer => {
    layer.addEventListener('click', () => {
      layers.forEach(l => l.classList.remove('active'));
      layer.classList.add('active');

      const layerNum = layer.getAttribute('data-layer');
      const data = OSI_DATA[layerNum];

      document.getElementById('osi-detail-title').innerText = data.title;
      document.getElementById('osi-detail-pdu').innerText = data.pdu;
      document.getElementById('osi-detail-analogy').innerText = data.analogy;
      document.getElementById('osi-detail-protocols').innerText = data.protocols;
      document.getElementById('osi-detail-desc').innerText = data.desc;
    });
  });
}

// Subnet Calculator Engine
function initSubnetCalculator() {
  const btn = document.getElementById('btn-calc-subnet');
  
  const calculate = () => {
    const ipStr = document.getElementById('subnet-ip').value.trim();
    const cidr = parseInt(document.getElementById('subnet-cidr').value, 10);

    const parts = ipStr.split('.').map(Number);
    if (parts.length !== 4 || parts.some(p => isNaN(p) || p < 0 || p > 255)) {
      showToast('Please enter a valid IPv4 address (e.g. 192.168.1.50)', 'error');
      return;
    }

    const ipNum = ((parts[0] << 24) >>> 0) + (parts[1] << 16) + (parts[2] << 8) + parts[3];
    const maskNum = cidr === 0 ? 0 : (((0xFFFFFFFF << (32 - cidr)) >>> 0) & 0xFFFFFFFF);
    const netNum = (ipNum & maskNum) >>> 0;
    const wildcardNum = (~maskNum) >>> 0;
    const bcastNum = (netNum | wildcardNum) >>> 0;

    const toIp = num => [
      (num >>> 24) & 255,
      (num >>> 16) & 255,
      (num >>> 8) & 255,
      num & 255
    ].join('.');

    const totalHosts = Math.pow(2, 32 - cidr);
    const usableHosts = cidr >= 31 ? (cidr === 31 ? 2 : 1) : totalHosts - 2;

    const firstHost = cidr >= 31 ? toIp(netNum) : toIp(netNum + 1);
    const lastHost = cidr >= 31 ? toIp(bcastNum) : toIp(bcastNum - 1);

    document.getElementById('res-net-id').innerText = `${toIp(netNum)} /${cidr}`;
    document.getElementById('res-bcast').innerText = toIp(bcastNum);
    document.getElementById('res-first-host').innerText = firstHost;
    document.getElementById('res-last-host').innerText = lastHost;
    document.getElementById('res-usable').innerText = `${usableHosts} usable IP(s)`;
    document.getElementById('res-wildcard').innerText = toIp(wildcardNum);

    showToast(`Calculated Subnet for /${cidr}`, 'success');
  };

  btn.addEventListener('click', calculate);
}

// Module 3: Longest Prefix Match Simulator
function initRoutingSimulator() {
  const btn = document.getElementById('btn-test-route');
  const input = document.getElementById('route-test-ip');
  const resultText = document.getElementById('route-decision-text');

  btn.addEventListener('click', () => {
    const ip = input.value.trim();
    document.querySelectorAll('.route-item').forEach(el => el.classList.remove('matched'));

    if (ip.startsWith('10.1.5.')) {
      document.getElementById('route-3').classList.add('matched');
      resultText.innerHTML = `✅ <strong>Matched: 10.1.5.0/24</strong> via 192.168.3.1 (Gig0/2).<br><em>Why?</em> /24 is more specific (Longest Prefix Match) than /16 or /8!`;
    } else if (ip.startsWith('10.1.')) {
      document.getElementById('route-2').classList.add('matched');
      resultText.innerHTML = `✅ <strong>Matched: 10.1.0.0/16</strong> via 192.168.2.1 (Gig0/1).<br><em>Why?</em> /16 is the most specific match available in the table.`;
    } else if (ip.startsWith('10.')) {
      document.getElementById('route-1').classList.add('matched');
      resultText.innerHTML = `✅ <strong>Matched: 10.0.0.0/8</strong> via 192.168.1.1 (Gig0/0).`;
    } else {
      document.getElementById('route-4').classList.add('matched');
      resultText.innerHTML = `✅ <strong>Matched: 0.0.0.0/0 (Default Gateway)</strong> via 203.0.113.1.<br><em>Why?</em> No specific route matched, falling back to Gateway of Last Resort.`;
    }
    showToast('Routing Table Lookup Complete', 'success');
  });
}

// Module 4: DHCP DORA Animation
function initDORAAnimation() {
  const btn = document.getElementById('btn-animate-dora');
  const steps = ['dora-1', 'dora-2', 'dora-3', 'dora-4'];

  btn.addEventListener('click', () => {
    steps.forEach(s => document.getElementById(s).classList.remove('active'));
    let i = 0;
    btn.disabled = true;

    const interval = setInterval(() => {
      if (i > 0) document.getElementById(steps[i - 1]).classList.remove('active');
      if (i < steps.length) {
        document.getElementById(steps[i]).classList.add('active');
        i++;
      } else {
        clearInterval(interval);
        btn.disabled = false;
        showToast('DHCP DORA 4-way handshake completed!', 'success');
      }
    }, 900);
  });
}

// Module 5: ACL Tester
function initACLTester() {
  const btn = document.getElementById('btn-test-acl');
  const srcInput = document.getElementById('acl-src-ip');
  const portSelect = document.getElementById('acl-dst-port');
  const banner = document.getElementById('acl-eval-result');

  btn.addEventListener('click', () => {
    const src = srcInput.value.trim();
    const port = portSelect.value;
    banner.style.display = 'block';

    if (src.startsWith('192.168.1.') && (port === '80' || port === '443')) {
      banner.className = 'acl-result-banner permit';
      banner.innerHTML = `<i class="fa-solid fa-circle-check"></i> <strong>PERMITTED</strong> (Matched Rule 10/20: Web Traffic from 192.168.1.0/24 allowed)`;
      showToast('Packet Permitted', 'success');
    } else if (port === '22') {
      banner.className = 'acl-result-banner deny';
      banner.innerHTML = `<i class="fa-solid fa-circle-xmark"></i> <strong>DENIED / DROPPED</strong> (Matched Rule 30: SSH is explicitly blocked)`;
      showToast('Packet Denied', 'error');
    } else {
      banner.className = 'acl-result-banner permit';
      banner.innerHTML = `<i class="fa-solid fa-circle-check"></i> <strong>PERMITTED</strong> (Matched Rule 40: permit ip any any)`;
    }
  });
}

// Module 6: REST API Inspector
function initAPIInspector() {
  const btn = document.getElementById('btn-fetch-mock-api');
  const pre = document.getElementById('api-json-output');

  btn.addEventListener('click', () => {
    pre.innerText = 'Connecting to Cisco DNA Center Controller...';
    setTimeout(() => {
      pre.innerText = JSON.stringify({
        response: [
          {
            hostname: "SW-CORE-01",
            platformId: "C9300-48P",
            softwareVersion: "17.06.01",
            managementIpAddress: "192.168.1.2",
            reachabilityStatus: "Reachable",
            overallHealth: 99,
            interfaces: ["GigabitEthernet1/0/1", "TenGigabitEthernet1/1/1"],
            lastSyncTime: new Date().toISOString()
          }
        ],
        version: "1.0"
      }, null, 2);
      showToast('Received REST API JSON Response (HTTP 200)', 'success');
    }, 600);
  });
}

// Search Filter
function initSearchFilter() {
  const searchInput = document.getElementById('topic-search');
  searchInput.addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase().trim();
    if (!q) return;

    const sections = document.querySelectorAll('.section-card');
    sections.forEach(sec => {
      if (sec.innerText.toLowerCase().includes(q)) {
        sec.style.display = 'block';
      }
    });
  });

  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const q = searchInput.value.toLowerCase().trim();
      const sections = document.querySelectorAll('.section-card');
      for (const sec of sections) {
        if (sec.innerText.toLowerCase().includes(q)) {
          sec.scrollIntoView({ behavior: 'smooth' });
          showToast(`Jumped to: ${sec.querySelector('h2').innerText}`, 'info');
          break;
        }
      }
    }
  });
}

// Cisco IOS CLI Simulator
function initTerminalSimulator() {
  const input = document.getElementById('cli-input');
  const output = document.getElementById('cli-output');
  const promptEl = document.getElementById('cli-prompt');
  const clearBtn = document.getElementById('btn-clear-cli');

  let mode = 'user';
  let hostname = 'Switch';
  let createdVlans = { 1: 'default' };

  const updatePrompt = () => {
    if (mode === 'user') promptEl.innerText = `${hostname}>`;
    else if (mode === 'priv') promptEl.innerText = `${hostname}#`;
    else if (mode === 'config') promptEl.innerText = `${hostname}(config)#`;
    else if (mode === 'config-vlan') promptEl.innerText = `${hostname}(config-vlan)#`;
  };

  const printLine = (text, className = '') => {
    const div = document.createElement('div');
    div.className = `terminal-line ${className}`;
    div.innerText = text;
    output.appendChild(div);
    output.scrollTop = output.scrollHeight;
  };

  clearBtn.addEventListener('click', () => {
    output.innerHTML = '';
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const rawCmd = input.value.trim();
      input.value = '';
      if (!rawCmd) return;

      printLine(`${promptEl.innerText} ${rawCmd}`, 'cli-cmd-echo');
      const cmd = rawCmd.toLowerCase();

      if (cmd === 'help' || cmd === '?') {
        printLine('Available Simulator Commands:');
        printLine('  enable                    - Enter privileged EXEC mode');
        printLine('  disable                   - Return to user EXEC mode');
        printLine('  configure terminal (conf t)- Enter global configuration mode');
        printLine('  hostname <name>           - Change switch hostname');
        printLine('  vlan <id>                 - Create or edit a VLAN (e.g. vlan 10)');
        printLine('  name <vlan-name>          - Name current VLAN');
        printLine('  show ip int brief         - Display IP status of interfaces');
        printLine('  show vlan brief           - List configured VLANs');
        printLine('  show mac address-table    - Display Layer 2 CAM table');
        printLine('  copy run start            - Save running configuration to NVRAM');
        printLine('  exit / end                - Exit current configuration level');
        printLine('  ping <ip>                 - Test ICMP echo connectivity');
        return;
      }

      if (cmd === 'enable' || cmd === 'en') {
        mode = 'priv';
        updatePrompt();
        printLine('Switched to Privileged EXEC mode (Enable mode).');
        return;
      }
      if (cmd === 'disable') {
        mode = 'user';
        updatePrompt();
        return;
      }
      if (cmd === 'configure terminal' || cmd === 'conf t') {
        if (mode !== 'priv') {
          printLine('% Invalid command in user mode. Type "enable" first.', 'cli-error');
        } else {
          mode = 'config';
          updatePrompt();
          printLine('Enter configuration commands, one per line. End with CNTL/Z or exit.');
        }
        return;
      }
      if (cmd === 'exit') {
        if (mode === 'config-vlan') mode = 'config';
        else if (mode === 'config') mode = 'priv';
        else if (mode === 'priv') mode = 'user';
        updatePrompt();
        return;
      }

      if (mode === 'config' || mode === 'config-vlan') {
        if (cmd.startsWith('hostname ')) {
          hostname = rawCmd.split(' ')[1].trim();
          updatePrompt();
          printLine(`Hostname updated to ${hostname}`, 'cli-success');
          return;
        }
        if (cmd.startsWith('vlan ')) {
          const vlanId = rawCmd.split(' ')[1].trim();
          createdVlans[vlanId] = `VLAN${vlanId.padStart(4, '0')}`;
          mode = 'config-vlan';
          updatePrompt();
          printLine(`Created VLAN ${vlanId}`, 'cli-success');
          return;
        }
        if (cmd.startsWith('name ') && mode === 'config-vlan') {
          const vlanName = rawCmd.split(' ')[1].trim();
          printLine(`VLAN named: ${vlanName}`, 'cli-success');
          return;
        }
      }

      if (cmd === 'show ip int brief' || cmd === 'sh ip int br' || cmd === 'do show ip int brief') {
        printLine('Interface              IP-Address      OK? Method Status                Protocol');
        printLine('FastEthernet0/1        unassigned      YES unset  up                    up');
        printLine('FastEthernet0/2        unassigned      YES unset  up                    up');
        printLine('GigabitEthernet0/1     unassigned      YES unset  up                    up');
        printLine('Vlan1                  192.168.1.2     YES manual up                    up', 'cli-success');
        return;
      }

      if (cmd === 'show vlan brief' || cmd === 'sh vlan br' || cmd === 'do show vlan brief') {
        printLine('VLAN Name                             Status    Ports');
        printLine('---- -------------------------------- --------- -------------------------------');
        for (const [id, name] of Object.entries(createdVlans)) {
          printLine(`${id.padEnd(4)} ${name.padEnd(32)} active    Fa0/1, Fa0/2, Gi0/1`);
        }
        return;
      }

      if (cmd === 'show mac address-table' || cmd === 'sh mac address-table') {
        printLine('          Mac Address Table');
        printLine('-------------------------------------------');
        printLine('Vlan    Mac Address       Type        Ports');
        printLine('----    -----------       --------    -----');
        printLine('   1    0001.6422.a351    DYNAMIC     Fa0/1');
        printLine('   1    00e0.f718.bc89    DYNAMIC     Fa0/2');
        return;
      }

      if (cmd === 'copy run start' || cmd === 'write' || cmd === 'copy running-config startup-config') {
        printLine('Building configuration...');
        printLine('[OK] Configuration successfully saved to NVRAM!', 'cli-success');
        return;
      }

      if (cmd.startsWith('ping ')) {
        const dest = rawCmd.split(' ')[1];
        printLine(`Sending 5, 100-byte ICMP Echos to ${dest}:`);
        printLine('!!!!!', 'cli-success');
        printLine('Success rate is 100 percent (5/5), round-trip min/avg/max = 1/2/4 ms');
        return;
      }

      printLine(`% Unknown command: "${rawCmd}". Type "help" for a list of commands.`, 'cli-error');
    }
  });
}

// 5-Question CCNA Practice Quiz Engine
const QUIZ_QUESTIONS = [
  {
    q: "Which OSI model layer is responsible for translating data formats, character encoding, and SSL/TLS encryption?",
    options: [
      "Layer 4 - Transport",
      "Layer 5 - Session",
      "Layer 6 - Presentation",
      "Layer 7 - Application"
    ],
    correct: 2,
    explanation: "Layer 6 (Presentation) handles syntax formatting, data compression, and cryptographic encryption (SSL/TLS)."
  },
  {
    q: "A network engineer wants to configure a point-to-point link between two Cisco routers. Which subnet mask provides exactly 2 usable host addresses?",
    options: [
      "/24 (255.255.255.0)",
      "/28 (255.255.255.240)",
      "/30 (255.255.255.252)",
      "/32 (255.255.255.255)"
    ],
    correct: 2,
    explanation: "A /30 prefix provides 4 total IPs: 1 Network ID, 2 Usable Host IPs, and 1 Broadcast ID."
  },
  {
    q: "What is the default Administrative Distance (AD) of an OSPF internal routing protocol route in Cisco IOS?",
    options: [
      "90",
      "110",
      "120",
      "1"
    ],
    correct: 1,
    explanation: "The default Administrative Distance of OSPF is 110. (Connected=0, Static=1, EIGRP=90, OSPF=110, RIP=120)."
  },
  {
    q: "In DHCP configuration, what are the four sequential messages exchanged between the client and the DHCP server?",
    options: [
      "Hello, Offer, Accept, Done",
      "Discover, Offer, Request, Acknowledgment (DORA)",
      "Syn, Syn-Ack, Ack, Fin",
      "Query, Response, Lease, Confirm"
    ],
    correct: 1,
    explanation: "DHCP follows the DORA sequence: Discover (broadcast), Offer (unicast/broadcast), Request (broadcast), Acknowledge (unicast/broadcast)."
  },
  {
    q: "Which HTTP method is typically used in Cisco REST APIs to retrieve device configuration without modifying state?",
    options: [
      "POST",
      "PUT",
      "GET",
      "DELETE"
    ],
    correct: 2,
    explanation: "GET requests are read-only and idempotent, used in REST APIs to retrieve resources and system state."
  }
];

function initQuizEngine() {
  const container = document.getElementById('quiz-container');
  const scoreBadge = document.getElementById('quiz-score-badge');
  let score = 0;

  container.innerHTML = '';

  QUIZ_QUESTIONS.forEach((item, qIdx) => {
    const card = document.createElement('div');
    card.className = 'quiz-item';

    const title = document.createElement('div');
    title.className = 'quiz-q-title';
    title.innerText = `Q${qIdx + 1}: ${item.q}`;
    card.appendChild(title);

    const feedback = document.createElement('div');
    feedback.className = 'quiz-feedback';

    item.options.forEach((opt, optIdx) => {
      const btn = document.createElement('button');
      btn.className = 'quiz-choice-btn';
      btn.innerText = opt;

      btn.addEventListener('click', () => {
        const allBtns = card.querySelectorAll('.quiz-choice-btn');
        allBtns.forEach(b => b.disabled = true);

        if (optIdx === item.correct) {
          btn.classList.add('correct');
          score++;
          scoreBadge.innerText = `Score: ${score}/${QUIZ_QUESTIONS.length}`;
          feedback.innerHTML = `<strong>✅ Correct!</strong> ${item.explanation}`;
          feedback.style.display = 'block';
          showToast('Correct answer!', 'success');
        } else {
          btn.classList.add('incorrect');
          allBtns[item.correct].classList.add('correct');
          feedback.innerHTML = `<strong>❌ Incorrect.</strong> ${item.explanation}`;
          feedback.style.display = 'block';
        }
      });

      card.appendChild(btn);
    });

    card.appendChild(feedback);
    container.appendChild(card);
  });
}

// Progress Checklist
function initProgressTracker() {
  const checkboxes = document.querySelectorAll('.task-checkbox');
  const progressPercent = document.getElementById('progress-percent');
  const progressBarFill = document.querySelector('.progress-bar-fill');

  const updateProgress = () => {
    const total = checkboxes.length;
    const checked = document.querySelectorAll('.task-checkbox:checked').length;
    const pct = Math.round((checked / total) * 100);

    progressPercent.innerText = `${pct}%`;
    progressBarFill.style.width = `${pct}%`;
  };

  checkboxes.forEach(cb => {
    cb.addEventListener('change', updateProgress);
  });
  updateProgress();
}
