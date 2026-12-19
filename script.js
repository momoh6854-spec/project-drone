/* =====================================================
   DRONES: HOW DO THEY WORK?  - presentation engine
   Part 1: drawing helpers + animated "video" scenes
   ===================================================== */
const W = 640,
  H = 360;
let T = 0;
const ctl = { manual: false, step: 0, t0: 0 };
let stepSet = null;
const META = {
  name: "mohamed sid",
  className: "B1",
  date: "2026/12/1",
};


const txt = (
  g,
  s,
  x,
  y,
  size = 14,
  color = "#e8eefc",
  al = "left",
  w = "600",
) => {
  g.font = `${w} ${size}px system-ui,Arial`;
  g.fillStyle = color;
  g.textAlign = al;
  g.fillText(s, x, y);
};
const rr = (g, x, y, w, h, r) => {
  g.beginPath();
  g.roundRect(x, y, w, h, r);
};
const arrow = (g, x1, y1, x2, y2, c) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  g.strokeStyle = g.fillStyle = c;
  g.lineWidth = 5;
  g.lineCap = "round";
  g.beginPath();
  g.moveTo(x1, y1);
  g.lineTo(x2, y2);
  g.stroke();
  g.beginPath();
  g.moveTo(x2, y2);
  g.lineTo(x2 - 14 * Math.cos(a - 0.5), y2 - 14 * Math.sin(a - 0.5));
  g.lineTo(x2 - 14 * Math.cos(a + 0.5), y2 - 14 * Math.sin(a + 0.5));
  g.fill();
};
const cap = (g, s) => {
  g.fillStyle = "#000a";
  rr(g, 16, H - 46, W - 32, 32, 16);
  g.fill();
  txt(g, s, W / 2, H - 25, 15, "#fff", "center", "700");
};

function sky(g, speed = 1) {
  const gr = g.createLinearGradient(0, 0, 0, H);
  gr.addColorStop(0, "#0ea5e9");
  gr.addColorStop(1, "#bae6fd");
  g.fillStyle = gr;
  g.fillRect(0, 0, W, H);
  g.fillStyle = "rgba(255,255,255,.85)";
  [
    [60, 60, 40],
    [300, 40, 50],
    [520, 90, 34],
  ].forEach((c) => {
    const x = ((c[0] + T * 14 * speed * (c[2] / 40)) % 800) - 80;
    g.beginPath();
    g.arc(x, c[1], c[2] / 2, 0, 7);
    g.arc(x + c[2] / 2, c[1] + 4, c[2] / 2.6, 0, 7);
    g.arc(x - c[2] / 2, c[1] + 6, c[2] / 3, 0, 7);
    g.fill();
  });
  g.fillStyle = "#166534";
  g.fillRect(0, 312, W, 48);
  g.fillStyle = "#334155";
  g.fillRect(250, 308, 140, 6);
}

function drone(g, x, y, s = 1, tilt = 0, spin = 1, o = {}) {
  g.save();
  g.translate(x, y);
  g.rotate(tilt);
  g.scale(s, s);
  g.strokeStyle = "#cbd5e1";
  g.lineWidth = 5;
  g.lineCap = "round";
  g.beginPath();
  g.moveTo(-50, 0);
  g.lineTo(50, 0);
  g.stroke();
  g.fillStyle = "#1e293b";
  g.strokeStyle = "#38bdf8";
  g.lineWidth = 2.5;
  rr(g, -20, -13, 40, 26, 7);
  g.fill();
  g.stroke();
  g.fillStyle = o.cam || "#38bdf8";
  g.beginPath();
  g.arc(0, 15, 6, 0, 7);
  g.fill();
  [-50, 50].forEach((px) => {
    g.fillStyle = "#475569";
    g.fillRect(px - 4, -14, 8, 14);
    const w = spin ? 4 + Math.abs(Math.sin(T * 45 + px)) * 30 * spin : 30;
    g.fillStyle = "rgba(226,232,240,.85)";
    g.fillRect(px - w, -18, w * 2, 3);
  });
  g.restore();
}

const remote = (g, x, y) => {
  g.fillStyle = "#334155";
  g.strokeStyle = "#94a3b8";
  g.lineWidth = 2;
  rr(g, x - 28, y - 14, 56, 28, 8);
  g.fill();
  g.stroke();
  g.fillStyle = "#38bdf8";
  g.beginPath();
  g.arc(x - 12, y, 6, 0, 7);
  g.arc(x + 12, y, 6, 0, 7);
  g.fill();
  g.strokeStyle = "#94a3b8";
  g.beginPath();
  g.moveTo(x, y - 14);
  g.lineTo(x, y - 28);
  g.stroke();
};

const STEPS = [
  "Power and initialization",
  "Receiving commands",
  "Processing information",
  "Motors and propellers spin",
  "Stabilization and navigation",
  "Camera and data transmission",
  "Landing and shutdown",
];

