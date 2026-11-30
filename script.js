'use strict';
const SKILL_DETAILS = {
  JAVA: {
    category: 'Programming Language',
    tag: 'CORE JAVA',
    summary: 'Strong fundamentals in Core Java used to build structured, database-driven applications and REST backends.',
    items: [
      'Core Java syntax, Object-Oriented Programming (OOP) principles & clean modular design',
      'Collections Framework (List, Map, Set) for data handling',
      'Exception Handling for safe error recovery and validation',
      'Java JDBC application architecture'
    ],
    applied: 'Inventory Management System, Library Management System, and TAP Academy Full Stack Java Development.'
  },
  MYSQL: {
    category: 'Relational Database',
    tag: 'SCHEMA & STORAGE',
    summary: 'Hands-on relational database modeling focused on normalized schemas, fast indexed lookups, and ACID safety.',
    items: [
      '3NF Normalization & Foreign Key constraints across multi-table schemas',
      'B-Tree Indexing on high-frequency columns (~60% faster key queries)',
      'Multi-table JOINs, GROUP BY, and aggregate reporting queries',
      'Stored Procedures, Triggers, and Transaction isolation'
    ],
    applied: 'Inventory System (7 tables, 3NF), Library System (6 tables, zero orphan records), and SQLBolt / HackerRank (MySQL).'
  },
  JDBC: {
    category: 'Database Connectivity',
    tag: 'TRANSACTIONS & CRUD',
    summary: 'Building safe Java-to-MySQL persistence layers with parameterized queries and atomic transaction control.',
    items: [
      'PreparedStatement CRUD operations preventing SQL injection',
      'Transaction handling (commit / rollback) for concurrent stock & loan operations',
      'Referential integrity enforcement across foreign-key-linked tables',
      'Automated DATEDIFF overdue fine workflows inside transactions'
    ],
    applied: 'Core persistence layer in both Inventory Management System and Library Management System.'
  },
  REST: {
    category: 'Backend APIs & Testing',
    tag: 'ENDPOINTS & JSON',
    summary: 'Designing clean REST API endpoints and validating request/response contracts with Postman.',
    items: [
      'REST API endpoints for products, orders, book search, and issue workflows',
      'JSON request/response payload design and status verification',
      'End-to-end endpoint testing and flow validation using Postman',
      'Web basics integration: HTML5, CSS3, and JavaScript'
    ],
    applied: 'REST layers of Inventory Management System and Library Management System.'
  },
  DSA: {
    category: 'CS Fundamentals',
    tag: 'PROBLEM SOLVING',
    summary: 'Core computer science principles and ongoing problem-solving practice for clean, efficient code.',
    items: [
      'Data Structures & Algorithms (arrays, strings, linked structures, trees, hashing, sorting/searching)',
      'Database Management Systems (DBMS) & Object-Oriented Programming (OOP)',
      'Operating Systems & Computer Networks fundamentals',
      'Git, GitHub, and VS Code development workflow'
    ],
    applied: 'B.E. Computer Science coursework and daily Java problem-solving practice.'
  },
  SQL: {
    category: 'Querying & Analytics',
    tag: 'REPORTING & TUNING',
    summary: 'Writing optimized SQL queries for business alerts, reporting, and fast search operations.',
    items: [
      'Complex JOINs and GROUP BY aggregate sales & defaulter reports',
      'DATEDIFF date calculations for automated overdue fine computation',
      'Index tuning on title, author, and high-frequency lookup columns',
      'Completed SQLBolt curriculum and HackerRank (MySQL) challenges'
    ],
    applied: 'Low-stock alerts, sales summaries, most-issued book reports, and defaulter tracking.'
  }
};

let skillModalCloseTimer = null;
let skillLastFocus = null;

function openSkillModal(skillKey) {
  const modal = document.getElementById('skillModal');
  const data = SKILL_DETAILS[skillKey];
  if (!modal || !data) return;

  if (skillModalCloseTimer) {
    clearTimeout(skillModalCloseTimer);
    skillModalCloseTimer = null;
  }

  if (modal.hidden) {
    skillLastFocus = document.activeElement;
  }

  document.getElementById('skillModalCategory').textContent = data.category;
  document.getElementById('skillModalTag').textContent = data.tag;
  document.getElementById('skillModalTitle').textContent = skillKey;
  document.getElementById('skillModalSummary').textContent = data.summary;
  document.getElementById('skillModalApplied').textContent = data.applied;

  const listEl = document.getElementById('skillModalList');
  listEl.innerHTML = data.items.map((item) => `<li>${item}</li>`).join('');

  const switcherEl = document.getElementById('skillModalSwitcher');
  switcherEl.innerHTML = Object.keys(SKILL_DETAILS)
    .map(
      (key) =>
        `<button type="button" class="skill-switch-chip${key === skillKey ? ' is-active' : ''}" data-skill-switch="${key}">${key}</button>`
    )
    .join('');

  if (modal.hidden) {
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        modal.classList.add('is-open');
      });
    });
  } else {
    modal.classList.add('is-open');
  }

  const closeBtn = document.getElementById('closeSkillModalBtn');
  if (closeBtn) closeBtn.focus();
}

function closeSkillModal() {
  const modal = document.getElementById('skillModal');
  if (!modal || modal.hidden) return;
  modal.classList.remove('is-open');
  document.body.style.overflow = '';
  const focusTarget = skillLastFocus;
  skillLastFocus = null;
  skillModalCloseTimer = setTimeout(() => {
    modal.hidden = true;
    skillModalCloseTimer = null;
    if (focusTarget && typeof focusTarget.focus === 'function') {
      focusTarget.focus();
    }
  }, 280);
}
const PROJECT_SNIPPETS = {
  inventory: {
    stack: `Inventory Management System
Tech Stack: Java, JDBC, MySQL, REST APIs, OOP

Database & Transactions:
- 3NF normalized schema across 7 tables
- CRUD operations using PreparedStatement
- ~60% faster key queries via column indexes
- Transaction handling (commit / rollback) for concurrent orders`,
    flow: `REST APIs & Reporting:
- REST API endpoints for products and orders
- Request/response flows tested using Postman
- Low-stock alerts
- Sales reports using GROUP BY, JOINs, and aggregate queries`,
    query: `SELECT p.sku, p.name, SUM(oi.qty) AS units_sold
FROM products p
JOIN order_items oi ON p.id = oi.product_id
GROUP BY p.id
ORDER BY units_sold DESC
LIMIT 3;`
  },
  library: {
    stack: `Library Management System
Tech Stack: Java, JDBC, MySQL, REST APIs, OOP

Database & Integrity:
- 3NF schema across 6 tables linked by foreign keys
- Referential integrity across all 6 tables (prevents orphan records)
- Indexed title and author columns for fast search
- Issue/return workflows with DATEDIFF fine calculation & transactions`,
    flow: `REST APIs & Reports:
- REST endpoints for book search and issue operations
- JSON responses validated with Postman
- Most-issued books and defaulters reports using JOINs & GROUP BY`,
    query: `SELECT m.name, b.title, DATEDIFF(CURDATE(), l.due_date) * 5 AS fine_inr
FROM loans l
JOIN members m ON l.member_id = m.id
JOIN books b ON l.book_id = b.id
WHERE l.return_date IS NULL AND l.due_date < CURDATE();`
  }
};

