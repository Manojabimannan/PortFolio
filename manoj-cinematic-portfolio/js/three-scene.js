(function initCinematicBackground() {
  const canvas = document.getElementById('canvas-bg');
  if (!canvas || typeof THREE === 'undefined') return;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x030818, 0.008);

  const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 1200);
  camera.position.set(0, 12, 42);

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // ── Glitter / star field (Marvel cosmic feel) ──
  const glitterCount = 5000;
  const gPos = new Float32Array(glitterCount * 3);
  const gCol = new Float32Array(glitterCount * 3);
  const gTwinkle = new Float32Array(glitterCount);

  for (let i = 0; i < glitterCount; i++) {
    gPos[i * 3] = (Math.random() - 0.5) * 200;
    gPos[i * 3 + 1] = (Math.random() - 0.5) * 120;
    gPos[i * 3 + 2] = (Math.random() - 0.5) * 100 - 20;

    const hue = Math.random();
    if (hue < 0.5) {
      gCol[i * 3] = 0; gCol[i * 3 + 1] = 0.7 + Math.random() * 0.3; gCol[i * 3 + 2] = 1;
    } else if (hue < 0.75) {
      gCol[i * 3] = 0.6; gCol[i * 3 + 1] = 0.3; gCol[i * 3 + 2] = 1;
    } else {
      gCol[i * 3] = 1; gCol[i * 3 + 1] = 0.75; gCol[i * 3 + 2] = 0.2;
    }
    gTwinkle[i] = Math.random() * Math.PI * 2;
  }

  const glitterGeo = new THREE.BufferGeometry();
  glitterGeo.setAttribute('position', new THREE.BufferAttribute(gPos, 3));
  glitterGeo.setAttribute('color', new THREE.BufferAttribute(gCol, 3));

  const glitterMat = new THREE.PointsMaterial({
    size: 0.22,
    vertexColors: true,
    transparent: true,
    opacity: 0.9,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true
  });
  const glitter = new THREE.Points(glitterGeo, glitterMat);
  scene.add(glitter);

  // ── Holographic grid floor (Iron Man HUD style) ──
  const grid = new THREE.GridHelper(160, 50, 0x00e5ff, 0x0a1628);
  grid.position.y = -28;
  grid.material.opacity = 0.35;
  grid.material.transparent = true;
  scene.add(grid);

  const grid2 = new THREE.GridHelper(160, 10, 0xffd700, 0x0a1628);
  grid2.position.y = -27.9;
  grid2.material.opacity = 0.08;
  grid2.material.transparent = true;
  scene.add(grid2);

  // ── Energy rings (Arc Reactor / portal) ──
  function makeRing(r, color, op, tube) {
    const m = new THREE.Mesh(
      new THREE.TorusGeometry(r, tube || 0.05, 12, 128),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: op })
    );
    m.rotation.x = Math.PI / 2.1;
    return m;
  }

  const rings = [
    makeRing(20, 0x00e5ff, 0.35, 0.06),
    makeRing(26, 0x6366f1, 0.2, 0.04),
    makeRing(32, 0xffd700, 0.12, 0.03),
    makeRing(38, 0x00ffc8, 0.08, 0.025)
  ];
  rings.forEach((r) => scene.add(r));

  // ── 3D Laptop wireframe ──
  function createLaptop() {
    const g = new THREE.Group();
    const base = new THREE.Mesh(
      new THREE.BoxGeometry(5, 0.3, 3.5),
      new THREE.MeshBasicMaterial({ color: 0x00e5ff, wireframe: true, transparent: true, opacity: 0.35 })
    );
    const screen = new THREE.Mesh(
      new THREE.BoxGeometry(5, 3.2, 0.15),
      new THREE.MeshBasicMaterial({ color: 0x6366f1, wireframe: true, transparent: true, opacity: 0.4 })
    );
    screen.position.set(0, 1.6, -1.6);
    screen.rotation.x = -0.35;
    g.add(base, screen);
    g.position.set(-18, -5, -8);
    g.rotation.y = 0.4;
    return g;
  }

  // ── 3D Server rack wireframe ──
  function createServer() {
    const g = new THREE.Group();
    for (let i = 0; i < 4; i++) {
      const unit = new THREE.Mesh(
        new THREE.BoxGeometry(2.5, 0.7, 1.8),
        new THREE.MeshBasicMaterial({ color: 0xa855f7, wireframe: true, transparent: true, opacity: 0.3 })
      );
      unit.position.y = i * 0.85 - 1.2;
      g.add(unit);
    }
    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(2.7, 3.8, 2),
      new THREE.MeshBasicMaterial({ color: 0x00ffc8, wireframe: true, transparent: true, opacity: 0.15 })
    );
    g.add(frame);
    g.position.set(20, -8, -12);
    g.rotation.y = -0.5;
    return g;
  }

  const laptop3d = createLaptop();
  const server3d = createServer();
  scene.add(laptop3d, server3d);

  // ── Floating code brackets { } ──
  const brackets = [];
  const bracketGeo = new THREE.TorusGeometry(1.2, 0.08, 6, 16, Math.PI);
  for (let i = 0; i < 6; i++) {
    const b = new THREE.Mesh(
      bracketGeo,
      new THREE.MeshBasicMaterial({ color: i % 2 ? 0xffd700 : 0x00e5ff, transparent: true, opacity: 0.25 })
    );
    b.position.set((Math.random() - 0.5) * 50, (Math.random() - 0.5) * 25, (Math.random() - 0.5) * 30);
    b.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
    b.userData = { rs: (Math.random() - 0.5) * 0.012, fs: Math.random() * 0.4 + 0.2, fo: Math.random() * 6.28 };
    brackets.push(b);
    scene.add(b);
  }

  // ── Data hexagons (tech nodes) ──
  const hexes = [];
  const hexGeo = new THREE.CylinderGeometry(1, 1, 0.2, 6);
  for (let i = 0; i < 10; i++) {
    const h = new THREE.Mesh(
      hexGeo,
      new THREE.MeshBasicMaterial({ color: 0x00e5ff, wireframe: true, transparent: true, opacity: 0.2 })
    );
    h.rotation.x = Math.PI / 2;
    h.position.set((Math.random() - 0.5) * 70, (Math.random() - 0.5) * 30, (Math.random() - 0.5) * 40);
    h.userData = { rs: Math.random() * 0.008 + 0.002, fo: Math.random() * 6.28 };
    hexes.push(h);
    scene.add(h);
  }

  // ── Vertical energy beams ──
  const beamCount = 24;
  const beamPos = new Float32Array(beamCount * 6);
  for (let i = 0; i < beamCount; i++) {
    const x = (Math.random() - 0.5) * 90;
    const z = (Math.random() - 0.5) * 70;
    beamPos[i * 6] = x; beamPos[i * 6 + 1] = -28;
    beamPos[i * 6 + 2] = z;
    beamPos[i * 6 + 3] = x; beamPos[i * 6 + 4] = 35;
    beamPos[i * 6 + 5] = z;
  }
  const beams = new THREE.LineSegments(
    new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(beamPos, 3)),
    new THREE.LineBasicMaterial({ color: 0x00ffc8, transparent: true, opacity: 0.07 })
  );
  scene.add(beams);

  let mouseX = 0, mouseY = 0, time = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  function animate() {
    requestAnimationFrame(animate);
    time += 0.012;

    glitter.rotation.y += 0.0003;
    glitter.rotation.x += 0.0001;

    rings.forEach((r, i) => { r.rotation.z += 0.002 * (i % 2 === 0 ? 1 : -1); });

    laptop3d.rotation.y = 0.4 + Math.sin(time * 0.3) * 0.15;
    laptop3d.position.y = -5 + Math.sin(time * 0.5) * 0.8;

    server3d.rotation.y = -0.5 + Math.cos(time * 0.25) * 0.1;
    server3d.position.y = -8 + Math.cos(time * 0.4) * 0.6;

    brackets.forEach((b) => {
      b.rotation.z += b.userData.rs;
      b.position.y += Math.sin(time * b.userData.fs + b.userData.fo) * 0.006;
    });

    hexes.forEach((h) => {
      h.rotation.z += h.userData.rs;
      h.position.y += Math.sin(time * 0.3 + h.userData.fo) * 0.005;
    });

    camera.position.x += (mouseX * 6 - camera.position.x) * 0.02;
    camera.position.y += (12 + -mouseY * 4 - camera.position.y) * 0.02;
    camera.lookAt(0, -2, 0);

    renderer.render(scene, camera);
  }

  animate();

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
})();