const SC = {
  overview(g, t) {
    sky(g);
    [
      [0, 90, 1.1, 40],
      [220, 140, 0.8, 70],
      [420, 70, 0.9, 100],
    ].forEach((d, i) => {
      const x = ((d[0] + t * 45 * d[2]) % 760) - 60,
        y = d[1] + Math.sin(t * 1.3 + i * 2) * 20;
      drone(g, x, y, d[2], Math.sin(t + i) * 0.1);
    });
    cap(g, "Drones fly with 4 propellers, sensors and a flight controller");
  },
  anatomy(g, t) {
    const i = ctl.manual ? ctl.step : Math.floor(t / 2.2) % 7;
    g.fillStyle = "#0f182b";
    g.fillRect(0, 0, W, H);
    for (let k = 0; k < 40; k++) {
      g.fillStyle = "#16233f";
      g.fillRect((k * 97) % W, (k * 53) % H, 2, 2);
    }
    drone(g, 320, 170 + Math.sin(t * 2) * 4, 2.3, 0, 1);
    const P = [
      ["Battery", [300, 165], 30, 70, 0],
      ["Motors", [206, 160], 30, 140, 0],
      ["Propellers", [206, 128], 30, 210, 0],
      ["Flight controller", [335, 163], 450, 70, 1],
      ["Sensors", [345, 175], 450, 140, 1],
      ["GPS", [322, 152], 450, 210, 1],
      ["Camera", [320, 205], 450, 280, 1],
    ];
    P.forEach((p, k) => {
      const on = k === i,
        lx = p[4] ? p[2] : p[2] + 130;
      if (on) {
        g.strokeStyle = "#f59e0b";
        g.lineWidth = 2.5;
        g.beginPath();
        g.moveTo(lx, p[3] - 6);
        g.lineTo(p[1][0], p[1][1]);
        g.stroke();
        g.fillStyle = "#f59e0b";
        g.beginPath();
        g.arc(p[1][0], p[1][1], 6 + Math.sin(t * 9) * 2, 0, 7);
        g.fill();
      }
      g.fillStyle = on ? "#f59e0b" : "#1c2a49";
      rr(g, p[2], p[3] - 24, 160, 34, 17);
      g.fill();
      txt(
        g,
        p[0],
        p[2] + 80,
        p[3] - 2,
        15,
        on ? "#04121f" : "#9fb0d0",
        "center",
        "700",
      );
    });
    return i;
  },
  steps(g, t) {
    const i = ctl.manual ? ctl.step : Math.floor(t / 3) % 7,
      el = t - ctl.t0,
      u = ctl.manual
        ? i === 3 || i === 6
          ? Math.min(el / 3, 1)
          : (el % 3) / 3
        : (t % 3) / 3;
    sky(g);
    remote(g, 90, 296);
    let x = 320,
      y = 290,
      tilt = 0,
      spin = 0;
    if (i === 3) {
      y = 290 - u * 110;
      spin = 1;
    }
    if (i === 4) {
      y = 180;
      x = 200 + u * 240;
      tilt = 0.12;
      spin = 1;
    }
    if (i === 5) {
      y = 180 + Math.sin(t * 2) * 4;
      x = 320;
      spin = 1;
    }
    if (i === 6) {
      y = 180 + u * 110;
      spin = 1 - u * 0.8;
    }
    if (i === 5) {
      g.fillStyle = "rgba(250,204,21,.25)";
      g.beginPath();
      g.moveTo(x, y + 15);
      g.lineTo(x - 70, 312);
      g.lineTo(x + 70, 312);
      g.fill();
    }
    drone(g, x, y, 1.3, tilt, spin);
    if (i === 0) {
      g.globalAlpha = 0.5 + 0.5 * Math.sin(t * 6);
      g.fillStyle = "#22c55e";
      rr(g, 295, 215, 50, 26, 5);
      g.fill();
      g.fillRect(345, 222, 5, 12);
      g.globalAlpha = 1;
      txt(g, "⚡", 320, 235, 18, "#04121f", "center");
    }
    if (i === 1)
      for (let k = 0; k < 3; k++) {
        const r = (u * 120 + k * 40) % 120;
        g.strokeStyle = `rgba(56,189,248,${1 - r / 120})`;
        g.lineWidth = 3;
        g.beginPath();
        g.arc(110, 285, r + 10, -0.5, 0.5);
        g.stroke();
      }
    if (i === 2) {
      g.fillStyle = "#38bdf8";
      g.globalAlpha = 0.6 + 0.4 * Math.sin(t * 8);
      rr(g, 300, 210, 40, 30, 5);
      g.fill();
      g.globalAlpha = 1;
      txt(g, "CPU", 320, 231, 13, "#04121f", "center", "800");
      for (let k = 0; k < 4; k++) {
        g.fillStyle = "#f59e0b";
        g.beginPath();
        g.arc(
          120 + ((u + k / 4) % 1) * 180,
          290 - ((u + k / 4) % 1) * 60,
          4,
          0,
          7,
        );
        g.fill();
      }
    }
    if (i === 4) {
      g.setLineDash([6, 6]);
      g.strokeStyle = "#fff";
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(200, 180);
      g.lineTo(440, 180);
      g.stroke();
      g.setLineDash([]);
      g.fillStyle = "#ef4444";
      g.beginPath();
      g.arc(440, 180, 8, 0, 7);
      g.fill();
      txt(g, "GPS", 440, 160, 13, "#fff", "center", "800");
    }
    if (i === 5) {
      if (Math.sin(t * 5) > 0) {
        g.fillStyle = "#ef4444";
        g.beginPath();
        g.arc(520, 40, 7, 0, 7);
        g.fill();
      }
      txt(g, "REC", 534, 46, 15, "#fff");
      for (let k = 0; k < 4; k++) {
        const p = (u + k / 4) % 1;
        g.fillStyle = "#f59e0b";
        g.beginPath();
        g.arc(320 - p * 210, 190 + p * 100, 4, 0, 7);
        g.fill();
      }
    }
    cap(g, `Step ${i + 1}/7 · ${STEPS[i]}`);
    return i;
  },
  forces(g, t) {
    const ph = ctl.manual ? ctl.step : Math.floor((t % 16) / 4),
      u = ctl.manual ? Math.min((t - ctl.t0) / 4, 1) : (t % 4) / 4;
    sky(g, ph === 3 ? 6 : 1);
    const cfg = [
      [80, 40, 0, 0, 250 - u * 100, 0],
      [55, 55, 0, 0, 150, 0],
      [28, 62, 0, 0, 150 + u * 100, 0],
      [55, 55, 75, 35, 150, 0.16],
    ][ph];
    const [L, G, Th, D, y, tilt] = cfg,
      x = 320;
    drone(g, x, y, 1.4, tilt, 1);
    arrow(g, x, y - 28, x, y - 28 - L, "#0369a1");
    arrow(g, x, y + 28, x, y + 28 + G, "#dc2626");
    txt(g, "Lift", x + 10, y - 34 - L, 14, "#0c4a6e", "left", "800");
    txt(g, "Gravity", x + 10, y + 38 + G, 14, "#7f1d1d", "left", "800");
    if (Th) {
      arrow(g, x + 70, y, x + 70 + Th, y, "#15803d");
      txt(g, "Thrust", x + 80, y - 10, 14, "#14532d", "left", "800");
    }
    if (D) {
      arrow(g, x - 70, y, x - 70 - D, y, "#b45309");
      txt(g, "Drag", x - 130, y - 10, 14, "#78350f", "left", "800");
    }
    cap(
      g,
      [
        "Takeoff: lift is stronger than gravity",
        "Hover: lift equals gravity",
        "Descent: lift is weaker than gravity",
        "Forward: thrust is stronger than drag",
      ][ph],
    );
  },
  ipo(g, t) {
    const i = ctl.manual ? ctl.step : Math.floor(t / 2.5) % 3;
    g.fillStyle = "#0f182b";
    g.fillRect(0, 0, W, H);
    const B = [
      ["INPUT", "Pilot, battery, sensors", 30],
      ["PROCESS", "Flight controller", 245],
      ["OUTPUT", "Flight, photos, video", 460],
    ];
    B.forEach((b, k) => {
      g.fillStyle = k === i ? "#f59e0b" : "#1c2a49";
      rr(g, b[2], 100, 150, 120, 16);
      g.fill();
      txt(
        g,
        b[0],
        b[2] + 75,
        135,
        20,
        k === i ? "#04121f" : "#38bdf8",
        "center",
        "800",
      );
      txt(
        g,
        b[1],
        b[2] + 75,
        165,
        13,
        k === i ? "#04121f" : "#9fb0d0",
        "center",
      );
    });
    for (let k = 0; k < 6; k++) {
      const x = 180 + ((t * 70 + k * 80) % 480);
      if (x > 180 && x < 460) {
        g.fillStyle = "#38bdf8";
        g.beginPath();
        g.arc(x, 160, 5, 0, 7);
        g.fill();
      }
    }
    arrow(g, 182, 160, 242, 160, "#38bdf8");
    arrow(g, 397, 160, 457, 160, "#38bdf8");
    drone(g, 535 + Math.sin(t * 2) * 12, 200, 0.55, Math.sin(t * 2) * 0.12, 1);
    txt(
      g,
      "Joystick forward  →  motors speed up  →  drone moves forward",
      W / 2,
      300,
      15,
      "#9fb0d0",
      "center",
      "700",
    );
    return i;
  },
  safety(g, t) {
    const ph = ctl.manual ? ctl.step : Math.floor(t / 4) % 5,
      u = ctl.manual ? Math.min((t - ctl.t0) / 4, 1) : (t % 4) / 4;
    sky(g);
    g.fillStyle = "#f59e0b";
    g.fillRect(60, 306, 80, 6);
    txt(g, "HOME", 100, 300, 13, "#fff", "center", "800");
    let x = 320,
      y = 150,
      tilt = 0;
    const info = [
      "Low battery → return home",
      "Connection lost → return home",
      "Strong wind → stay stable, land safely",
      "GPS problem → manual flight",
      "Automatic landing → safe on the ground",
    ];
    if (ph === 0) {
      x = 420 - u * 300;
      g.globalAlpha = Math.sin(t * 8) > 0 ? 1 : 0.3;
      g.fillStyle = "#ef4444";
      rr(g, x - 20, y - 50, 40, 20, 4);
      g.fill();
      g.globalAlpha = 1;
      txt(g, "5%", x, y - 35, 12, "#fff", "center", "800");
    }
    if (ph === 1) {
      x = 420 - u * 300;
      remote(g, 570, 300);
      g.strokeStyle = "#ef4444";
      g.lineWidth = 3;
      g.setLineDash([5, 6]);
      g.beginPath();
      g.arc(570, 290, 50, 3.6, 4.6);
      g.stroke();
      g.setLineDash([]);
      txt(g, "✕", 530, 250, 30, "#ef4444", "center", "800");
    }
    if (ph === 2) {
      x = 320 + Math.sin(t * 7) * 12;
      y = 150 + Math.cos(t * 5) * 8;
      tilt = -0.25;
      g.strokeStyle = "rgba(255,255,255,.8)";
      g.lineWidth = 3;
      for (let k = 0; k < 6; k++) {
        const wx = 640 - ((t * 400 + k * 130) % 760),
          wy = 70 + k * 38;
        g.beginPath();
        g.moveTo(wx, wy);
        g.lineTo(wx + 60, wy);
        g.stroke();
      }
    }
    if (ph === 3) {
      x = 320 + Math.sin(t * 2) * 70;
      txt(g, "🛰️", 520, 70, 36, "#fff", "center");
      txt(g, "✕", 520, 70, 40, "#ef4444", "center", "800");
    }
    if (ph === 4) {
      x = 100;
      y = 150 + u * 135;
      if (u > 0.75) txt(g, "✔", 160, 270, 40, "#22c55e", "left", "800");
    }
    drone(g, x, y, 1.1, tilt, ph === 4 && u > 0.9 ? 0.2 : 1);
    cap(g, info[ph]);
    return ph;
  },
};

