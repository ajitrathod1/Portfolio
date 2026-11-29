'use strict';

/**
 * Resume-Verified Implementation Specs for Ajit's Projects
 */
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
- Sales reports using GROUP BY, JOINs, and aggregate queries`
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
- Most-issued books and defaulters reports using JOINs & GROUP BY`
  }
};

/**
 * Rounded 3D Building Blocks Scene (Three.js + Canvas2D Fallback)
 */
function initHero3DScene() {
  const wrap = document.getElementById('hero3dWrap');
  const canvas = document.getElementById('hero3dCanvas');
  const replayBtn = document.getElementById('replayBuildBtn');
  const explodeBtn = document.getElementById('toggleExplodeBtn');
  if (!wrap || !canvas) return;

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
      color: 0xffffff,
      textColor: '#111111',
      accentColor: '#111111',
      roughness: 0.48,
      metalness: 0.04,
      stackedPos: [-0.70, -0.82, 0.10],
      explodedPos: [-0.96, -0.94, 0.36],
      dropHeight: 1.25,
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
      color: 0x0b0c0e,
      textColor: '#ffffff',
      accentColor: '#c6fabd',
      roughness: 0.40,
      metalness: 0.22,
      stackedPos: [0.66, -0.76, -0.08],
      explodedPos: [0.94, -0.88, -0.26],
      dropHeight: 1.32,
      baseRot: [-0.02, -0.18, 0.0],
      delay: 0.14
    },
    {
      shape: 'hex',
      label: 'JDBC',
      sub: 'ACID • TXN',
      size: [1.18, 1.06, 0.92],
      radius: 0.14,
      color: 0xb8895a,
      textColor: '#111111',
      accentColor: '#111111',
      roughness: 0.52,
      metalness: 0.05,
      stackedPos: [-0.42, 0.06, 0.16],
      explodedPos: [-0.82, 0.16, 0.44],
      dropHeight: 1.38,
      baseRot: [0.02, 0.12, 0.04],
      delay: 0.28
    },
    {
      shape: 'capsule',
      label: 'REST',
      sub: 'API • JSON',
      size: [1.36, 0.72, 0.88],
      radius: 0.16,
      color: 0x9be894,
      textColor: '#111111',
      accentColor: '#111111',
      roughness: 0.40,
      metalness: 0.06,
      stackedPos: [0.74, 0.08, 0.02],
      explodedPos: [0.98, 0.20, 0.26],
      dropHeight: 1.44,
      baseRot: [-0.02, -0.14, -0.04],
      delay: 0.42
    },
    {
      shape: 'octagon',
      label: 'DSA',
      sub: 'ALGO',
      size: [1.08, 1.02, 0.86],
      radius: 0.14,
      color: 0x24262b,
      textColor: '#ffffff',
      accentColor: '#f7e800',
      roughness: 0.34,
      metalness: 0.48,
      stackedPos: [-0.10, 0.88, 0.02],
      explodedPos: [-0.36, 1.08, -0.20],
      dropHeight: 1.48,
      baseRot: [0.02, 0.16, 0.0],
      delay: 0.56
    },
    {
      shape: 'disc',
      label: 'SQL',
      sub: 'INDEX',
      size: [0.88, 0.88, 0.54],
      radius: 0.14,
      color: 0xf2dc00,
      textColor: '#111111',
      accentColor: '#111111',
      roughness: 0.28,
      metalness: 0.20,
      stackedPos: [0.74, 0.86, 0.22],
      explodedPos: [0.98, 1.06, 0.46],
      dropHeight: 1.52,
      baseRot: [-0.04, -0.22, 0.0],
      delay: 0.70
    }
  ];

  if (typeof window.THREE === 'undefined') {
    const ctx = canvas.getContext('2d');
    let t = 0;
    let isExploded = false;

    const resize2D = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = wrap.clientWidth * dpr;
      canvas.height = wrap.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize2D();
    window.addEventListener('resize', resize2D);

    const colors2D = ['#ffffff', '#0b0c0e', '#b8895a', '#9be894', '#24262b', '#f2dc00'];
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

      offsets.forEach(([ox, oy], i) => {
        const bob = prefersReducedMotion ? 0 : Math.sin(t + i * 1.1) * 6 * fit;
        const bw = (i === 5 ? 74 : 104) * fit;
        const bh = (i === 5 ? 68 : 74) * fit;
        const tc = i === 1 || i === 4 ? '#ffffff' : '#111111';
        drawRoundedBox(cx + ox - bw / 2, cy + oy + bob - bh / 2, bw, bh, 16 * fit, colors2D[i], labels2D[i], tc);
      });

      requestAnimationFrame(render2D);
    }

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
    texCanvas.width = 512;
    texCanvas.height = 360;
    const c = texCanvas.getContext('2d');
    c.clearRect(0, 0, texCanvas.width, texCanvas.height);

    if (compact) {
      c.fillStyle = textColor;
      c.globalAlpha = 0.78;
      c.font = '700 84px "JetBrains Mono", monospace';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText(label, 256, 180);
    } else {
      c.fillStyle = accentColor;
      c.beginPath();
      c.arc(54, 60, 10, 0, Math.PI * 2);
      c.fill();

      c.fillStyle = textColor;
      c.font = '700 104px "JetBrains Mono", monospace';
      c.textAlign = 'left';
      c.textBaseline = 'middle';
      c.fillText(label, 48, 178);

      c.globalAlpha = 0.72;
      c.font = '500 34px "JetBrains Mono", monospace';
      c.fillText(sub, 52, 278);
    }

    const texture = new THREE.CanvasTexture(texCanvas);
    texture.encoding = THREE.sRGBEncoding;
    texture.anisotropy = 4;
    return texture;
  }

  const cluster = new THREE.Group();
  cluster.position.set(0.0, 0.0, 0);
  scene.add(cluster);

  const blocks = [];

  BLOCK_SPECS.forEach((spec, idx) => {
    const group = new THREE.Group();

    const geom = createShapeGeometry(spec);
    const mat = new THREE.MeshStandardMaterial({
      color: spec.color,
      roughness: spec.roughness,
      metalness: spec.metalness,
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

    cluster.add(group);
    blocks.push({
      group,
      mat,
      plateMats,
      spec,
      phase: idx * 1.15
    });
  });

  function handleResize() {
    const width = wrap.clientWidth;
    const height = wrap.clientHeight;
    if (!width || !height) return;
    const aspect = width / height;
    camera.aspect = aspect;
    // Pull camera back on narrower aspect ratios so shapes and floor shadow stay inside canvas
    camera.position.z = aspect < 1.15
      ? Math.min(10.2, 7.65 * (1.15 / Math.max(0.68, aspect)))
      : 7.65;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  }
  handleResize();
  window.addEventListener('resize', handleResize);

  let buildStartTime = performance.now();
  let isExploded = false;
  let explodeProgress = 0;

  let targetRotY = -0.22;
  let targetRotX = 0.08;
  let currentRotY = -0.22;
  let currentRotX = 0.08;
  let isDragging = false;
  let prevPointer = { x: 0, y: 0 };

  wrap.addEventListener('pointerdown', (e) => {
    isDragging = true;
    prevPointer = { x: e.clientX, y: e.clientY };
  });

  window.addEventListener('pointerup', () => {
    isDragging = false;
  });

  wrap.addEventListener('pointermove', (e) => {
    if (isDragging) {
      const dx = e.clientX - prevPointer.x;
      const dy = e.clientY - prevPointer.y;
      targetRotY += dx * 0.008;
      targetRotX = Math.max(-0.48, Math.min(0.48, targetRotX + dy * 0.006));
      prevPointer = { x: e.clientX, y: e.clientY };
      return;
    }

    const rect = wrap.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    targetRotY = -0.22 + nx * 0.36;
    targetRotX = 0.08 + ny * 0.22;
  });

  wrap.addEventListener('pointerleave', () => {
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

  function easeBlockDrop(t) {
    if (t <= 0) return 0;
    if (t >= 1) return 1;
    if (t < 0.78) {
      const k = t / 0.78;
      return k * k * k;
    }
    const s = (t - 0.78) / 0.22;
    return 1 - Math.sin(s * Math.PI) * 0.04;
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

    blocks.forEach(({ group, mat, plateMats, spec, phase }) => {
      const dropDuration = 0.62;
      const localT = prefersReducedMotion
        ? 1
        : Math.max(0, Math.min(1, (elapsedSec - spec.delay) / dropDuration));
      const dropProgress = easeBlockDrop(localT);

      const tx = THREE.MathUtils.lerp(spec.stackedPos[0], spec.explodedPos[0], explodeProgress);
      const ty = THREE.MathUtils.lerp(spec.stackedPos[1], spec.explodedPos[1], explodeProgress);
      const tz = THREE.MathUtils.lerp(spec.stackedPos[2], spec.explodedPos[2], explodeProgress);

      const py = ty + (1 - dropProgress) * spec.dropHeight;

      const settleWeight = localT >= 0.9 ? Math.min(1, (localT - 0.9) / 0.1) : 0;
      const floatY = prefersReducedMotion ? 0 : Math.sin(totalSec * 0.9 + phase) * 0.04 * settleWeight;
      const floatX = prefersReducedMotion ? 0 : Math.cos(totalSec * 0.7 + phase) * 0.016 * settleWeight;
      const rotFloatX = prefersReducedMotion ? 0 : Math.sin(totalSec * 0.65 + phase) * 0.032 * settleWeight;
      const rotFloatY = prefersReducedMotion ? 0 : Math.cos(totalSec * 0.55 + phase) * 0.044 * settleWeight;

      group.position.set(tx + floatX, py + floatY, tz);
      group.rotation.set(
        spec.baseRot[0] + rotFloatX,
        spec.baseRot[1] + rotFloatY,
        spec.baseRot[2]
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

  // Project Consoles (Stack & DB / API & Reports tabs)
  document.querySelectorAll('.dev-console').forEach((consoleEl) => {
    const projKey = consoleEl.dataset.project;
    const codeTarget = consoleEl.querySelector('.dev-code-target');
    const tabs = consoleEl.querySelectorAll('.dev-tab');
    const copyBtn = consoleEl.querySelector('.copy-code-btn');
    let currentTab = 'stack';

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
    };

    setTab('stack');

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => setTab(tab.dataset.consoleTab));
    });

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
        setTimeout(() => { copyBtn.textContent = 'Copy'; }, 1600);
      });
    }
  });

  // Scroll-In and Scroll-Out Animations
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

  // Fluid iPhone-Style Spring Pill Slider Helper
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

  // Education Tabs Switcher with iPhone Fluid Slider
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

  // One-click Email Copy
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
  }

  if (copyHeroBtn) {
    copyHeroBtn.addEventListener('click', () => copyEmail(copyHeroBtn.dataset.email, copyHeroBtn));
  }
  if (copyFooterBtn) {
    copyFooterBtn.addEventListener('click', () => copyEmail(copyFooterBtn.dataset.email, copyFooterBtn));
  }

  // Working Mailto Contact Form Handler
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

  // Mobile Menu Drawer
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

  // Fluid iPhone-Style Navbar Pill Highlight (Glides smoothly on scroll, hover & click)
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

  // Fullscreen Resume PDF Viewer Modal
  const openResumeBtn = document.getElementById('openResumeFullscreenBtn');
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
  if (closeResumeBtn) {
    closeResumeBtn.addEventListener('click', closeResumeFullscreen);
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeResumeFullscreen();
  });

  // Light / Dark Grid Theme Toggle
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
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // ignore storage errors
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