const QUERY_RESULTS = {
  inventory: {
    badge: '3 rows in 0.004s • Using Index (idx_order_product)',
    columns: ['sku', 'name', 'units_sold'],
    rows: [
      ['SKU-104', 'Mechanical Keyboard', '142'],
      ['SKU-209', 'USB-C Hub 7-in-1', '118'],
      ['SKU-087', '27" Monitor Arm', '94']
    ]
  },
  library: {
    badge: '3 rows in 0.004s • Using Index (idx_loan_due_date)',
    columns: ['name', 'title', 'fine_inr'],
    rows: [
      ['Rohan Kulkarni', 'Effective Java', '25'],
      ['Sneha Patil', 'Database Internals', '15'],
      ['Vikram Joshi', 'Clean Code', '10']
    ]
  }
};
function initHero3DScene() {
  const wrap = document.getElementById('hero3dWrap');
  const canvas = document.getElementById('hero3dCanvas');
  const tooltip = document.getElementById('hero3dTooltip');
  const replayBtn = document.getElementById('replayBuildBtn');
  const explodeBtn = document.getElementById('toggleExplodeBtn');
  if (!wrap || !canvas) return;

  window.update3DTheme = () => {};

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const BLOCK_SPECS = [
    {
      shape: 'slab',
      label: 'MYSQL',
      sub: '3NF • INDEX',
      sideLabel: '3NF',
      topLabel: 'DB',
      size: [1.46, 0.78, 1.22],
      radius: 0.16,
      color: 0xf2efe9,
      textColor: '#111111',
      accentColor: '#4caf50',
      roughness: 0.42,
      metalness: 0.04,
      stackedPos: [-0.70, -0.82, 0.10],
      explodedPos: [-0.96, -0.94, 0.36],
      entryOffset: [-1.45, -0.85, 0.35],
      entryRot: [-0.22, -0.45, 0.14],
      baseRot: [0.02, 0.14, 0.0],
      delay: 0.0
    },
    {
      shape: 'cube',
      label: 'JAVA',
      sub: 'CORE • OOP',
      sideLabel: 'JVM',
      topLabel: 'OOP',
      size: [1.18, 1.04, 1.18],
      radius: 0.22,
      color: 0x9be894,
      textColor: '#0c0d10',
      accentColor: '#0c0d10',
      roughness: 0.36,
      metalness: 0.10,
      stackedPos: [0.66, -0.76, -0.08],
      explodedPos: [0.94, -0.88, -0.26],
      entryOffset: [1.55, -0.35, -0.45],
      entryRot: [0.18, 0.50, -0.12],
      baseRot: [-0.02, -0.18, 0.0],
      delay: 0.12
    },
    {
      shape: 'hex',
      label: 'JDBC',
      sub: 'ACID • TXN',
      size: [1.18, 1.06, 0.92],
      radius: 0.14,
      color: 0x8e9299,
      textColor: '#0c0d10',
      accentColor: '#0c0d10',
      roughness: 0.34,
      metalness: 0.24,
      stackedPos: [-0.42, 0.06, 0.16],
      explodedPos: [-0.82, 0.16, 0.44],
      entryOffset: [-1.55, 0.25, 0.45],
      entryRot: [0.24, -0.42, 0.18],
      baseRot: [0.02, 0.12, 0.04],
      delay: 0.24
    },
    {
      shape: 'capsule',
      label: 'REST',
      sub: 'API • JSON',
      size: [1.36, 0.72, 0.88],
      radius: 0.16,
      color: 0x14161b,
      textColor: '#ffffff',
      accentColor: '#c6fabd',
      roughness: 0.38,
      metalness: 0.16,
      stackedPos: [0.74, 0.08, 0.02],
      explodedPos: [0.98, 0.20, 0.26],
      entryOffset: [1.45, 0.95, 0.30],
      entryRot: [-0.20, 0.48, -0.16],
      baseRot: [-0.02, -0.14, -0.04],
      delay: 0.36
    },
    {
      shape: 'octagon',
      label: 'DSA',
      sub: 'ALGO',
      size: [1.08, 1.02, 0.86],
      radius: 0.14,
      color: 0x262932,
      textColor: '#ffffff',
      accentColor: '#c6fabd',
      roughness: 0.36,
      metalness: 0.28,
      stackedPos: [-0.10, 0.88, 0.02],
      explodedPos: [-0.36, 1.08, -0.20],
      entryOffset: [-1.15, 1.35, -0.40],
      entryRot: [0.26, -0.38, 0.14],
      baseRot: [0.02, 0.16, 0.0],
      delay: 0.48
    },
    {
      shape: 'disc',
      label: 'SQL',
      sub: 'INDEX',
      size: [0.88, 0.88, 0.54],
      radius: 0.14,
      color: 0xd8d3c8,
      textColor: '#111111',
      accentColor: '#111111',
      roughness: 0.44,
      metalness: 0.06,
      stackedPos: [0.74, 0.86, 0.22],
      explodedPos: [0.98, 1.06, 0.46],
      entryOffset: [0.55, 1.25, 1.55],
      entryRot: [-0.28, 0.55, -0.18],
      baseRot: [-0.04, -0.22, 0.0],
      delay: 0.60
    }
  ];

  if (typeof window.THREE === 'undefined') {
    const ctx = canvas.getContext('2d');
    let t = 0;
    let isExploded = true;

    const resize2D = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = wrap.clientWidth * dpr;
      canvas.height = wrap.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize2D();
    window.addEventListener('resize', resize2D);

    const colors2D = ['#f2efe9', '#9be894', '#8e9299', '#14161b', '#262932', '#d8d3c8'];
    const labels2D = ['MYSQL', 'JAVA', 'JDBC', 'REST', 'DSA', 'SQL'];

    function drawRoundedBox(x, y, w, h, r, fill, text, textCol) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.fillStyle = textCol;
      ctx.font = '600 13px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, x + w / 2, y + h / 2);
    }

    let pointerDown2D = { x: 0, y: 0 };
    const hitBoxes2D = [];

    function findHit2D(clientX, clientY) {
      const rect = canvas.getBoundingClientRect();
      const px = clientX - rect.left;
      const py = clientY - rect.top;
      for (let i = hitBoxes2D.length - 1; i >= 0; i -= 1) {
        const box = hitBoxes2D[i];
        if (px >= box.x && px <= box.x + box.w && py >= box.y && py <= box.y + box.h) {
          return box.label;
        }
      }
      return null;
    }

    function render2D() {
      const w = wrap.clientWidth;
      const h = wrap.clientHeight;
      ctx.clearRect(0, 0, w, h);
      t += 0.015;
      const cx = w / 2;
      const cy = h / 2;
      const fit = Math.min(1, w / 380);
      const spread = (isExploded ? 1.32 : 1) * fit;

      const offsets = [
        [-64 * spread, 62 * spread],
        [56 * spread, 58 * spread],
        [-36 * spread, -6 * spread],
        [66 * spread, -8 * spread],
        [-10 * spread, -72 * spread],
        [62 * spread, -74 * spread]
      ];

      hitBoxes2D.length = 0;
      offsets.forEach(([ox, oy], i) => {
        const bob = prefersReducedMotion ? 0 : Math.sin(t + i * 1.1) * 6 * fit;
        const bw = (i === 5 ? 74 : 104) * fit;
        const bh = (i === 5 ? 68 : 74) * fit;
        const bx = cx + ox - bw / 2;
        const by = cy + oy + bob - bh / 2;
        const tc = i === 3 || i === 4 ? '#ffffff' : '#0c0d10';
        drawRoundedBox(bx, by, bw, bh, 16 * fit, colors2D[i], labels2D[i], tc);
        hitBoxes2D.push({ label: labels2D[i], x: bx, y: by, w: bw, h: bh });
      });

      requestAnimationFrame(render2D);
    }

    canvas.addEventListener('pointerdown', (e) => {
      pointerDown2D = { x: e.clientX, y: e.clientY };
    });

    canvas.addEventListener('pointermove', (e) => {
      const hitLabel = findHit2D(e.clientX, e.clientY);
      wrap.style.cursor = hitLabel ? 'pointer' : 'grab';
      if (tooltip) {
        if (hitLabel && e.pointerType !== 'touch') {
          const rect = wrap.getBoundingClientRect();
          tooltip.textContent = `Inspect ${hitLabel} ↗`;
          const pillW = tooltip.offsetWidth || 148;
          const pillH = tooltip.offsetHeight || 28;
          const tx = Math.max(8, Math.min(rect.width - pillW - 8, e.clientX - rect.left + 16));
          const ty = Math.max(8, Math.min(rect.height - pillH - 8, e.clientY - rect.top - pillH - 12));
          tooltip.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(1)`;
          tooltip.classList.add('is-visible');
        } else {
          tooltip.classList.remove('is-visible');
        }
      }
    });

    canvas.addEventListener('pointerleave', () => {
      wrap.style.cursor = 'grab';
      if (tooltip) tooltip.classList.remove('is-visible');
    });

    canvas.addEventListener('pointerup', (e) => {
      if (Math.hypot(e.clientX - pointerDown2D.x, e.clientY - pointerDown2D.y) > 8) return;
      const hitLabel = findHit2D(e.clientX, e.clientY);
      if (hitLabel) openSkillModal(hitLabel);
    });

    if (explodeBtn) {
      explodeBtn.addEventListener('click', () => {
        isExploded = !isExploded;
        explodeBtn.setAttribute('aria-pressed', String(isExploded));
        explodeBtn.textContent = isExploded ? 'Stack' : 'Explode';
      });
    }
    if (replayBtn) {
      replayBtn.addEventListener('click', () => { t = 0; });
    }

    render2D();
    return;
  }

  const THREE = window.THREE;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
  camera.position.set(0.0, 0.72, 7.65);
  camera.lookAt(0.0, 0.02, 0);

  const hemiLight = new THREE.HemisphereLight(0xffffff, 0xb8b5ae, 0.68);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfffaf0, 1.05);
  keyLight.position.set(1.6, 8.2, 4.4);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.width = 1024;
  keyLight.shadow.mapSize.height = 1024;
  keyLight.shadow.camera.near = 1;
  keyLight.shadow.camera.far = 22;
  const d = 5.5;
  keyLight.shadow.camera.left = -d;
  keyLight.shadow.camera.right = d;
  keyLight.shadow.camera.top = d;
  keyLight.shadow.camera.bottom = -d;
  keyLight.shadow.bias = -0.0005;
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xe6f2ff, 0.52);
  fillLight.position.set(-5.0, 2.5, 3.0);
  scene.add(fillLight);

  const rimLight = new THREE.DirectionalLight(0xffffff, 0.62);
  rimLight.position.set(-2.0, 4.0, -5.0);
  scene.add(rimLight);

  const shadowPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 24),
    new THREE.ShadowMaterial({ opacity: 0.065 })
  );
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = -1.78;
  shadowPlane.receiveShadow = true;
  scene.add(shadowPlane);

  window.update3DTheme = (isDark) => {
    if (isDark) {
      rimLight.color.setHex(0xb8f2b0);
      rimLight.intensity = 1.15;
      fillLight.intensity = 0.72;
      shadowPlane.material.opacity = 0.2;
    } else {
      rimLight.color.setHex(0xffffff);
      rimLight.intensity = 0.62;
      fillLight.intensity = 0.52;
      shadowPlane.material.opacity = 0.065;
    }
  };

  function createPolygonShape(sides, outerR, cornerRound) {
    const pts = [];
    for (let i = 0; i < sides; i += 1) {
      const angle = (i / sides) * Math.PI * 2 + Math.PI / sides;
      pts.push({ x: Math.cos(angle) * outerR, y: Math.sin(angle) * outerR });
    }
    const shape = new THREE.Shape();
    for (let i = 0; i < sides; i += 1) {
      const prev = pts[(i - 1 + sides) % sides];
      const curr = pts[i];
      const next = pts[(i + 1) % sides];
      const v1x = prev.x - curr.x;
      const v1y = prev.y - curr.y;
      const v2x = next.x - curr.x;
      const v2y = next.y - curr.y;
      const len1 = Math.hypot(v1x, v1y);
      const len2 = Math.hypot(v2x, v2y);
      const r = Math.min(cornerRound, len1 * 0.3, len2 * 0.3);
      const p1x = curr.x + (v1x / len1) * r;
      const p1y = curr.y + (v1y / len1) * r;
      const p2x = curr.x + (v2x / len2) * r;
      const p2y = curr.y + (v2y / len2) * r;
      if (i === 0) shape.moveTo(p1x, p1y);
      else shape.lineTo(p1x, p1y);
      shape.quadraticCurveTo(curr.x, curr.y, p2x, p2y);
    }
    shape.closePath();
    return shape;
  }

  function createShapeGeometry(spec) {
    const [width, height, depth] = spec.size;
    const r = Math.min(spec.radius, width * 0.24, height * 0.24, depth * 0.24);
    let shape;

    if (spec.shape === 'hex') {
      shape = createPolygonShape(6, Math.min(width, height) * 0.5 - r * 0.85, 0.14);
    } else if (spec.shape === 'octagon') {
      shape = createPolygonShape(8, Math.min(width, height) * 0.5 - r * 0.85, 0.10);
    } else if (spec.shape === 'disc') {
      shape = new THREE.Shape();
      const discR = Math.min(width, height) * 0.5 - r;
      shape.absarc(0, 0, discR, 0, Math.PI * 2, false);
    } else if (spec.shape === 'capsule') {
      const cw = width - r * 2;
      const ch = height - r * 2;
      const capR = ch / 2;
      const straight = Math.max(0.05, cw - ch);
      const hx = straight / 2;
      shape = new THREE.Shape();
      shape.moveTo(-hx, -capR);
      shape.lineTo(hx, -capR);
      shape.absarc(hx, 0, capR, -Math.PI / 2, Math.PI / 2, false);
      shape.lineTo(-hx, capR);
      shape.absarc(-hx, 0, capR, Math.PI / 2, (Math.PI * 3) / 2, false);
    } else {
      const w = width - r * 2;
      const h = height - r * 2;
      const x = -w / 2;
      const y = -h / 2;
      shape = new THREE.Shape();
      shape.moveTo(x + r, y);
      shape.lineTo(x + w - r, y);
      shape.quadraticCurveTo(x + w, y, x + w, y + r);
      shape.lineTo(x + w, y + h - r);
      shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      shape.lineTo(x + r, y + h);
      shape.quadraticCurveTo(x, y + h, x, y + h - r);
      shape.lineTo(x, y + r);
      shape.quadraticCurveTo(x, y, x + r, y);
    }

    const geom = new THREE.ExtrudeGeometry(shape, {
      depth: Math.max(0.12, depth - r * 2),
      bevelEnabled: true,
      bevelSegments: 7,
      steps: 1,
      bevelSize: r,
      bevelThickness: r,
      curveSegments: 24
    });
    geom.center();
    geom.computeVertexNormals();
    return geom;
  }

  function createFaceDecalTexture(label, sub, textColor, accentColor, compact = false) {
    const texCanvas = document.createElement('canvas');
    texCanvas.width = 1024;
    texCanvas.height = 720;
    const c = texCanvas.getContext('2d');
    c.clearRect(0, 0, texCanvas.width, texCanvas.height);

    if (compact) {
      c.fillStyle = textColor;
      c.globalAlpha = 0.78;
      c.font = '700 168px "JetBrains Mono", monospace';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText(label, 512, 360);
    } else {
      c.fillStyle = accentColor;
      c.beginPath();
      c.arc(108, 120, 20, 0, Math.PI * 2);
      c.fill();

      c.fillStyle = textColor;
      c.font = '700 208px "JetBrains Mono", monospace';
      c.textAlign = 'left';
      c.textBaseline = 'middle';
      c.fillText(label, 96, 356);

      c.globalAlpha = 0.72;
      c.font = '500 68px "JetBrains Mono", monospace';
      c.fillText(sub, 104, 556);
    }

    const texture = new THREE.CanvasTexture(texCanvas);
    texture.encoding = THREE.sRGBEncoding;
    texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    return texture;
  }

  const cluster = new THREE.Group();
  cluster.position.set(0.0, 0.0, 0);
  scene.add(cluster);

  const blocks = [];

  BLOCK_SPECS.forEach((spec, idx) => {
    const group = new THREE.Group();

    const geom = createShapeGeometry(spec);
    const mat = new THREE.MeshPhysicalMaterial({
      color: spec.color,
      roughness: spec.roughness,
      metalness: spec.metalness,
      clearcoat: 0.35,
      clearcoatRoughness: 0.28,
      transparent: true,
      opacity: 0
    });
    const mesh = new THREE.Mesh(geom, mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);

    const isBox = spec.shape === 'slab' || spec.shape === 'cube';
    const frontTex = createFaceDecalTexture(spec.label, spec.sub, spec.textColor, spec.accentColor, false);

    const makePlate = (tex, w, h, pos, rot) => {
      const pMat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0 });
      const plate = new THREE.Mesh(new THREE.PlaneGeometry(w, h), pMat);
      plate.position.set(pos[0], pos[1], pos[2]);
      plate.rotation.set(rot[0], rot[1], rot[2]);
      group.add(plate);
      return pMat;
    };

    const fw = isBox ? spec.size[0] * 0.78 : spec.size[0] * 0.62;
    const fh = isBox ? spec.size[1] * 0.72 : spec.size[1] * 0.56;
    const plateMats = [
      makePlate(frontTex, fw, fh, [0, 0, spec.size[2] / 2 + 0.005], [0, 0, 0]),
      makePlate(frontTex, fw, fh, [0, 0, -spec.size[2] / 2 - 0.005], [0, Math.PI, 0])
    ];

    if (isBox) {
      const sideTex = createFaceDecalTexture(spec.sideLabel, '', spec.textColor, spec.accentColor, true);
      const topTex = createFaceDecalTexture(spec.topLabel, '', spec.textColor, spec.accentColor, true);
      plateMats.push(
        makePlate(sideTex, spec.size[2] * 0.70, spec.size[1] * 0.64, [spec.size[0] / 2 + 0.005, 0, 0], [0, Math.PI / 2, 0]),
        makePlate(sideTex, spec.size[2] * 0.70, spec.size[1] * 0.64, [-spec.size[0] / 2 - 0.005, 0, 0], [0, -Math.PI / 2, 0]),
        makePlate(topTex, spec.size[0] * 0.68, spec.size[2] * 0.60, [0, spec.size[1] / 2 + 0.005, 0], [-Math.PI / 2, 0, 0])
      );
    }

    mesh.userData.skillLabel = spec.label;

    cluster.add(group);
    blocks.push({
      group,
      mesh,
      mat,
      plateMats,
      spec,
      phase: idx * 1.15,
      hoverScale: 1
    });
  });

  function handleResize() {
    const width = wrap.clientWidth;
    const height = wrap.clientHeight;
    if (!width || !height) return;
    const aspect = width / height;
    camera.aspect = aspect;
    camera.position.z = aspect < 1.15
      ? Math.min(10.2, 7.65 * (1.15 / Math.max(0.68, aspect)))
      : 7.65;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  }
  handleResize();
  window.addEventListener('resize', handleResize);

  let buildStartTime = performance.now();
  let isExploded = true;
  let explodeProgress = 1;

  let targetRotY = -0.22;
  let targetRotX = 0.08;
  let currentRotY = -0.22;
  let currentRotX = 0.08;
  let isDragging = false;
  let prevPointer = { x: 0, y: 0 };
  let downPointer = { x: 0, y: 0 };
  let hoveredLabel = null;
  let tooltipVisible = false;
  let tooltipTargetX = 0;
  let tooltipTargetY = 0;
  let tooltipCurrentX = 0;
  let tooltipCurrentY = 0;

  const raycaster = new THREE.Raycaster();
  const pointerNDC = new THREE.Vector2();
  const pickMeshes = blocks.map((b) => b.mesh);

  function hideTooltip() {
    tooltipVisible = false;
    if (tooltip) tooltip.classList.remove('is-visible');
  }

  function updateTooltip(label, clientX, clientY) {
    if (!tooltip || !label || isDragging) {
      hideTooltip();
      return;
    }
    const rect = wrap.getBoundingClientRect();
    const nextText = `Inspect ${label} ↗`;
    if (tooltip.textContent !== nextText) {
      tooltip.textContent = nextText;
    }
    const pillW = tooltip.offsetWidth || 148;
    const pillH = tooltip.offsetHeight || 28;
    const tx = Math.max(8, Math.min(rect.width - pillW - 8, clientX - rect.left + 16));
    const ty = Math.max(8, Math.min(rect.height - pillH - 8, clientY - rect.top - pillH - 12));
    tooltipTargetX = tx;
    tooltipTargetY = ty;
    if (!tooltipVisible || prefersReducedMotion) {
      tooltipCurrentX = tx;
      tooltipCurrentY = ty;
      tooltip.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(1)`;
    }
    tooltipVisible = true;
    tooltip.classList.add('is-visible');
  }

  function getHitSkillLabel(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointerNDC, camera);
    const hits = raycaster.intersectObjects(pickMeshes, false);
    return hits.length > 0 ? hits[0].object.userData.skillLabel : null;
  }

  wrap.addEventListener('pointerdown', (e) => {
    isDragging = true;
    hideTooltip();
    prevPointer = { x: e.clientX, y: e.clientY };
    downPointer = { x: e.clientX, y: e.clientY };
  });

  window.addEventListener('pointerup', (e) => {
    if (!isDragging) return;
    isDragging = false;
    const moved = Math.hypot(e.clientX - downPointer.x, e.clientY - downPointer.y);
    if (moved < 6) {
      const hitLabel = getHitSkillLabel(e.clientX, e.clientY);
      if (hitLabel) {
        openSkillModal(hitLabel);
      }
    }
  });

  wrap.addEventListener('pointermove', (e) => {
    if (isDragging) {
      hideTooltip();
      const dx = e.clientX - prevPointer.x;
      const dy = e.clientY - prevPointer.y;
      targetRotY += dx * 0.008;
      targetRotX = Math.max(-0.48, Math.min(0.48, targetRotX + dy * 0.006));
      prevPointer = { x: e.clientX, y: e.clientY };
      return;
    }

    hoveredLabel = getHitSkillLabel(e.clientX, e.clientY);
    wrap.style.cursor = hoveredLabel ? 'pointer' : 'grab';
    if (hoveredLabel && e.pointerType !== 'touch') {
      updateTooltip(hoveredLabel, e.clientX, e.clientY);
    } else {
      hideTooltip();
    }

    const rect = wrap.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    targetRotY = -0.22 + nx * 0.36;
    targetRotX = 0.08 + ny * 0.22;
  });

  wrap.addEventListener('pointerleave', () => {
    hoveredLabel = null;
    hideTooltip();
    wrap.style.cursor = 'grab';
    if (!isDragging) {
      targetRotY = -0.22;
      targetRotX = 0.08;
    }
  });

  if (replayBtn) {
    replayBtn.addEventListener('click', () => {
      buildStartTime = performance.now();
    });
  }

  if (explodeBtn) {
    explodeBtn.addEventListener('click', () => {
      isExploded = !isExploded;
      explodeBtn.setAttribute('aria-pressed', String(isExploded));
      explodeBtn.textContent = isExploded ? 'Stack' : 'Explode';
    });
  }

  function easeConverge(t) {
    if (t <= 0) return 0;
    if (t >= 1) return 1;
    return 1 - Math.pow(1 - t, 4);
  }

  function animate(now) {
    const elapsedSec = (now - buildStartTime) / 1000;
    const totalSec = now / 1000;

    const scrollNorm = prefersReducedMotion ? 0 : Math.min(1, window.scrollY / 650);
    const scrollSpread = scrollNorm * 0.32;
    const targetExplode = isExploded ? 1 : scrollSpread;
    explodeProgress += (targetExplode - explodeProgress) * 0.075;

    const idleSwayY = prefersReducedMotion ? 0 : Math.sin(totalSec * 0.4) * 0.09;
    const scrollRotY = scrollNorm * 0.48;
    currentRotY += (targetRotY + idleSwayY + scrollRotY - currentRotY) * 0.07;
    currentRotX += (targetRotX - scrollNorm * 0.14 - currentRotX) * 0.07;
    cluster.rotation.y = currentRotY;
    cluster.rotation.x = currentRotX;
    cluster.position.y = scrollNorm * 0.18;

    if (tooltip && tooltipVisible && !prefersReducedMotion) {
      tooltipCurrentX += (tooltipTargetX - tooltipCurrentX) * 0.22;
      tooltipCurrentY += (tooltipTargetY - tooltipCurrentY) * 0.22;
      tooltip.style.transform = `translate3d(${tooltipCurrentX.toFixed(1)}px, ${tooltipCurrentY.toFixed(1)}px, 0) scale(1)`;
    }

    blocks.forEach((block) => {
      const { group, mat, plateMats, spec, phase } = block;
      const entryDuration = 0.85;
      const localT = prefersReducedMotion
        ? 1
        : Math.max(0, Math.min(1, (elapsedSec - spec.delay) / entryDuration));
      const converge = easeConverge(localT);
      const remain = 1 - converge;

      const tx = THREE.MathUtils.lerp(spec.stackedPos[0], spec.explodedPos[0], explodeProgress);
      const ty = THREE.MathUtils.lerp(spec.stackedPos[1], spec.explodedPos[1], explodeProgress);
      const tz = THREE.MathUtils.lerp(spec.stackedPos[2], spec.explodedPos[2], explodeProgress);

      const px = tx + remain * spec.entryOffset[0];
      const py = ty + remain * spec.entryOffset[1];
      const pz = tz + remain * spec.entryOffset[2];

      const settleWeight = localT >= 0.85 ? Math.min(1, (localT - 0.85) / 0.15) : 0;
      const floatY = prefersReducedMotion ? 0 : Math.sin(totalSec * 0.9 + phase) * 0.04 * settleWeight;
      const floatX = prefersReducedMotion ? 0 : Math.cos(totalSec * 0.7 + phase) * 0.016 * settleWeight;
      const rotFloatX = prefersReducedMotion ? 0 : Math.sin(totalSec * 0.65 + phase) * 0.032 * settleWeight;
      const rotFloatY = prefersReducedMotion ? 0 : Math.cos(totalSec * 0.55 + phase) * 0.044 * settleWeight;

      const targetScale = hoveredLabel === spec.label ? 1.07 : (0.82 + 0.18 * converge);
      block.hoverScale += (targetScale - block.hoverScale) * 0.14;
      group.scale.setScalar(block.hoverScale);

      group.position.set(px + floatX, py + floatY, pz);
      group.rotation.set(
        spec.baseRot[0] + rotFloatX + remain * spec.entryRot[0],
        spec.baseRot[1] + rotFloatY + remain * spec.entryRot[1],
        spec.baseRot[2] + remain * spec.entryRot[2]
      );

      const alpha = localT <= 0 ? 0 : Math.min(1, localT / 0.35);
      mat.opacity = alpha;
      mat.transparent = alpha < 0.99;
      plateMats.forEach((pm) => { pm.opacity = alpha; });
    });

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
}

document.addEventListener('DOMContentLoaded', () => {
  initHero3DScene();
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasFinePointer = window.matchMedia('(pointer: fine)').matches;

  const liveIstTimeEl = document.getElementById('liveIstTime');
  if (liveIstTimeEl) {
    const istFormatter = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
    const updateIstClock = () => {
      liveIstTimeEl.textContent = istFormatter.format(new Date());
    };
    updateIstClock();
    setInterval(updateIstClock, 1000);
  }

  const globalToast = document.getElementById('globalToast');
  let toastTimer = null;
  function showToast(message) {
    if (!globalToast) return;
    globalToast.textContent = message;
    globalToast.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      globalToast.classList.remove('is-visible');
    }, 2200);
  }

  const siteHeader = document.getElementById('top');
  const scrollProgressBar = document.getElementById('scrollProgressBar');
  const sectionTracker = document.getElementById('sectionTracker');
  const siteFooter = document.getElementById('siteFooter');
  const footerWatermark = document.getElementById('footerWatermark');

  const TRACKED_SECTIONS = [
    { id: 'hero', label: '01 / 06 • INTRO' },
    { id: 'work', label: '02 / 06 • PROJECTS' },
    { id: 'skills', label: '03 / 06 • SKILLS' },
    { id: 'experience', label: '04 / 06 • EXPERIENCE' },
    { id: 'education', label: '05 / 06 • EDUCATION' },
    { id: 'contact', label: '06 / 06 • CONTACT' }
  ].map((item) => ({ ...item, el: document.getElementById(item.id) })).filter((item) => item.el);

  let scrollTicking = false;
  let lastTrackerText = '';

  function updateScrollEffects() {
    scrollTicking = false;
    const scrollY = window.scrollY;

    if (siteHeader) {
      siteHeader.classList.toggle('is-scrolled', scrollY > 12);
    }

    if (scrollProgressBar) {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.max(0, Math.min(1, scrollY / maxScroll));
      scrollProgressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    if (sectionTracker && TRACKED_SECTIONS.length > 0) {
      let nextLabel = TRACKED_SECTIONS[0].label;
      if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40) {
        nextLabel = TRACKED_SECTIONS[TRACKED_SECTIONS.length - 1].label;
      } else {
        const threshold = window.innerHeight * 0.42;
        for (let i = 0; i < TRACKED_SECTIONS.length; i += 1) {
          if (TRACKED_SECTIONS[i].el.getBoundingClientRect().top <= threshold) {
            nextLabel = TRACKED_SECTIONS[i].label;
          }
        }
      }
      if (nextLabel !== lastTrackerText) {
        lastTrackerText = nextLabel;
        sectionTracker.textContent = nextLabel;
      }
    }

    if (siteFooter && footerWatermark) {
      if (prefersReducedMotion) {
        footerWatermark.style.setProperty('--wm-y', '0%');
      } else {
        const footerRect = siteFooter.getBoundingClientRect();
        const visibleRatio = Math.max(
          0,
          Math.min(1, (window.innerHeight - footerRect.top) / Math.max(120, footerRect.height))
        );
        const shiftPct = (1 - visibleRatio) * 24;
        footerWatermark.style.setProperty('--wm-y', `${shiftPct.toFixed(2)}%`);
      }
    }
  }

  function requestScrollUpdate() {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(updateScrollEffects);
    }
  }

  updateScrollEffects();
  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  window.addEventListener('resize', requestScrollUpdate, { passive: true });

  if (siteFooter && footerWatermark && hasFinePointer && !prefersReducedMotion) {
    siteFooter.addEventListener('pointermove', (e) => {
      const wmRect = footerWatermark.getBoundingClientRect();
      footerWatermark.style.setProperty('--mx', `${(e.clientX - wmRect.left).toFixed(1)}px`);
      footerWatermark.style.setProperty('--my', `${(e.clientY - wmRect.top).toFixed(1)}px`);
      siteFooter.classList.add('is-spotlight');
    });

    siteFooter.addEventListener('pointerleave', () => {
      siteFooter.classList.remove('is-spotlight');
    });
  }

  document.querySelectorAll('.btn-dark, .btn-mint, .voltage-email').forEach((el) => {
    el.classList.add('magnetic-btn');
    if (!hasFinePointer || prefersReducedMotion) return;

    el.addEventListener('pointermove', (e) => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;
      const dx = Math.max(-4, Math.min(4, relX * 8));
      const dy = Math.max(-4, Math.min(4, relY * 8));
      el.style.setProperty('--mag-x', `${dx.toFixed(2)}px`);
      el.style.setProperty('--mag-y', `${dy.toFixed(2)}px`);
    });

    el.addEventListener('pointerleave', () => {
      el.style.removeProperty('--mag-x');
      el.style.removeProperty('--mag-y');
    });
  });

  const skillsList = document.querySelector('#skills .skills-list');
  if (skillsList) {
    const skillPills = Array.from(skillsList.querySelectorAll('.skill-pill[data-skill-group]'));
    const clearSkillHighlight = () => {
      skillPills.forEach((pill) => {
        pill.classList.remove('is-highlighted', 'is-dimmed');
      });
    };

    skillPills.forEach((pill) => {
      pill.addEventListener('mouseenter', () => {
        const group = pill.dataset.skillGroup;
        skillPills.forEach((other) => {
          const isMatch = other.dataset.skillGroup === group;
          other.classList.toggle('is-highlighted', isMatch);
          other.classList.toggle('is-dimmed', !isMatch);
        });
      });

      pill.addEventListener('mouseleave', clearSkillHighlight);
    });

    skillsList.addEventListener('mouseleave', clearSkillHighlight);
  }

  document.querySelectorAll('.dev-console').forEach((consoleEl) => {
    const projKey = consoleEl.dataset.project;
    const codeTarget = consoleEl.querySelector('.dev-code-target');
    const tabs = consoleEl.querySelectorAll('.dev-tab');
    const copyBtn = consoleEl.querySelector('.copy-code-btn');
    const runBtn = consoleEl.querySelector('.run-query-btn');
    const resultPanel = consoleEl.querySelector('.query-result-panel');
    let currentTab = 'stack';
    let queryTimer = null;

    const resetQueryState = () => {
      if (queryTimer) {
        clearTimeout(queryTimer);
        queryTimer = null;
      }
      if (runBtn) {
        runBtn.disabled = false;
        runBtn.textContent = '▶ Run Query';
      }
      if (resultPanel) {
        resultPanel.hidden = true;
        resultPanel.classList.remove('is-visible');
      }
    };

    const setTab = (tabKey) => {
      currentTab = tabKey;
      if (codeTarget && PROJECT_SNIPPETS[projKey] && PROJECT_SNIPPETS[projKey][tabKey]) {
        codeTarget.textContent = PROJECT_SNIPPETS[projKey][tabKey];
      }
      tabs.forEach((t) => {
        const active = t.dataset.consoleTab === tabKey;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      if (runBtn) {
        runBtn.hidden = tabKey !== 'query';
      }
      if (tabKey !== 'query') {
        resetQueryState();
      }
    };

    setTab('stack');

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => setTab(tab.dataset.consoleTab));
    });

    if (runBtn && resultPanel) {
      runBtn.addEventListener('click', () => {
        const resultData = QUERY_RESULTS[projKey];
        if (!resultData || runBtn.disabled) return;
        if (queryTimer) clearTimeout(queryTimer);

        runBtn.disabled = true;
        runBtn.textContent = 'Running...';
        resultPanel.classList.remove('is-visible');

        queryTimer = setTimeout(() => {
          queryTimer = null;
          const headCells = resultData.columns.map((col) => `<th>${col}</th>`).join('');
          const bodyRows = resultData.rows
            .map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`)
            .join('');

          resultPanel.innerHTML =
            `<div class="query-result-head"><span class="query-result-badge">${resultData.badge}</span></div>` +
            `<div class="query-table-wrap"><table class="query-table"><thead><tr>${headCells}</tr></thead><tbody>${bodyRows}</tbody></table></div>`;

          resultPanel.hidden = false;
          requestAnimationFrame(() => {
            resultPanel.classList.add('is-visible');
          });
          runBtn.disabled = false;
          runBtn.textContent = '▶ Run Query';
        }, 260);
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const text = PROJECT_SNIPPETS[projKey]?.[currentTab] || '';
        try {
          await navigator.clipboard.writeText(text);
        } catch {
          const temp = document.createElement('textarea');
          temp.value = text;
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          temp.remove();
        }
        copyBtn.textContent = 'Copied';
        showToast('Snippet copied to clipboard');
        setTimeout(() => { copyBtn.textContent = 'Copy'; }, 1600);
      });
    }
  });
  const revealBlocks = document.querySelectorAll('.reveal-block');
  if ('IntersectionObserver' in window) {
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('is-visible', entry.isIntersecting);
        });
      },
      {
        threshold: 0.12,
        rootMargin: '-4% 0px -6% 0px'
      }
    );
    revealBlocks.forEach((el) => revealObs.observe(el));
  } else {
    revealBlocks.forEach((el) => el.classList.add('is-visible'));
  }
  function moveSlider(sliderEl, targetEl) {
    if (!sliderEl) return;
    if (!targetEl) {
      sliderEl.style.opacity = '0';
      return;
    }
    sliderEl.style.opacity = '1';
    sliderEl.style.width = `${targetEl.offsetWidth}px`;
    sliderEl.style.transform = `translate3d(${targetEl.offsetLeft}px, 0, 0)`;
  }
  const eduTabsWrap = document.getElementById('eduTabs');
  const eduSlider = document.getElementById('eduSlider');
  const eduTabs = document.querySelectorAll('.edu-tab');
  const eduPanels = document.querySelectorAll('.edu-panel');
  let activeEduTab = document.querySelector('.edu-tab.is-active');

  if (activeEduTab) {
    moveSlider(eduSlider, activeEduTab);
  }

  eduTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.eduTab;
      activeEduTab = tab;
      eduTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      moveSlider(eduSlider, tab);
      eduPanels.forEach((panel) => {
        panel.hidden = panel.dataset.eduPanel !== target;
      });
    });
  });
  const copyHeroBtn = document.getElementById('copyEmailHeroBtn');
  const copyFooterBtn = document.getElementById('copyEmailFooterBtn');
  const copyToast = document.getElementById('copyToast');

  async function copyEmail(email, sourceBtn) {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const temp = document.createElement('textarea');
      temp.value = email;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      temp.remove();
    }

    if (sourceBtn === copyHeroBtn) {
      const original = copyHeroBtn.textContent;
      copyHeroBtn.textContent = 'Copied!';
      setTimeout(() => {
        copyHeroBtn.textContent = original;
      }, 1800);
    }

    if (copyToast) {
      copyToast.classList.add('is-visible');
      setTimeout(() => {
        copyToast.classList.remove('is-visible');
      }, 2000);
    }
    showToast(`Copied ${email}`);
  }

  if (copyHeroBtn) {
    copyHeroBtn.addEventListener('click', () => copyEmail(copyHeroBtn.dataset.email, copyHeroBtn));
  }
  if (copyFooterBtn) {
    copyFooterBtn.addEventListener('click', () => copyEmail(copyFooterBtn.dataset.email, copyFooterBtn));
  }
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('senderName').value.trim();
      const email = document.getElementById('senderEmail').value.trim();
      const brief = document.getElementById('senderBrief').value.trim();

      if (!name || !email || !email.includes('@') || !brief) {
        formStatus.textContent = 'Please fill in your name, a valid email, and a message.';
        return;
      }

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nReply-To: ${email}\n\nMessage:\n${brief}`);
      window.location.href = `mailto:ajitrathod0805@gmail.com?subject=${subject}&body=${body}`;

      formStatus.textContent = 'Opening your email app to send to ajitrathod0805@gmail.com...';
      contactForm.reset();
    });
  }
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');

  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = !mobileNav.hidden;
      mobileNav.hidden = isOpen;
      mobileMenuBtn.setAttribute('aria-expanded', String(!isOpen));
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.hidden = true;
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }
  const sections = document.querySelectorAll('main > section[id]');
  const navPill = document.getElementById('navPill');
  const navSlider = document.getElementById('navSlider');
  const navLinks = document.querySelectorAll('.nav-link');
  let activeNavLink = null;
  let scrollLockUntil = 0;

  function setActiveNav(link) {
    activeNavLink = link || null;
    navLinks.forEach((l) => l.classList.toggle('is-active', l === link));
    moveSlider(navSlider, activeNavLink);
  }

  if (navPill) {
    navLinks.forEach((link) => {
      link.addEventListener('mouseenter', () => {
        navLinks.forEach((l) => l.classList.toggle('is-hovered', l === link));
        moveSlider(navSlider, link);
      });

      link.addEventListener('click', () => {
        scrollLockUntil = performance.now() + 750;
        setActiveNav(link);
      });
    });

    navPill.addEventListener('mouseleave', () => {
      navLinks.forEach((l) => l.classList.remove('is-hovered'));
      moveSlider(navSlider, activeNavLink);
    });
  }

  const navObserver = new IntersectionObserver(
    (entries) => {
      if (performance.now() < scrollLockUntil) return;
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const activeId = entry.target.id;
          if (activeId === 'hero' || activeId === 'contact') {
            setActiveNav(null);
            return;
          }
          const matched = Array.from(navLinks).find(
            (link) => link.getAttribute('href') === `#${activeId}`
          );
          if (matched) setActiveNav(matched);
        }
      });
    },
    { rootMargin: '-35% 0px -55% 0px' }
  );

  sections.forEach((sec) => navObserver.observe(sec));

  window.addEventListener('resize', () => {
    moveSlider(navSlider, activeNavLink);
    if (activeEduTab) moveSlider(eduSlider, activeEduTab);
  });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      moveSlider(navSlider, activeNavLink);
      if (activeEduTab) moveSlider(eduSlider, activeEduTab);
    });
  }
  const openResumeBtn = document.getElementById('openResumeFullscreenBtn');
  const resumeDocPreviewBtn = document.getElementById('resumeDocPreviewBtn');
  const closeResumeBtn = document.getElementById('closeResumeFullscreenBtn');
  const resumeModal = document.getElementById('resumeFullscreenModal');
  let resumeLastFocus = null;

  function openResumeFullscreen() {
    if (!resumeModal) return;
    resumeLastFocus = document.activeElement;
    resumeModal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (closeResumeBtn) closeResumeBtn.focus();
  }

  function closeResumeFullscreen() {
    if (!resumeModal || resumeModal.hidden) return;
    resumeModal.hidden = true;
    document.body.style.overflow = '';
    if (resumeLastFocus && typeof resumeLastFocus.focus === 'function') {
      resumeLastFocus.focus();
    }
  }

  if (openResumeBtn) {
    openResumeBtn.addEventListener('click', openResumeFullscreen);
  }
  if (resumeDocPreviewBtn) {
    resumeDocPreviewBtn.addEventListener('click', () => {
      if (openResumeBtn) openResumeBtn.click();
      else openResumeFullscreen();
    });
  }
  if (closeResumeBtn) {
    closeResumeBtn.addEventListener('click', closeResumeFullscreen);
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeResumeFullscreen();
      closeSkillModal();
    }
  });
  const skillModal = document.getElementById('skillModal');
  const closeSkillBtn = document.getElementById('closeSkillModalBtn');
  const skillSwitcher = document.getElementById('skillModalSwitcher');

  if (closeSkillBtn) {
    closeSkillBtn.addEventListener('click', closeSkillModal);
  }
  if (skillModal) {
    skillModal.addEventListener('click', (e) => {
      if (e.target === skillModal) closeSkillModal();
    });
  }
  if (skillSwitcher) {
    skillSwitcher.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-skill-switch]');
      if (btn) openSkillModal(btn.dataset.skillSwitch);
    });
  }

  const themeBtn = document.getElementById('themeToggleBtn');
  const themeLabel = themeBtn ? themeBtn.querySelector('.theme-label') : null;
  const rootEl = document.documentElement;

  function applyTheme(theme) {
    const isDark = theme === 'dark';
    if (isDark) {
      rootEl.setAttribute('data-theme', 'dark');
    } else {
      rootEl.removeAttribute('data-theme');
    }
    if (themeLabel) {
      themeLabel.textContent = isDark ? 'Light' : 'Dark';
    }
    if (typeof window.update3DTheme === 'function') {
      window.update3DTheme(isDark);
    }
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      return;
    }
  }

  let savedTheme = 'light';
  try {
    savedTheme = localStorage.getItem('portfolio-theme') || 'light';
  } catch {
    savedTheme = 'light';
  }
  applyTheme(savedTheme);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = rootEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  }
});