/* =====================================================
   Part 2: slide content
   ===================================================== */
const mk = (id, ...t) => t.map((x) => x).join("");
const defs = `<defs><marker id="ar" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M0 0L9 4.5L0 9z" fill="#9fb0d0"/></marker></defs>`;
const bx = (x, y, w, h, t, c = "#38bdf8") =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#0f182b" stroke="${c}" stroke-width="2"/><text x="${x + w / 2}" y="${y + h / 2 + 5}" text-anchor="middle" fill="#e8eefc" font-size="13" font-weight="600">${t}</text>`;
const ln = (a, b, c, d) =>
  `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#9fb0d0" stroke-width="2" marker-end="url(#ar)"/>`;

const blockSVG = `<svg viewBox="0 0 420 250">${defs}${bx(10, 20, 100, 40, "Battery", "#22c55e")}${bx(10, 105, 100, 40, "Remote", "#f59e0b")}${bx(10, 190, 100, 40, "Sensors + GPS")}
${bx(160, 85, 110, 80, "Flight controller", "#f59e0b")}${bx(310, 20, 100, 40, "Motors")}${bx(310, 95, 100, 40, "Propellers")}${bx(310, 190, 100, 40, "Camera")}
${ln(110, 40, 160, 105)}${ln(110, 125, 160, 125)}${ln(110, 210, 160, 150)}${ln(270, 105, 310, 45)}${ln(360, 60, 360, 95)}${ln(270, 150, 310, 205)}</svg>`;
const forcesSVG = `<svg viewBox="0 0 300 250"><rect x="110" y="105" width="80" height="40" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/><path d="M60 105h180" stroke="#cbd5e1" stroke-width="6"/>
<g stroke-width="6" stroke-linecap="round" fill="none"><path d="M150 95V25M135 43l15-18 15 18" stroke="#38bdf8"/><path d="M150 155v70M135 207l15 18 15-18" stroke="#ef4444"/><path d="M200 125h70M252 110l18 15-18 15" stroke="#22c55e"/><path d="M100 125H30M48 110l-18 15 18 15" stroke="#f59e0b"/></g>
<g font-size="15" fill="#e8eefc" font-weight="700"><text x="160" y="35">Lift</text><text x="160" y="220">Gravity</text><text x="205" y="112">Thrust</text><text x="38" y="112">Drag</text></g></svg>`;
const flowSVG = `<svg viewBox="0 0 420 250">${defs}${bx(10, 100, 100, 50, "Problem detected", "#ef4444")}${bx(150, 100, 100, 50, "Warning to pilot", "#f59e0b")}${bx(290, 25, 120, 45, "Return home")}${bx(290, 180, 120, 45, "Automatic landing", "#22c55e")}
${ln(110, 125, 150, 125)}${ln(250, 115, 290, 55)}${ln(250, 135, 290, 200)}<text x="350" y="125" text-anchor="middle" fill="#9fb0d0" font-size="12">Safe flight is</text><text x="350" y="141" text-anchor="middle" fill="#9fb0d0" font-size="12">always the goal</text></svg>`;

const V = (c) =>
  `<svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">${c}</svg>`;
const PIC = {
  battery: V(
    `<rect x="12" y="22" width="86" height="48" rx="8" fill="#2563eb"/><rect x="12" y="22" width="86" height="14" rx="7" fill="#60a5fa" opacity=".6"/><rect x="98" y="38" width="12" height="16" rx="3" fill="#facc15"/><rect x="24" y="42" width="56" height="18" rx="3" fill="#e2e8f0"/><text x="52" y="55" font-size="11" font-weight="800" text-anchor="middle" fill="#1e3a8a">LiPo 11.1V</text><path d="M110 40v-8" stroke="#ef4444" stroke-width="3"/><path d="M110 52v8" stroke="#111827" stroke-width="3"/>`,
  ),
  motor: V(
    `<circle cx="60" cy="45" r="36" fill="#475569"/><circle cx="60" cy="45" r="30" fill="#1e293b"/><circle cx="60" cy="45" r="22" fill="#b45309"/><g stroke="#fbbf24" stroke-width="3"><path d="M60 23v44M38 45h44M44 29l32 32M76 29L44 61"/></g><circle cx="60" cy="45" r="8" fill="#cbd5e1"/><circle cx="60" cy="45" r="3" fill="#0f172a"/>`,
  ),
  prop: V(
    `<g transform="rotate(-20 60 45)"><ellipse cx="30" cy="45" rx="30" ry="9" fill="#e2e8f0"/><ellipse cx="90" cy="45" rx="30" ry="9" fill="#e2e8f0"/></g><circle cx="60" cy="45" r="9" fill="#f59e0b"/><circle cx="60" cy="45" r="3" fill="#0f172a"/>`,
  ),
  fc: V(
    `<rect x="22" y="12" width="76" height="66" rx="6" fill="#15803d"/><rect x="42" y="30" width="30" height="30" rx="3" fill="#0f172a"/><circle cx="57" cy="45" r="4" fill="#94a3b8"/><g fill="#facc15"><rect x="30" y="18" width="5" height="3"/><rect x="38" y="18" width="5" height="3"/><rect x="46" y="18" width="5" height="3"/></g><g fill="#e2e8f0"><circle cx="28" cy="18" r="3"/><circle cx="92" cy="18" r="3"/><circle cx="28" cy="72" r="3"/><circle cx="92" cy="72" r="3"/></g><rect x="80" y="34" width="12" height="22" fill="#334155"/>`,
  ),
  sensors: V(
    `<rect x="12" y="20" width="96" height="50" rx="6" fill="#1d4ed8"/><circle cx="38" cy="45" r="16" fill="#cbd5e1"/><circle cx="38" cy="45" r="11" fill="#1e293b"/><circle cx="82" cy="45" r="16" fill="#cbd5e1"/><circle cx="82" cy="45" r="11" fill="#1e293b"/><rect x="52" y="26" width="16" height="10" fill="#0f172a"/>`,
  ),
  gps: V(
    `<circle cx="60" cy="45" r="34" fill="#e2e8f0"/><circle cx="60" cy="45" r="26" fill="#94a3b8"/><rect x="42" y="27" width="36" height="36" rx="4" fill="#d6c7a1"/><circle cx="60" cy="45" r="3" fill="#f59e0b"/><path d="M60 79v10" stroke="#334155" stroke-width="4"/>`,
  ),
  camera: V(
    `<rect x="18" y="22" width="84" height="52" rx="12" fill="#1f2937"/><circle cx="60" cy="48" r="22" fill="#374151"/><circle cx="60" cy="48" r="16" fill="#0f172a"/><circle cx="60" cy="48" r="9" fill="#1d4ed8"/><circle cx="55" cy="43" r="3" fill="#93c5fd"/><circle cx="92" cy="30" r="3" fill="#ef4444"/>`,
  ),
  frame: V(
    `<path d="M20 15L100 75M100 15L20 75" stroke="#334155" stroke-width="9" stroke-linecap="round"/><path d="M20 15L100 75M100 15L20 75" stroke="#64748b" stroke-width="2" stroke-linecap="round"/><rect x="42" y="30" width="36" height="30" rx="6" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/><g fill="#475569"><circle cx="20" cy="15" r="9"/><circle cx="100" cy="15" r="9"/><circle cx="20" cy="75" r="9"/><circle cx="100" cy="75" r="9"/></g>`,
  ),
  remote: V(
    `<rect x="12" y="26" width="96" height="44" rx="14" fill="#334155"/><circle cx="36" cy="48" r="11" fill="#0f172a"/><circle cx="36" cy="48" r="6" fill="#38bdf8"/><circle cx="84" cy="48" r="11" fill="#0f172a"/><circle cx="84" cy="48" r="6" fill="#38bdf8"/><rect x="50" y="38" width="20" height="14" rx="3" fill="#22c55e"/><path d="M30 26V10" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>`,
  ),
};

const co = ([t, lx, ly, ex, tx, ty]) =>
  `<line x1="${ex}" y1="${ly - 4}" x2="${tx}" y2="${ty}" stroke="#f59e0b" stroke-width="1.5"/><circle cx="${tx}" cy="${ty}" r="3.5" fill="#f59e0b"/><text x="${lx}" y="${ly}" font-size="13" font-weight="700" fill="#e8eefc">${t}</text>`;
const dronePic = `<svg id="dpic" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 270" width="1080" height="540"><defs><linearGradient id="dg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#94a3b8"/><stop offset="1" stop-color="#1e293b"/></linearGradient><radialGradient id="pr"><stop offset="0" stop-color="#cbd5e1" stop-opacity=".08"/><stop offset="1" stop-color="#cbd5e1" stop-opacity=".4"/></radialGradient></defs><rect width="540" height="270" rx="14" fill="#0f182b"/>
<g transform="translate(60 0)"><path d="M200 130L90 70M200 130L310 70M200 130L90 190M200 130L310 190" stroke="#334155" stroke-width="10" stroke-linecap="round"/>
${[
  [90, 70],
  [310, 70],
  [90, 190],
  [310, 190],
]
  .map(
    ([x, y]) =>
      `<circle cx="${x}" cy="${y}" r="42" fill="url(#pr)" stroke="#94a3b8" stroke-width="1.5"/><path d="M${x - 38} ${y - 10}L${x + 38} ${y + 10}" stroke="#e2e8f0" stroke-width="5" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="10" fill="#475569" stroke="#f59e0b" stroke-width="2"/>`,
  )
  .join("")}
<rect x="170" y="168" width="60" height="22" rx="5" fill="#166534" stroke="#22c55e" stroke-width="2"/><rect x="158" y="98" width="84" height="66" rx="16" fill="url(#dg)" stroke="#38bdf8" stroke-width="2"/>
<rect x="180" y="124" width="40" height="26" rx="3" fill="#15803d"/><rect x="192" y="130" width="16" height="14" fill="#0f172a"/><circle cx="200" cy="110" r="8" fill="#e2e8f0"/><circle cx="200" cy="90" r="11" fill="#1f2937" stroke="#facc15" stroke-width="3"/><circle cx="200" cy="90" r="5" fill="#1d4ed8"/>
<rect x="228" y="126" width="9" height="9" fill="#3b82f6"/><rect x="163" y="126" width="9" height="9" fill="#3b82f6"/></g>
${[
  ["Propeller", 6, 40, 75, 122, 62],
  ["Motor", 6, 240, 50, 150, 190],
  ["Frame (arm)", 6, 150, 85, 205, 160],
  ["Camera", 425, 40, 420, 260, 90],
  ["GPS", 425, 80, 420, 260, 110],
  ["Flight controller", 425, 125, 420, 270, 137],
  ["Sensors", 425, 170, 420, 292, 131],
  ["Battery", 425, 215, 420, 290, 179],
]
  .map(co)
  .join("")}</svg>`;
function dlPic() {
  const url =
    "data:image/svg+xml;charset=utf-8," +
    encodeURIComponent(
      new XMLSerializer().serializeToString(document.getElementById("dpic")),
    );
  const im = new Image();
  im.onload = () => {
    const c = document.createElement("canvas");
    c.width = 1080;
    c.height = 540;
    c.getContext("2d").drawImage(im, 0, 0);
    c.toBlob((b) => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(b);
      a.download = "drone-components.png";
      a.click();
    });
  };
  im.src = url;
}

const realPage = (
  s,
) => `<section class="slide"><div class="tag">${s.tag}</div><h1>Real <span>Drones</span> in Flight</h1><p class="sub">Watch real drones take off, hover, move and land. Choose your video, or paste a link.</p>
<div class="row"><figure class="vid"><div id="ph" class="ph">🎥<br>No video loaded yet<br><small>Choose a drone video from your PC, or paste a YouTube link.</small></div><video id="rv2" controls playsinline hidden></video><iframe id="yt" hidden allowfullscreen allow="autoplay; encrypted-media; picture-in-picture"></iframe>
<figcaption class="loader"><label class="btn">📂 Choose video from my PC<input id="fi" type="file" accept="video/*" hidden></label><input id="yu" placeholder="or paste a YouTube link"><button id="yb">▶ Load</button></figcaption></figure>
<div class="side"><h3>👀 What to watch for</h3><ul><li><b>Takeoff:</b> the propellers speed up and lift beats gravity</li><li><b>Hover:</b> lift equals gravity</li><li><b>Moving:</b> the drone tilts forward and thrust beats drag</li><li><b>Stability:</b> sensors and the flight controller keep it level</li><li><b>Landing:</b> it slows down and touches the ground safely</li></ul></div></div>${say(s)}</section>`;
function wireReal() {
  const rv = document.getElementById("rv2"),
    yt = document.getElementById("yt"),
    ph = document.getElementById("ph");
  rv.onloadeddata = () => {
    ph.hidden = true;
    yt.hidden = true;
    yt.removeAttribute("src");
    rv.hidden = false;
    rv.play().catch(() => {});
  };
  rv.src = "videos/real-drones.mp4";
  document.getElementById("fi").onchange = (e) => {
    const f = e.target.files[0];
    if (f) rv.src = URL.createObjectURL(f);
  };
  document.getElementById("yb").onclick = () => {
    const m = document
      .getElementById("yu")
      .value.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/);
    if (!m) return alert("Please paste a valid YouTube link.");
    ph.hidden = true;
    rv.pause();
    rv.hidden = true;
    yt.hidden = false;
    yt.src = "https://www.youtube.com/embed/" + m[1] + "?rel=0";
  };
}

const RC = [
  [
    1,
    "Introduction to Drones",
    "📘",
    "A drone (UAV) flies without a pilot on board. It is remote-controlled or autonomous. Uses: filming, agriculture, security and military. Main type: the quadcopter, with 4 propellers.",
  ],
  [
    2,
    "Main Components",
    "🧩",
    "Battery, motors, propellers, flight controller, sensors, GPS and camera. Also the frame and the remote controller.",
  ],
  [
    3,
    "How Does a Drone Work?",
    "📋",
    "7 steps: power, commands, processing, motors and propellers, stabilization and navigation, camera and data, landing and shutdown.",
  ],
  [
    4,
    "How Does a Drone Fly?",
    "✈️",
    "Four forces: lift, gravity, thrust and drag. Lift stronger than gravity: it rises. Lift equal to gravity: it hovers.",
  ],
  [
    5,
    "Inputs, Processes, Outputs",
    "🔄",
    "Inputs (energy, commands, sensor data) → flight controller processes → outputs (flight, movement, photos, videos).",
  ],
  [
    6,
    "Problems and Safety",
    "🛡️",
    "Low battery, loss of connection, strong wind, GPS problems and automatic landing. A good pilot knows the safety settings.",
  ],
];
const rcDone = new Set();
const recapPage = (
  s,
) => `<section class="slide"><div class="tag">${s.tag}</div><h1>Recap: <span>what we learned</span></h1><p class="sub">Tick each topic as you review it. Click “Go” to open that page again.</p>
<div class="rclist">${RC.map((r) => `<div class="rc ${rcDone.has(r[0]) ? "done" : ""}" data-i="${r[0]}"><input type="checkbox" ${rcDone.has(r[0]) ? "checked" : ""}><div class="rt"><b>${r[0]}. ${r[2]} ${r[1]}</b><p>${r[3]}</p></div><button>Go ▶</button></div>`).join("")}</div>
<div class="box" id="rcc"></div>${say(s)}</section>`;
function wireRecap() {
  const upd = () => {
    document.getElementById("rcc").innerHTML =
      `<b>${rcDone.size} / ${RC.length}</b> topics reviewed` +
      (rcDone.size === RC.length ? " ✅ Great! Now the conclusion." : "");
  };
  document.querySelectorAll(".rc").forEach((r) => {
    const i = +r.dataset.i;
    r.querySelector("input").onchange = (e) => {
      e.target.checked ? rcDone.add(i) : rcDone.delete(i);
      r.classList.toggle("done", e.target.checked);
      upd();
    };
    r.querySelector("button").onclick = () => go(i);
  });
  upd();
}

const chain = [
  "🔋 Power",
  "🎮 Commands",
  "🧠 Processing",
  "🌀 Motors",
  "⚖️ Stabilization",
  "🎥 Camera",
  "🛬 Landing",
];

const slides = [
  {
    home: true,
    name: "Home",
    v: "overview",
    vcap: "Drones in flight",
    sync: [],
    say: [
      "Welcome everyone. Today we explain how a drone works.",
      "We will follow 7 topics, from the definition to the safety rules.",
      "Each part has a short video and a simple diagram.",
    ],
  },
  {
    tag: "Topic 1",
    name: "Introduction to Drones",
    icon: "🛩️",
    title: "Introduction to <span>Drones</span>",
    sub: "A drone is an aircraft that flies without a human pilot on board.",
    v: "overview",
    vcap: "Video: drones flying in the sky",
    sync: [],
    side: `<h3>Key facts</h3><ul><li>Drone = UAV (Unmanned Aerial Vehicle)</li><li>Two ways to control it: <b>remote-controlled</b> (a pilot on the ground) or <b>autonomous</b> (it follows a program)</li><li>“Remotely” means controlled from a distance</li><li>The most popular model is the <b>quadcopter</b></li></ul>`,
    cards: [
      {
        i: "🛩️",
        t: "What is a drone?",
        d: "An aircraft that flies without a human pilot on board. It can be controlled remotely or follow programmed instructions. Some are small and used for filming; others are used for jobs such as mapping.",
      },
      {
        i: "🔤",
        t: "What is a UAV?",
        d: "UAV means <b>Unmanned Aerial Vehicle</b>. It is another name for a drone.",
      },
      {
        i: "🎯",
        t: "What are drones used for?",
        l: [
          "📷 <b>Filming:</b> photos, movies, events, social media",
          "🌾 <b>Agriculture:</b> check crops, spray water or pesticides",
          "🛡️ <b>Security:</b> monitor large areas, search for missing people, deliver medical equipment",
          "🪖 <b>Military:</b> collect information, observe movements",
        ],
      },
      {
        i: "🚁",
        t: "Types of drones",
        l: [
          "<b>Quadcopter</b>: 4 propellers, one motor for each propeller",
          "Widely used for photography and filmmaking",
          "Relatively easy to control and stable in the air",
        ],
      },
    ],
    say: [
      "A drone is an aircraft without a pilot on board. Its other name is UAV.",
      "It can be remote-controlled or autonomous.",
      "We use drones for filming, farming, security, defense and mapping.",
      "The quadcopter has four propellers and is the most common type.",
    ],
  },
  {
    tag: "Topic 2",
    name: "Main Components",
    icon: "🧩",
    title: "Main <span>Components</span> of a Drone",
    sub: "Seven parts work together. Watch each one light up in the video.",
    v: "anatomy",
    stepCtl: true,
    stages: 7,
    sn: "part",
    bind: ".grid .card",
    vcap: "Video: the parts of a drone, one by one",
    sync: [".grid .card"],
    vis: [
      "Labeled drone and block diagram",
      dronePic +
        `<button onclick="dlPic()">⬇ Download drone image</button><h3 style="margin-top:14px">How the parts connect</h3>` +
        blockSVG,
    ],
    cards: [
      {
        i: "🔋",
        pic: "battery",
        t: "Battery",
        d: "Supplies electrical energy to the drone. It powers the motors, camera, sensors and other electronic components.",
      },
      {
        i: "⚙️",
        pic: "motor",
        t: "Motors",
        d: "Make the propellers spin. They generate the force needed to lift the drone into the air.",
      },
      {
        i: "🌀",
        pic: "prop",
        t: "Propellers",
        d: "Rotating blades attached to the motors. When they spin, they push air downward, creating the lift that allows the drone to fly.",
      },
      {
        i: "🧠",
        pic: "fc",
        t: "Flight controller",
        d: "The brain of the drone. It processes information from different sensors and controls the motors.",
      },
      {
        i: "📡",
        pic: "sensors",
        t: "Sensors",
        d: "Help the drone understand its position and surroundings: they detect movement, measure orientation and maintain balance.",
      },
      {
        i: "📍",
        pic: "gps",
        t: "GPS",
        d: "Helps the drone determine its location. It can also help it follow a route or return to its starting point.",
      },
      {
        i: "📷",
        pic: "camera",
        t: "Camera",
        d: "Many drones are equipped with cameras to capture photos and videos from the air.",
      },
      {
        i: "🧱",
        pic: "frame",
        t: "Frame",
        d: "The main structure. It holds the motors, propellers, battery and electronics together. It is made from lightweight materials.",
      },
      {
        i: "🎮",
        pic: "remote",
        t: "Remote controller",
        d: "Lets the pilot control the drone from the ground and manage its direction and movement.",
      },
    ],
    say: [
      "The battery is the energy source.",
      "The motors turn the propellers, and the propellers create lift.",
      "The flight controller is the brain: it receives data from the sensors and GPS and controls the motors.",
      "The diagram shows how the parts are connected.",
    ],
  },
  {
    tag: "Topic 3",
    name: "How Does a Drone Work?",
    icon: "📋",
    title: "How Does a Drone <span>Work?</span>",
    sub: "The complete process in 7 steps. You decide when to move to the next step.",
    v: "steps",
    stepCtl: true,
    stages: 7,
    sn: "step",
    bind: ".grid .card",
    vcap: "Video: the 7 steps, from power-on to landing",
    sync: [".grid .card", ".chain span"],
    chain: true,
    cards: [
      {
        i: "🔋",
        t: "Power and initialization",
        d: "First, the battery provides electricity. The drone switches on and its systems prepare for flight.",
      },
      {
        i: "🎮",
        t: "Receiving commands",
        d: "The pilot uses a remote controller to send commands, such as moving forward, moving backward or turning.",
      },
      {
        i: "🧠",
        t: "Processing information",
        d: "The flight controller receives the commands and processes information from the sensors to control the movements.",
      },
      {
        i: "🌀",
        t: "Motors and propellers",
        d: "The motors spin the propellers at different speeds. The propellers push air downward and help the drone fly.",
      },
      {
        i: "⚖️",
        t: "Stabilization and navigation",
        d: "Sensors help the drone keep its balance and direction. GPS can help it find its position and follow a route.",
      },
      {
        i: "🎥",
        t: "Camera and data transmission",
        d: "The camera captures photos and videos. The drone can transmit images and flight information to the pilot in real time.",
      },
      {
        i: "🛬",
        t: "Landing and shutdown",
        d: "Finally, the drone reduces its speed, lands safely and the pilot switches it off.",
      },
    ],
    say: [
      "This is the most important part of the project.",
      "First the battery powers the drone, then the pilot sends commands.",
      "The flight controller processes them, the motors spin the propellers, and the sensors and GPS keep the drone stable.",
      "At the end the drone lands and is switched off.",
    ],
  },
  {
    tag: "Topic 4",
    name: "How Does a Drone Fly?",
    icon: "✈️",
    title: "How Does a Drone <span>Fly?</span>",
    sub: "Four forces of physics decide how a drone moves through the air.",
    v: "forces",
    stepCtl: true,
    stages: 4,
    sn: "phase",
    bind: "",
    vcap: "Video: takeoff, hover, descent and forward flight",
    sync: [],
    vis: ["Forces diagram", forcesSVG],
    cards: [
      {
        i: "⬆️",
        t: "Lift",
        d: "The propellers push air down, so an opposite force pushes the drone up.",
      },
      {
        i: "⬇️",
        t: "Gravity",
        d: "Pulls the drone toward the ground. When lift is weaker than gravity, the drone starts to descend.",
      },
      {
        i: "➡️",
        t: "Thrust",
        d: "Produced by the propellers. By changing the speed of its four motors, a quadcopter can move forward, backward, sideways or turn.",
      },
      {
        i: "⬅️",
        t: "Drag",
        d: "The air resistance that acts against the drone when it moves.",
      },
    ],
    note: "<b>Together:</b> lift helps it rise, gravity pulls it down, thrust lets it move and drag resists the movement.",
    say: [
      "A drone flies thanks to four forces.",
      "When lift is stronger than gravity, it goes up. When they are equal, it hovers.",
      "Thrust moves it forward and drag slows it down.",
    ],
  },
  {
    tag: "Topic 5",
    name: "Inputs, Processes, Outputs",
    icon: "🔄",
    title: "<span>Inputs,</span> Processes and Outputs",
    sub: "The IPO model: how a drone receives information, processes it and reacts.",
    v: "ipo",
    stepCtl: true,
    stages: 3,
    sn: "stage",
    bind: ".flow .card",
    vcap: "Video: information travelling from input to output",
    sync: [".flow .card"],
    flow: true,
    cards: [
      {
        i: "📥",
        t: "Inputs",
        l: [
          "⚡ Energy from the battery",
          "🎮 Commands from the pilot",
          "📡 Sensor and GPS data",
        ],
      },
      {
        i: "⚙️",
        t: "Processes",
        l: [
          "🧠 The flight controller reads the data",
          "🔄 Information processing",
          "🌀 Motor control",
        ],
      },
      {
        i: "📤",
        t: "Outputs",
        l: ["🚁 Flight and movement", "📷 Photos", "🎥 Videos"],
      },
    ],
    note: "<b>Example:</b> the pilot pushes the joystick forward (<b>input</b>) → the flight controller changes the motor speed (<b>process</b>) → the drone tilts and moves forward (<b>output</b>).",
    say: [
      "The IPO model has three parts.",
      "Inputs are energy, commands and sensor data.",
      "The process is the work of the flight controller.",
      "The outputs are flight, movement, photos and videos.",
    ],
  },
  {
    tag: "Topic 6",
    name: "Problems and Safety",
    icon: "🛡️",
    title: "Problems and <span>Safety</span>",
    sub: "A good pilot knows the risks. See what can happen and how the drone reacts.",
    v: "safety",
    stepCtl: true,
    stages: 5,
    sn: "problem",
    bind: ".grid .card",
    vcap: "Video: the 5 problems and the drone's reaction",
    sync: [".grid .card"],
    vis: ["Safety flowchart", flowSVG],
    cards: [
      {
        i: "🪫",
        t: "Low battery",
        d: "The drone may not have enough energy to continue. The pilot should monitor the battery and land safely before it is too low.",
      },
      {
        i: "📵",
        t: "Loss of connection",
        d: "Depending on its settings, the drone may hover, return to its starting point or land automatically.",
      },
      {
        i: "💨",
        t: "Strong wind",
        d: "Strong wind can make the drone unstable and hard to control. Avoid flying in unsafe weather.",
      },
      {
        i: "🛰️",
        t: "GPS problems",
        d: "A weak or missing GPS signal makes it harder to find its position or follow a route.",
      },
      {
        i: "🛬",
        t: "Automatic landing",
        d: "Some drones land automatically when the battery is low or the connection is lost. The pilot should know the safety settings.",
      },
    ],
    say: [
      "Drones can have problems: low battery, lost connection, strong wind or GPS errors.",
      "Most drones warn the pilot, return home or land automatically.",
      "The flowchart shows this safety logic.",
    ],
  },
  {
    recap: true,
    tag: "Review",
    name: "Recap of the Topics",
    icon: "📝",
    say: [
      "Before the conclusion, let us review everything we talked about.",
      "Introduction, components, the 7 steps, the four forces, inputs and outputs, and safety.",
      "Each topic has one key idea to remember.",
    ],
  },
  {
    tag: "Topic 7",
    name: "Conclusion",
    icon: "✅",
    title: "<span>Conclusion</span>",
    sub: "A short summary of how a drone works.",
    v: "steps",
    stepCtl: true,
    stages: 7,
    sn: "step",
    bind: ".chain span",
    vcap: "Video: the whole flight, step by step",
    sync: [".chain span"],
    chain: true,
    side: `<h3>In short</h3><p>A drone is an aircraft that can fly without a pilot on board. It uses a battery, motors, propellers, sensors and a flight controller.</p><p>The flight controller processes commands and sensor information to control its movements. Together, these systems let it fly, capture images and perform tasks safely.</p>`,
    cards: [
      {
        i: "🙏",
        t: "Thank you for listening!",
        d: "Do you have any questions?",
      },
    ],
    say: [
      "To conclude: a drone is a flying machine controlled by a pilot or by a program.",
      "Energy, commands and data go in, the flight controller processes them, and the drone flies and films.",
      "Thank you. Are there any questions?",
    ],
  },
  {
    real: true,
    tag: "Bonus",
    name: "Real Drone Video",
    icon: "🎥",
    say: [
      "Now let us watch real drones in flight.",
      "Look for the takeoff, the hover, the tilt when it moves forward, and the landing.",
      "You can see lift, thrust and the flight controller in action.",
    ],
  },
];

/* =====================================================
   Part 3: rendering, player, navigation
   ===================================================== */
const stage = document.getElementById("stage"),
  bar = document.getElementById("bar"),
  dots = document.getElementById("dots");
const prev = document.getElementById("prev"),
  next = document.getElementById("next");
let cur = 0,
  raf,
  paused = false,
  showSay = false,
  lastIdx = -1;

const card = (c, n) =>
  `<div class="card">${n ? `<span class="num">${n}</span> ` : ""}${c.pic ? `<div class="pic">${PIC[c.pic]}<img src="images/${c.pic}.jpg" alt="" style="display:none" onload="this.style.display='block';this.previousElementSibling.style.display='none'" onerror="this.remove()"></div>` : `<div class="ico">${c.i}</div>`}<h3>${c.t}</h3>${c.d ? `<p>${c.d}</p>` : ""}${c.l ? `<ul>${c.l.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}</div>`;
const video = (s) =>
  `<figure class="vid"><canvas id="cv" width="${W}" height="${H}"></canvas><video id="rv" src="videos/${s.v}.mp4" muted loop playsinline hidden></video><figcaption><button id="pp">⏸ Pause</button><span>🎬 ${s.vcap}</span></figcaption>${s.stepCtl ? `<div class="steps-ctl"><button id="ps">◀ Previous ${s.sn}</button><button id="ns" class="big2">Next ${s.sn} ▶</button><button id="md">Mode: Manual</button><small>Or press ↓ / ↑${s.bind ? ", or click a card" : ""}</small></div>` : ""}</figure>`;
const say = (s) =>
  `<div class="say" id="say" ${showSay ? "" : "hidden"}><b>🎤 Speaking points</b><ul>${s.say.map((x) => `<li>${x}</li>`).join("")}</ul></div>`;

function render() {
  const s = slides[cur];
  let h;
  if (s.home) {
    h = `<section class="slide"><div class="row"><div><div class="tag">English · Final Project</div>
      <h1>Drones: <span>How Do They Work?</span></h1>
      <p class="sub">From the first switch-on to a safe landing: the parts, the physics, the steps and the safety rules of a drone.</p>
      <p class="sub">Presented by <span class="ed" contenteditable>Your name</span> · Class <span class="ed" contenteditable>Your class</span> · <span class="ed" contenteditable>Date</span></p>
      <button class="big" onclick="go(1)">Start the presentation ▶</button>
      <div class="stat"><span>9 pages</span><span>6 animated videos + 1 real video</span><span>diagrams and images</span></div></div>${video(s)}</div>
      <h3 class="tag">Plan of the presentation</h3><div class="grid agenda">${slides
        .slice(1)
        .map(
          (x, i) =>
            `<div class="card" onclick="go(${i + 1})"><div class="ico">${x.icon}</div><div><h3>${i + 1}. ${x.name}</h3><small>${x.tag}</small></div></div>`,
        )
        .join("")}</div>
      <div class="box"><b>Goal:</b> explain in a simple way how a drone works. <b>How to use:</b> ← → keys to change page, <b>N</b> to show the speaking points, <b>click the video</b> controls to pause.</div>${say(s)}</section>`;
  } else if (s.recap) {
    h = recapPage(s);
  } else if (s.real) {
    h = realPage(s);
  } else {
    const head = `<div class="tag">${s.tag}</div><h1>${s.title}</h1><p class="sub">${s.sub}</p>`;
    const right = s.vis
      ? `<div class="side"><h3>📊 ${s.vis[0]}</h3>${s.vis[1]}</div>`
      : `<div class="side">${s.side}</div>`;
    const ch = s.chain
      ? `<div class="chain">${chain.map((c) => `<span>${c}</span>`).join("➜")}</div>`
      : "";
    const cards = s.flow
      ? `<div class="flow">${s.cards.map((c) => card(c)).join('<div class="arrow">➜</div>')}</div>`
      : `<div class="grid">${s.cards.map((c, i) => card(c, s.sync.includes(".grid .card") && cur === 3 ? i + 1 : 0)).join("")}</div>`;
    h = `<section class="slide">${head}<div class="row">${video(s)}${right}</div>${ch}${cards}${s.note ? `<div class="box">${s.note}</div>` : ""}${say(s)}</section>`;
  }
  stage.innerHTML = h;
  stage.scrollTop = 0;
  bar.style.width = ((cur + 1) / slides.length) * 100 + "%";
  [...dots.children].forEach((d, i) => d.classList.toggle("on", i === cur));
  document.getElementById("count").textContent =
    `${cur + 1} / ${slides.length}`;
  prev.disabled = cur === 0;
  next.disabled = cur === slides.length - 1;
  if (s.real || s.recap) {
    cancelAnimationFrame(raf);
    stepSet = null;
    if (s.real) wireReal();
    else wireRecap();
  } else startVideo(s);
}

function startVideo(s) {
  cancelAnimationFrame(raf);
  T = 0;
  paused = false;
  lastIdx = -1;
  const cv = document.getElementById("cv"),
    rv = document.getElementById("rv"),
    pp = document.getElementById("pp"),
    g = cv.getContext("2d");
  let last = performance.now(),
    real = false;
  rv.onloadeddata = () => {
    real = true;
    rv.hidden = false;
    cv.hidden = true;
    rv.controls = true;
    rv.play();
    pp.style.display = "none";
  };
  pp.onclick = () => {
    paused = !paused;
    pp.textContent = paused ? "▶ Play" : "⏸ Pause";
  };
  ctl.manual = !!s.stepCtl;
  ctl.step = 0;
  ctl.t0 = 0;
  stepSet = null;
  if (s.stepCtl) {
    const set = (n) => {
      ctl.step = Math.max(0, Math.min(s.stages - 1, n));
      ctl.t0 = T;
    };
    stepSet = set;
    document.getElementById("ps").onclick = () => set(ctl.step - 1);
    document.getElementById("ns").onclick = () => set(ctl.step + 1);
    const md = document.getElementById("md");
    md.onclick = () => {
      ctl.manual = !ctl.manual;
      md.textContent = ctl.manual ? "Mode: Manual" : "Mode: Auto";
      ctl.t0 = T;
    };
    if (s.bind)
      document.querySelectorAll(s.bind).forEach((c, i) => {
        if (i >= s.stages) return;
        c.style.cursor = "pointer";
        c.onclick = () => {
          ctl.manual = true;
          md.textContent = "Mode: Manual";
          set(i);
        };
      });
  }
  const loop = (now) => {
    if (!paused && !real) {
      T += (now - last) / 1000;
      const idx = SC[s.v](g, T);
      if (idx !== undefined && idx !== lastIdx) {
        lastIdx = idx;
        (s.sync || []).forEach((sel) =>
          document
            .querySelectorAll(sel)
            .forEach((e, i) => e.classList.toggle("on", i === idx)),
        );
      }
    }
    last = now;
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);
}

const go = (n) => {
  cur = Math.max(0, Math.min(slides.length - 1, n));
  render();
};
const toggleSay = () => {
  showSay = !showSay;
  const e = document.getElementById("say");
  if (e) e.hidden = !showSay;
};
slides.forEach((_, i) => {
  const d = document.createElement("i");
  d.onclick = () => go(i);
  dots.appendChild(d);
});
prev.onclick = () => go(cur - 1);
next.onclick = () => go(cur + 1);
document.getElementById("home").onclick = () => go(0);
document.getElementById("notes").onclick = toggleSay;
document.addEventListener("keydown", (e) => {
  if (e.target.isContentEditable || e.target.tagName === "INPUT") return;
  if (stepSet && e.key === "ArrowDown") {
    e.preventDefault();
    ctl.manual = true;
    stepSet(ctl.step + 1);
  }
  if (stepSet && e.key === "ArrowUp") {
    e.preventDefault();
    ctl.manual = true;
    stepSet(ctl.step - 1);
  }
  if (["ArrowRight", "PageDown", " "].includes(e.key)) go(cur + 1);
  if (["ArrowLeft", "PageUp"].includes(e.key)) go(cur - 1);
  if (e.key.toLowerCase() === "n") toggleSay();
  if (e.key === "Home") go(0);
});
render();
