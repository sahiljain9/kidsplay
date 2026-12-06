const ATTRACTIONS = [
  { id: "tramp-1", name: "SkyBounce Trampoline Park", category: "trampoline", scene: "trampoline", age: "4+ yrs", duration: "60 min", price: 22, emoji: "🤸", bg: "linear-gradient(135deg,#00c6ff,#0072ff)", desc: "40 wall-to-wall trampolines, slam-dunk hoops & giant stunt airbag." },
  { id: "tramp-2", name: "Ninja Warrior & Mega Slide", category: "trampoline", scene: "ninja", age: "6+ yrs", duration: "60 min", price: 20, emoji: "🧗", bg: "linear-gradient(135deg,#ff9a00,#ff3cac)", desc: "Suspended balance rings, warped wall & 3-lane glowing mega drop slide." },
  { id: "car-1", name: "Turbo Drift Kids Go-Karts", category: "cars", scene: "racing", age: "5+ yrs", duration: "15 min", price: 16, emoji: "🏎️", bg: "linear-gradient(135deg,#ff416c,#ff4b2b)", desc: "Electric drift karts on a glowing indoor Grand Prix track with lap timers." },
  { id: "car-2", name: "Neon Disco Bumper Cars", category: "cars", scene: "bumper", age: "4+ yrs", duration: "15 min", price: 12, emoji: "🚗", bg: "linear-gradient(135deg,#7f00ff,#e100ff)", desc: "360° spin bumper cars with LED underglow, music drops & soft bump rings." },
  { id: "car-3", name: "Mini-Racer Toddler Track", category: "cars", scene: "racing", age: "2–5 yrs", duration: "30 min", price: 10, emoji: "🚙", bg: "linear-gradient(135deg,#f7971e,#ffd200)", desc: "Safe mini electric jeeps & traffic town built specially for young drivers." },
  { id: "vr-1", name: "Cyber VR 360° Coaster Pod", category: "vr", scene: "vr", age: "7+ yrs", duration: "20 min", price: 18, emoji: "🥽", bg: "linear-gradient(135deg,#00f2fe,#4facfe)", desc: "Full-motion hydraulic VR pods with dinosaur worlds & space rollercoasters." },
  { id: "vr-2", name: "Free-Roam VR Laser Squad", category: "vr", scene: "vr", age: "8+ yrs", duration: "30 min", price: 26, emoji: "👾", bg: "linear-gradient(135deg,#43e97b,#38f9d7)", desc: "Multiplayer wireless VR arena for up to 6 players with haptic vests." },
  { id: "kids-1", name: "Rainbow Ball Pit & Castle", category: "kids", scene: "ballpit", age: "1–8 yrs", duration: "90 min", price: 14, emoji: "🏰", bg: "linear-gradient(135deg,#fa709a,#fee140)", desc: "4-story soft-play adventure castle, interactive ball cannons & toddler cove." },
  { id: "kids-2", name: "Interactive Glow Arcade", category: "kids", scene: "bumper", age: "All Ages", duration: "50 Credits", price: 15, emoji: "🕹️", bg: "linear-gradient(135deg,#667eea,#764ba2)", desc: "Claw machines, air hockey, basketball shootout & instant prize redemption." }
];

const PASSES = [
  { id: "pass-toddler", name: "Toddler Playzone Pass (1–4 yrs)", desc: "Rainbow Castle, Ball Pit & Mini-Racer Track (90 min)", price: 12 },
  { id: "pass-kids", name: "Kids All-Play Pass", desc: "Soft Play + Bumper Cars + Arcade Credits (2 hrs)", price: 18 },
  { id: "pass-tramp", name: "SkyBounce Trampoline + Ninja", desc: "Full Trampoline Park & Ninja Warrior Tower (60 min)", price: 22 },
  { id: "pass-vr", name: "Cyber VR Arena Session", desc: "360° VR Coaster + Free-Roam VR Arena (45 min)", price: 26 },
  { id: "pass-vip", name: "Mega All-Access VIP Pass", desc: "Trampoline + Drift Karts + VR + Playzone (3 hrs)", price: 35 },
  { id: "pass-adult", name: "Adult Spectator / Café Entry", desc: "Includes €3 NovaCafé coffee voucher", price: 5 }
];

const ADDONS = [
  { id: "add-socks", name: "NovaPlay Grip Socks", price: 3 },
  { id: "add-kart", name: "Extra Turbo Drift Race", price: 7 },
  { id: "add-photo", name: "VR & Action Photo Pack", price: 8 },
  { id: "add-slush", name: "Refillable Neon Slushie Cup", price: 5 }
];

const PARTIES = [
  {
    id: "party-racer",
    name: "Turbo Racer Party",
    badge: "KIDS FAVORITE",
    basePrice: 249,
    extraPerKid: 19,
    featured: false,
    perks: [
      "Up to 10 kids included (expandable to 30)",
      "2 Turbo Drift Kart races + Neon Bumper Cars",
      "Private Racing Pit Party Room for 60 min",
      "Fresh Margherita Pizzas, Juice & Dedicated Host"
    ]
  },
  {
    id: "party-glow",
    name: "SkyBounce Glow Party",
    badge: "MOST POPULAR",
    basePrice: 329,
    extraPerKid: 24,
    featured: true,
    perks: [
      "Up to 10 kids included + Free Grip Socks for all",
      "Trampoline Park + Ninja Course + Rainbow Castle",
      "UV Neon Glow Party Room + Disco Light Show",
      "Pizza Feast, Slushies, Birthday Throne & Gift Bag"
    ]
  },
  {
    id: "party-vip",
    name: "Ultimate VR & VIP Arena",
    badge: "ALL-ACCESS",
    basePrice: 449,
    extraPerKid: 32,
    featured: false,
    perks: [
      "Full access: VR Arena + Trampolines + Drift Cars",
      "Private VIP Gaming Lounge with Giant LED Wall",
      "360° Video Highlight Reel + Custom Digital Invites",
      "Gourmet Kids & Parent Platters + Party Host"
    ]
  }
];

const EVENTS = [
  { id: "ev-1", name: "Friday Neon Glow Jump Night", date: "Every Friday • 6:00 PM", price: 19, emoji: "⚡", bg: "linear-gradient(135deg,#00e5ff,#ff3cac)", desc: "Live DJ, UV laser beams, foam dodgeball & glow face paint." },
  { id: "ev-2", name: "Saturday Turbo Kart Junior Cup", date: "Saturdays • 11:00 AM", price: 24, emoji: "🏆", bg: "linear-gradient(135deg,#f7971e,#ff4b2b)", desc: "3-heat timed drift championship with podium medals for top drivers." },
  { id: "ev-3", name: "Family VR Esports Showdown", date: "Sundays • 3:00 PM", price: 28, emoji: "🎮", bg: "linear-gradient(135deg,#667eea,#00f2fe)", desc: "Parent-and-kid VR duo tournament with arcade trophy prizes." },
  { id: "ev-4", name: "Toddler Sensory Morning", date: "Mon–Thu • 9:30 AM", price: 11, emoji: "🌈", bg: "linear-gradient(135deg,#43e97b,#fa709a)", desc: "Calm lights, soft music & full castle access for ages 1–4." }
];

const CAFE_ITEMS = [
  { id: "cafe-1", name: "Stone-Baked Margherita Pizza (12\")", price: 12, emoji: "🍕", bg: "linear-gradient(135deg,#ff512f,#f09819)", desc: "Fresh mozzarella, tomato basil sauce & crispy crust." },
  { id: "cafe-2", name: "Kids Chicken Tenders & Fries Box", price: 8, emoji: "🍗", bg: "linear-gradient(135deg,#f7971e,#ffd200)", desc: "Crispy golden tenders, skin-on fries & juice carton." },
  { id: "cafe-3", name: "Berry Blast Protein Smoothie", price: 5.5, emoji: "🥤", bg: "linear-gradient(135deg,#ff3cac,#784ba0)", desc: "Blended strawberries, blueberries & yogurt." },
  { id: "cafe-4", name: "Barista Flat White & Brownie", price: 6.5, emoji: "☕", bg: "linear-gradient(135deg,#603813,#b29f94)", desc: "Double espresso flat white paired with warm fudge brownie." }
];

const TIME_SLOTS = [
  { time: "10:00 AM", spots: "14 left" },
  { time: "12:00 PM", spots: "9 left" },
  { time: "02:00 PM", spots: "6 left" },
  { time: "04:00 PM", spots: "11 left" },
  { time: "06:00 PM", spots: "18 left" }
];

const SCENE_META = {
  trampoline: { badge: "TRAMPOLINE ZONE", title: "SkyBounce Trampoline Park", desc: "40 interconnected neon trampolines, slam-dunk hoops & giant stunt airbag.", price: 22, passName: "SkyBounce Trampoline Pass" },
  racing: { badge: "CAR RACING ZONE", title: "Turbo Drift Kids Car Track", desc: "Electric drift go-karts racing around a glowing indoor speedway.", price: 16, passName: "Turbo Drift Kids Go-Karts" },
  bumper: { badge: "BUMPER ARENA", title: "Neon Disco Bumper Cars", desc: "360° glowing bumper cars spinning under disco arena lights.", price: 12, passName: "Neon Disco Bumper Cars" },
  ninja: { badge: "NINJA & SLIDES", title: "Ninja Warrior & Mega Slide Tower", desc: "Multi-level climbing tower, rainbow mega slides & floating balance rings.", price: 20, passName: "Ninja & Mega Slide Session" },
  vr: { badge: "VR GAMING ARENA", title: "Cyber VR & 360° Coaster Pod", desc: "Holographic motion pods & multiplayer wireless VR battle arena.", price: 26, passName: "Cyber VR Arena Session" },
  ballpit: { badge: "KIDS PLAYZONE", title: "Rainbow Ball Pit & Kids Castle", desc: "Colorful multi-story soft-play castle & glowing rainbow ball pit.", price: 14, passName: "Rainbow Ball Pit & Castle" }
};

let hasPythonBackend = false;
let cart = JSON.parse(localStorage.getItem("novaplay_cart") || "[]");
let bookings = JSON.parse(localStorage.getItem("novaplay_bookings") || "[]");
let appliedPromo = null;
let selectedSlot = "12:00 PM";
let selectedPayMethod = "Card";
let activeParty = null;
let activeSceneKey = "trampoline";
const passCounts = {};
const selectedAddons = new Set();

async function detectBackend() {
  try {
    const res = await fetch("/api/health");
    if (res.ok) {
      hasPythonBackend = true;
      document.getElementById("backendStatus").textContent = "● Python Live API";
      const bRes = await fetch("/api/bookings");
      if (bRes.ok) {
        bookings = await bRes.json();
        updateHeaderCounts();
      }
    }
  } catch {
    hasPythonBackend = false;
  }
}

let renderer, scene, camera, worldGroup, animObjects = [];
let autoRotate = true;
let isDragging = false;
let prevMouse = { x: 0, y: 0 };
let orbitAngle = 0.6;
let orbitPitch = 0.42;
let orbitRadius = 15;

function initThree() {
  const canvas = document.getElementById("threeCanvas");
  if (!canvas || typeof THREE === "undefined") return;

  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x070b1a, 0.025);

  camera = new THREE.PerspectiveCamera(48, canvas.clientWidth / canvas.clientHeight, 0.1, 100);

  scene.add(new THREE.AmbientLight(0xffffff, 0.7));

  const dir = new THREE.DirectionalLight(0x00e5ff, 1.1);
  dir.position.set(10, 18, 10);
  scene.add(dir);

  const pinkLight = new THREE.PointLight(0xff3cac, 1.4, 30);
  pinkLight.position.set(-8, 8, -6);
  scene.add(pinkLight);

  worldGroup = new THREE.Group();
  scene.add(worldGroup);

  resizeThree();
  window.addEventListener("resize", resizeThree);

  canvas.addEventListener("pointerdown", (e) => {
    isDragging = true;
    prevMouse = { x: e.clientX, y: e.clientY };
  });
  window.addEventListener("pointerup", () => { isDragging = false; });
  window.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    orbitAngle -= (e.clientX - prevMouse.x) * 0.008;
    orbitPitch = Math.max(0.18, Math.min(1.15, orbitPitch + (e.clientY - prevMouse.y) * 0.005));
    prevMouse = { x: e.clientX, y: e.clientY };
  });

  load3DScene("trampoline");
  animateThree();
}

function resizeThree() {
  if (!renderer || !camera) return;
  const parent = renderer.domElement.parentElement;
  const w = parent.clientWidth;
  const h = parent.clientHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}

function clearWorld() {
  while (worldGroup.children.length > 0) {
    worldGroup.remove(worldGroup.children[0]);
  }
  animObjects = [];
}

function makeFloor(color = 0x101938) {
  const floor = new THREE.Mesh(
    new THREE.CylinderGeometry(11, 11.5, 0.5, 48),
    new THREE.MeshStandardMaterial({ color, roughness: 0.45, metalness: 0.25 })
  );
  floor.position.y = -0.25;
  worldGroup.add(floor);

  const grid = new THREE.GridHelper(18, 18, 0x00e5ff, 0x1e2c5c);
  grid.position.y = 0.02;
  worldGroup.add(grid);
}

function makeKart(color) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(1.6, 0.45, 0.95),
    new THREE.MeshStandardMaterial({ color, roughness: 0.3, metalness: 0.4 })
  );
  body.position.y = 0.42;
  g.add(body);

  const seat = new THREE.Mesh(
    new THREE.BoxGeometry(0.5, 0.55, 0.65),
    new THREE.MeshStandardMaterial({ color: 0x111122 })
  );
  seat.position.set(-0.2, 0.72, 0);
  g.add(seat);

  const wheelGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.22, 16);
  wheelGeo.rotateX(Math.PI / 2);
  const wheelMat = new THREE.MeshStandardMaterial({ color: 0x181818 });
  [[-0.55, 0.24, 0.52], [0.55, 0.24, 0.52], [-0.55, 0.24, -0.52], [0.55, 0.24, -0.52]].forEach(([x, y, z]) => {
    const w = new THREE.Mesh(wheelGeo, wheelMat);
    w.position.set(x, y, z);
    g.add(w);
  });
  return g;
}

function load3DScene(key) {
  activeSceneKey = key;
  clearWorld();
  makeFloor();

  if (key === "trampoline") {
    const colors = [0x00e5ff, 0xff3cac, 0xffe600, 0x22e58a];
    for (let x = -3; x <= 3; x += 3) {
      for (let z = -3; z <= 3; z += 3) {
        const pad = new THREE.Mesh(
          new THREE.BoxGeometry(2.5, 0.35, 2.5),
          new THREE.MeshStandardMaterial({ color: 0x18254d, emissive: colors[Math.abs(x + z) % 4], emissiveIntensity: 0.25 })
        );
        pad.position.set(x, 0.2, z);
        worldGroup.add(pad);

        const mat = new THREE.Mesh(
          new THREE.BoxGeometry(1.9, 0.38, 1.9),
          new THREE.MeshStandardMaterial({ color: 0x0b0f22 })
        );
        mat.position.set(x, 0.21, z);
        worldGroup.add(mat);

        const jumper = new THREE.Mesh(
          new THREE.SphereGeometry(0.45, 20, 20),
          new THREE.MeshStandardMaterial({ color: colors[Math.abs(x * 2 + z) % 4], emissive: 0x111111 })
        );
        jumper.position.set(x, 1.4, z);
        worldGroup.add(jumper);
        animObjects.push({ mesh: jumper, type: "bounce", phase: x + z, baseY: 0.9, amp: 2.2 });
      }
    }
  } else if (key === "racing") {
    const track = new THREE.Mesh(
      new THREE.RingGeometry(4.2, 7.6, 48),
      new THREE.MeshStandardMaterial({ color: 0x1b2238, side: THREE.DoubleSide })
    );
    track.rotation.x = -Math.PI / 2;
    track.position.y = 0.06;
    worldGroup.add(track);

    const innerNeon = new THREE.Mesh(
      new THREE.TorusGeometry(4.2, 0.12, 12, 64),
      new THREE.MeshStandardMaterial({ color: 0x00e5ff, emissive: 0x00e5ff, emissiveIntensity: 0.8 })
    );
    innerNeon.rotation.x = Math.PI / 2;
    innerNeon.position.y = 0.15;
    worldGroup.add(innerNeon);

    const outerNeon = new THREE.Mesh(
      new THREE.TorusGeometry(7.6, 0.12, 12, 64),
      new THREE.MeshStandardMaterial({ color: 0xff3cac, emissive: 0xff3cac, emissiveIntensity: 0.8 })
    );
    outerNeon.rotation.x = Math.PI / 2;
    outerNeon.position.y = 0.15;
    worldGroup.add(outerNeon);

    [0xff3cac, 0x00e5ff, 0xffe600, 0x22e58a].forEach((c, i) => {
      const kart = makeKart(c);
      worldGroup.add(kart);
      animObjects.push({ mesh: kart, type: "orbit", radius: 5.2 + (i % 2) * 1.4, speed: 0.9 + i * 0.18, phase: i * 1.6 });
    });
  } else if (key === "bumper") {
    const arena = new THREE.Mesh(
      new THREE.TorusGeometry(6.8, 0.35, 16, 48),
      new THREE.MeshStandardMaterial({ color: 0xff3cac, emissive: 0xff3cac, emissiveIntensity: 0.5 })
    );
    arena.rotation.x = Math.PI / 2;
    arena.position.y = 0.4;
    worldGroup.add(arena);

    [0x00e5ff, 0xff3cac, 0xffe600, 0x22e58a, 0xa855f7, 0xff6b35].forEach((c, i) => {
      const car = new THREE.Group();
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.75, 0.22, 12, 24),
        new THREE.MeshStandardMaterial({ color: 0x111528 })
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.35;
      car.add(ring);

      const dome = new THREE.Mesh(
        new THREE.CylinderGeometry(0.55, 0.72, 0.5, 20),
        new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.35 })
      );
      dome.position.y = 0.6;
      car.add(dome);

      const pole = new THREE.Mesh(
        new THREE.CylinderGeometry(0.04, 0.04, 2.2),
        new THREE.MeshStandardMaterial({ color: 0xffffff })
      );
      pole.position.set(-0.4, 1.5, 0);
      car.add(pole);

      worldGroup.add(car);
      animObjects.push({ mesh: car, type: "bumper", phase: i * 1.1, rx: 3.6 + (i % 2), rz: 2.8 + (i % 3) * 0.8 });
    });
  } else if (key === "ninja") {
    const tower = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 5.2, 3.2),
      new THREE.MeshStandardMaterial({ color: 0x243b85, roughness: 0.4 })
    );
    tower.position.set(-2.5, 2.6, 0);
    worldGroup.add(tower);

    [0xff3cac, 0x00e5ff, 0xffe600].forEach((c, i) => {
      const slide = new THREE.Mesh(
        new THREE.BoxGeometry(6.2, 0.25, 0.9),
        new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.3 })
      );
      slide.position.set(1.6, 2.4, (i - 1) * 1.1);
      slide.rotation.z = -0.62;
      worldGroup.add(slide);
    });

    for (let i = 0; i < 5; i++) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.65, 0.12, 12, 24),
        new THREE.MeshStandardMaterial({ color: 0x22e58a, emissive: 0x22e58a, emissiveIntensity: 0.5 })
      );
      ring.position.set(-4 + i * 2, 4.8, -3.5);
      worldGroup.add(ring);
      animObjects.push({ mesh: ring, type: "spin", speed: 1.4 + i * 0.2 });
    }
  } else if (key === "vr") {
    const core = new THREE.Mesh(
      new THREE.OctahedronGeometry(1.5, 0),
      new THREE.MeshStandardMaterial({ color: 0x00e5ff, emissive: 0x00e5ff, emissiveIntensity: 0.65, wireframe: true })
    );
    core.position.y = 3.2;
    worldGroup.add(core);
    animObjects.push({ mesh: core, type: "spin", speed: 1.2 });

    [2.6, 4.0, 5.4].forEach((r, i) => {
      const halo = new THREE.Mesh(
        new THREE.TorusGeometry(r, 0.08, 12, 64),
        new THREE.MeshStandardMaterial({ color: i % 2 === 0 ? 0xff3cac : 0x00e5ff, emissive: i % 2 === 0 ? 0xff3cac : 0x00e5ff, emissiveIntensity: 0.8 })
      );
      halo.position.y = 3.2;
      halo.rotation.x = Math.PI / 2 + i * 0.3;
      worldGroup.add(halo);
      animObjects.push({ mesh: halo, type: "wobble", speed: 0.8 + i * 0.35 });
    });

    for (let i = 0; i < 4; i++) {
      const angle = (i / 4) * Math.PI * 2;
      const pod = new THREE.Mesh(
        new THREE.SphereGeometry(0.95, 20, 20),
        new THREE.MeshStandardMaterial({ color: 0x1e2c5c, emissive: 0x5b6cff, emissiveIntensity: 0.35 })
      );
      pod.position.set(Math.cos(angle) * 4.2, 1.1, Math.sin(angle) * 4.2);
      worldGroup.add(pod);
      animObjects.push({ mesh: pod, type: "bounce", phase: i * 1.5, baseY: 1.0, amp: 0.5 });
    }
  } else if (key === "ballpit") {
    const pitWall = new THREE.Mesh(
      new THREE.TorusGeometry(5.6, 0.55, 16, 48),
      new THREE.MeshStandardMaterial({ color: 0xff3cac })
    );
    pitWall.rotation.x = Math.PI / 2;
    pitWall.position.y = 0.55;
    worldGroup.add(pitWall);

    [[-2.2, -2.2], [2.2, -2.2], [0, -3.2]].forEach(([x, z], idx) => {
      const cyl = new THREE.Mesh(
        new THREE.CylinderGeometry(0.85, 0.95, 3.6, 18),
        new THREE.MeshStandardMaterial({ color: idx === 2 ? 0xffe600 : 0x00e5ff })
      );
      cyl.position.set(x, 1.8, z);
      worldGroup.add(cyl);

      const roof = new THREE.Mesh(
        new THREE.ConeGeometry(1.15, 1.6, 18),
        new THREE.MeshStandardMaterial({ color: 0xff3cac })
      );
      roof.position.set(x, 4.4, z);
      worldGroup.add(roof);
    });

    const ballColors = [0xff3cac, 0x00e5ff, 0xffe600, 0x22e58a, 0xff7a00, 0xa855f7];
    for (let i = 0; i < 42; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = Math.random() * 4.6;
      const ball = new THREE.Mesh(
        new THREE.SphereGeometry(0.45, 14, 14),
        new THREE.MeshStandardMaterial({ color: ballColors[i % ballColors.length], roughness: 0.3 })
      );
      ball.position.set(Math.cos(a) * r, 0.65, Math.sin(a) * r + 0.6);
      worldGroup.add(ball);
      animObjects.push({ mesh: ball, type: "bounce", phase: i * 0.5, baseY: 0.55, amp: 0.32 });
    }
  }

  const meta = SCENE_META[key];
  document.getElementById("sceneBadge").textContent = meta.badge;
  document.getElementById("sceneTitle").textContent = meta.title;
  document.getElementById("sceneDesc").textContent = meta.desc;
  document.getElementById("bookActiveZoneBtn").textContent = `Book This Zone — €${meta.price}`;

  document.querySelectorAll(".scene-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.scene === key);
  });
}

function animateThree() {
  requestAnimationFrame(animateThree);
  const t = performance.now() * 0.001;

  if (autoRotate && !isDragging) orbitAngle += 0.004;

  camera.position.x = Math.sin(orbitAngle) * Math.cos(orbitPitch) * orbitRadius;
  camera.position.y = Math.sin(orbitPitch) * orbitRadius + 1.5;
  camera.position.z = Math.cos(orbitAngle) * Math.cos(orbitPitch) * orbitRadius;
  camera.lookAt(0, 1.5, 0);

  animObjects.forEach((obj) => {
    if (obj.type === "bounce") {
      obj.mesh.position.y = obj.baseY + Math.abs(Math.sin(t * 2.6 + obj.phase)) * obj.amp;
    } else if (obj.type === "orbit") {
      const ang = t * obj.speed + obj.phase;
      obj.mesh.position.x = Math.cos(ang) * obj.radius;
      obj.mesh.position.z = Math.sin(ang) * obj.radius;
      obj.mesh.rotation.y = -ang + Math.PI / 2;
    } else if (obj.type === "bumper") {
      obj.mesh.position.x = Math.sin(t * 1.1 + obj.phase) * obj.rx;
      obj.mesh.position.z = Math.cos(t * 1.3 + obj.phase) * obj.rz;
      obj.mesh.rotation.y = t * 1.5 + obj.phase;
    } else if (obj.type === "spin") {
      obj.mesh.rotation.y = t * obj.speed;
      obj.mesh.rotation.x = t * 0.6;
    } else if (obj.type === "wobble") {
      obj.mesh.rotation.y = t * obj.speed;
      obj.mesh.rotation.z = Math.sin(t * obj.speed) * 0.5;
    }
  });

  renderer.render(scene, camera);
}

function renderAttractions(filter = "all") {
  const grid = document.getElementById("attractionsGrid");
  const list = filter === "all" ? ATTRACTIONS : ATTRACTIONS.filter((a) => a.category === filter);

  grid.innerHTML = list.map((item) => `
    <article class="item-card">
      <div>
        <div class="card-visual" style="background:${item.bg}">
          <span>${item.emoji}</span>
          <span class="age-pill">${item.age}</span>
        </div>
        <h3>${item.name}</h3>
        <p class="muted">${item.desc}</p>
      </div>
      <div>
        <div class="card-meta">
          <span class="muted">⏱ ${item.duration}</span>
          <span class="price-tag">€${item.price}</span>
        </div>
        <div class="card-actions">
          <button class="btn btn-glass btn-sm" onclick="jumpTo3D('${item.scene}')">3D View</button>
          <button class="btn btn-primary btn-sm" style="flex:1" onclick="addToCart('${item.name}', ${item.price}, 'Attraction Session')">+ Add</button>
        </div>
      </div>
    </article>
  `).join("");
}

function renderTicketBuilder() {
  document.getElementById("timeSlots").innerHTML = TIME_SLOTS.map((s) => `
    <button type="button" class="slot-btn ${s.time === selectedSlot ? "active" : ""}" onclick="selectSlot('${s.time}')">
      <strong>${s.time}</strong>
      <small>${s.spots}</small>
    </button>
  `).join("");

  document.getElementById("passList").innerHTML = PASSES.map((p) => `
    <div class="pass-row">
      <div>
        <strong>${p.name}</strong>
        <p class="muted" style="font-size:0.82rem">${p.desc}</p>
      </div>
      <div class="stepper">
        <strong style="color:var(--accent)">€${p.price}</strong>
        <button type="button" onclick="changePassQty('${p.id}', -1)">−</button>
        <span id="qty-${p.id}">${passCounts[p.id] || 0}</span>
        <button type="button" onclick="changePassQty('${p.id}', 1)">+</button>
      </div>
    </div>
  `).join("");

  document.getElementById("addonList").innerHTML = ADDONS.map((a) => `
    <label class="addon-chip">
      <input type="checkbox" ${selectedAddons.has(a.id) ? "checked" : ""} onchange="toggleAddon('${a.id}')" />
      <span>${a.name} <strong>(+€${a.price})</strong></span>
    </label>
  `).join("");

  updateTicketSummary();
}

function renderParties() {
  document.getElementById("partyGrid").innerHTML = PARTIES.map((p) => `
    <article class="party-card ${p.featured ? "featured" : ""}">
      <div>
        <span class="zone-badge">${p.badge}</span>
        <h3>${p.name}</h3>
        <div class="party-price">€${p.basePrice} <span class="muted" style="font-size:0.9rem">/ 10 kids</span></div>
        <ul class="party-list">
          ${p.perks.map((k) => `<li>✓ ${k}</li>`).join("")}
        </ul>
      </div>
      <button class="btn btn-primary btn-block" onclick="openPartyModal('${p.id}')">Customize & Book Party</button>
    </article>
  `).join("");
}

function renderEvents() {
  document.getElementById("eventsGrid").innerHTML = EVENTS.map((ev) => `
    <article class="item-card">
      <div>
        <div class="card-visual" style="background:${ev.bg}">
          <span>${ev.emoji}</span>
          <span class="age-pill">${ev.date}</span>
        </div>
        <h3>${ev.name}</h3>
        <p class="muted">${ev.desc}</p>
      </div>
      <div class="card-meta" style="margin-bottom:0;margin-top:16px">
        <span class="price-tag">€${ev.price}</span>
        <button class="btn btn-primary btn-sm" onclick="addToCart('${ev.name}', ${ev.price}, '${ev.date}')">Book Spot</button>
      </div>
    </article>
  `).join("");
}

function renderCafe() {
  document.getElementById("cafeGrid").innerHTML = CAFE_ITEMS.map((c) => `
    <article class="item-card">
      <div>
        <div class="card-visual" style="background:${c.bg};height:95px;font-size:2.8rem">
          <span>${c.emoji}</span>
        </div>
        <h3>${c.name}</h3>
        <p class="muted">${c.desc}</p>
      </div>
      <div class="card-meta" style="margin-bottom:0;margin-top:14px">
        <span class="price-tag">€${c.price.toFixed(2)}</span>
        <button class="btn btn-glass btn-sm" onclick="addToCart('${c.name}', ${c.price}, 'NovaCafé Pre-Order')">+ Pre-Order</button>
      </div>
    </article>
  `).join("");
}

window.jumpTo3D = function (sceneKey) {
  load3DScene(sceneKey);
  document.getElementById("explorer-3d").scrollIntoView({ behavior: "smooth" });
};

window.selectSlot = function (time) {
  selectedSlot = time;
  renderTicketBuilder();
};

window.changePassQty = function (id, delta) {
  passCounts[id] = Math.max(0, (passCounts[id] || 0) + delta);
  document.getElementById(`qty-${id}`).textContent = passCounts[id];
  updateTicketSummary();
};

window.toggleAddon = function (id) {
  if (selectedAddons.has(id)) selectedAddons.delete(id);
  else selectedAddons.add(id);
  updateTicketSummary();
};

function updateTicketSummary() {
  const dateVal = document.getElementById("ticketDate").value || "Today";
  document.getElementById("sumDate").textContent = dateVal;
  document.getElementById("sumSlot").textContent = selectedSlot;

  const lines = [];
  let total = 0;

  PASSES.forEach((p) => {
    const qty = passCounts[p.id] || 0;
    if (qty > 0) {
      total += qty * p.price;
      lines.push(`<div class="summary-line"><span>${qty}× ${p.name}</span><strong>€${(qty * p.price).toFixed(2)}</strong></div>`);
    }
  });

  ADDONS.forEach((a) => {
    if (selectedAddons.has(a.id)) {
      total += a.price;
      lines.push(`<div class="summary-line"><span>+ ${a.name}</span><strong>€${a.price.toFixed(2)}</strong></div>`);
    }
  });

  document.getElementById("sumItems").innerHTML = lines.length
    ? lines.join("")
    : `<p class="muted">Select passes on the left to build your booking.</p>`;
  document.getElementById("sumTotal").textContent = `€${total.toFixed(2)}`;
}

window.addToCart = function (name, price, details = "") {
  cart.push({ id: Date.now() + Math.random(), name, price: Number(price), details });
  saveCart();
  showToast(`Added "${name}" to cart!`);
};

function saveCart() {
  localStorage.setItem("novaplay_cart", JSON.stringify(cart));
  updateHeaderCounts();
  renderCart();
}

function updateHeaderCounts() {
  document.getElementById("cartCount").textContent = cart.length;
  document.getElementById("bookingsCount").textContent = bookings.length;
}

function calculateCartTotals() {
  const subtotal = cart.reduce((acc, item) => acc + item.price, 0);
  const discount = appliedPromo ? subtotal * appliedPromo.discount : 0;
  return { subtotal, discount, total: Math.max(0, subtotal - discount) };
}

function renderCart() {
  const container = document.getElementById("cartItems");
  if (!cart.length) {
    container.innerHTML = `<p class="muted" style="text-align:center;margin-top:40px">Your cart is empty. Add games, passes, or parties!</p>`;
  } else {
    container.innerHTML = cart.map((item, idx) => `
      <div class="cart-item">
        <div>
          <strong>${item.name}</strong>
          <div class="muted" style="font-size:0.78rem">${item.details}</div>
        </div>
        <div style="text-align:right">
          <strong style="color:var(--accent)">€${item.price.toFixed(2)}</strong><br/>
          <button class="link-btn" style="color:#ff6b8b" onclick="removeCartItem(${idx})">Remove</button>
        </div>
      </div>
    `).join("");
  }

  const { subtotal, discount, total } = calculateCartTotals();
  document.getElementById("cartSubtotal").textContent = `€${subtotal.toFixed(2)}`;
  document.getElementById("cartTotal").textContent = `€${total.toFixed(2)}`;
  document.getElementById("checkoutTotal").textContent = `€${total.toFixed(2)}`;

  const discountRow = document.getElementById("discountRow");
  if (discount > 0) {
    discountRow.classList.remove("hidden");
    document.getElementById("cartDiscount").textContent = `-€${discount.toFixed(2)}`;
  } else {
    discountRow.classList.add("hidden");
  }
}

window.removeCartItem = function (idx) {
  cart.splice(idx, 1);
  saveCart();
};

window.openPartyModal = function (partyId) {
  activeParty = PARTIES.find((p) => p.id === partyId);
  if (!activeParty) return;
  document.getElementById("partyModalTitle").textContent = `🎉 Customize ${activeParty.name}`;
  document.getElementById("partyKidsRange").value = 12;
  updatePartyPrice();
  document.getElementById("partyModal").classList.remove("hidden");
};

function updatePartyPrice() {
  if (!activeParty) return;
  const kids = Number(document.getElementById("partyKidsRange").value);
  const payType = document.getElementById("partyPaymentType").value;
  document.getElementById("partyKidsLabel").textContent = `${kids} kids`;

  const extraKids = Math.max(0, kids - 10);
  const fullTotal = activeParty.basePrice + extraKids * activeParty.extraPerKid;
  const dueNow = payType === "deposit" ? fullTotal * 0.3 : fullTotal;
  document.getElementById("partyTotalPrice").textContent = `€${dueNow.toFixed(2)}`;
  return { kids, fullTotal, dueNow, payType };
}

function drawQRCode(text) {
  const canvas = document.getElementById("qrCanvas");
  const ctx = canvas.getContext("2d");
  const size = 180;
  const cells = 21;
  const cellSize = Math.floor(size / cells);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, size, size);

  let hash = 0;
  for (let i = 0; i < text.length; i++) hash = (hash * 31 + text.charCodeAt(i)) >>> 0;

  ctx.fillStyle = "#070b1a";
  const drawFinder = (gx, gy) => {
    ctx.fillRect(gx * cellSize, gy * cellSize, 7 * cellSize, 7 * cellSize);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect((gx + 1) * cellSize, (gy + 1) * cellSize, 5 * cellSize, 5 * cellSize);
    ctx.fillStyle = "#070b1a";
    ctx.fillRect((gx + 2) * cellSize, (gy + 2) * cellSize, 3 * cellSize, 3 * cellSize);
  };
  drawFinder(0, 0);
  drawFinder(cells - 7, 0);
  drawFinder(0, cells - 7);

  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      const inFinder = (r < 8 && c < 8) || (r < 8 && c > cells - 9) || (r > cells - 9 && c < 8);
      if (inFinder) continue;
      hash = (hash * 1664525 + 1013904223) >>> 0;
      if ((hash >>> 24) % 2 === 0) {
        ctx.fillRect(c * cellSize, r * cellSize, cellSize, cellSize);
      }
    }
  }
}

function initSignaturePad() {
  const canvas = document.getElementById("signatureCanvas");
  const ctx = canvas.getContext("2d");
  ctx.strokeStyle = "#0b1636";
  ctx.lineWidth = 2.5;
  ctx.lineCap = "round";

  let drawing = false;
  const getPos = (e) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return { x: (e.clientX - rect.left) * scaleX, y: (e.clientY - rect.top) * scaleY };
  };

  canvas.addEventListener("pointerdown", (e) => {
    drawing = true;
    const p = getPos(e);
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!drawing) return;
    const p = getPos(e);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  });
  window.addEventListener("pointerup", () => { drawing = false; });

  document.getElementById("clearSigBtn").addEventListener("click", () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  });
}

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => el.classList.add("hidden"), 2600);
}

function renderBookingsModal() {
  const el = document.getElementById("bookingsList");
  if (!bookings.length) {
    el.innerHTML = `<p class="muted">No confirmed bookings yet. Complete a booking to see your QR passes here.</p>`;
    return;
  }
  el.innerHTML = bookings.map((b) => `
    <div class="booking-card">
      <div class="summary-line">
        <strong style="color:var(--primary)">${b.id}</strong>
        <span class="muted">${b.createdAt}</span>
      </div>
      <div style="margin:6px 0"><strong>${b.customerName}</strong> • ${b.paymentMethod}</div>
      <div class="muted" style="font-size:0.84rem">${b.items.map((i) => i.name).join(", ")}</div>
      <div style="margin-top:8px;color:var(--accent);font-weight:800">Paid: €${Number(b.total).toFixed(2)}</div>
    </div>
  `).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  const today = new Date().toISOString().split("T")[0];
  document.getElementById("quickDate").value = today;
  document.getElementById("ticketDate").value = today;
  document.getElementById("partyDate").value = today;

  detectBackend();
  initThree();
  renderAttractions();
  renderTicketBuilder();
  renderParties();
  renderEvents();
  renderCafe();
  initSignaturePad();
  updateHeaderCounts();
  renderCart();

  document.getElementById("sceneTabs").addEventListener("click", (e) => {
    const btn = e.target.closest(".scene-tab");
    if (btn) load3DScene(btn.dataset.scene);
  });
  document.getElementById("zoomInBtn").addEventListener("click", () => { orbitRadius = Math.max(8, orbitRadius - 2); });
  document.getElementById("zoomOutBtn").addEventListener("click", () => { orbitRadius = Math.min(24, orbitRadius + 2); });
  document.getElementById("toggleRotateBtn").addEventListener("click", (e) => {
    autoRotate = !autoRotate;
    e.target.textContent = `⟳ Auto-Rotate: ${autoRotate ? "ON" : "OFF"}`;
  });
  document.getElementById("bookActiveZoneBtn").addEventListener("click", () => {
    const m = SCENE_META[activeSceneKey];
    addToCart(m.passName, m.price, "3D Zone Express Pass");
  });

  document.getElementById("attractionFilters").addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderAttractions(btn.dataset.filter);
  });

  document.getElementById("quickBookBtn").addEventListener("click", () => {
    document.getElementById("ticketDate").value = document.getElementById("quickDate").value;
    const guests = Math.max(1, Number(document.getElementById("quickGuests").value) || 2);
    const map = { "all-access": "pass-vip", trampoline: "pass-tramp", vr: "pass-vr", kids: "pass-kids" };
    const passId = map[document.getElementById("quickZone").value] || "pass-vip";
    passCounts[passId] = guests;
    renderTicketBuilder();
    document.getElementById("tickets").scrollIntoView({ behavior: "smooth" });
    showToast(`Pre-filled ${guests} passes for your visit!`);
  });

  document.getElementById("ticketDate").addEventListener("change", updateTicketSummary);
  document.getElementById("addTicketsToCartBtn").addEventListener("click", () => {
    let added = 0;
    const dateVal = document.getElementById("ticketDate").value;
    PASSES.forEach((p) => {
      const q = passCounts[p.id] || 0;
      if (q > 0) {
        addToCart(`${q}× ${p.name}`, q * p.price, `${dateVal} @ ${selectedSlot}`);
        passCounts[p.id] = 0;
        added++;
      }
    });
    ADDONS.forEach((a) => {
      if (selectedAddons.has(a.id)) {
        addToCart(a.name, a.price, `Add-On (${dateVal})`);
        added++;
      }
    });
    selectedAddons.clear();
    if (!added) {
      showToast("Please select at least 1 pass first.");
    } else {
      renderTicketBuilder();
      document.getElementById("cartDrawer").classList.remove("hidden");
    }
  });

  document.getElementById("partyKidsRange").addEventListener("input", updatePartyPrice);
  document.getElementById("partyPaymentType").addEventListener("change", updatePartyPrice);
  document.getElementById("confirmPartyBtn").addEventListener("click", () => {
    const info = updatePartyPrice();
    const theme = document.getElementById("partyTheme").value;
    const date = document.getElementById("partyDate").value;
    const tag = info.payType === "deposit" ? "30% Deposit" : "Full Payment";
    addToCart(`${activeParty.name} (${info.kids} kids)`, info.dueNow, `${date} • ${theme} • ${tag}`);
    document.getElementById("partyModal").classList.add("hidden");
    document.getElementById("cartDrawer").classList.remove("hidden");
  });

  document.getElementById("applyPromoBtn").addEventListener("click", async () => {
    const code = document.getElementById("promoInput").value.trim().toUpperCase();
    const msgEl = document.getElementById("promoMsg");
    const localPromos = { PLAY10: 0.10, KIDS15: 0.15 };

    if (hasPythonBackend) {
      const res = await fetch("/api/promo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code })
      });
      const data = await res.json();
      if (res.ok && data.valid) {
        appliedPromo = { code: data.code, discount: data.discount };
        msgEl.style.color = "var(--green)";
        msgEl.textContent = `✓ ${data.label} applied!`;
      } else {
        appliedPromo = null;
        msgEl.style.color = "#ff6b8b";
        msgEl.textContent = data.message || "Invalid promo code.";
      }
    } else if (localPromos[code]) {
      appliedPromo = { code, discount: localPromos[code] };
      msgEl.style.color = "var(--green)";
      msgEl.textContent = `✓ ${code} (${localPromos[code] * 100}% Off) applied!`;
    } else {
      appliedPromo = null;
      msgEl.style.color = "#ff6b8b";
      msgEl.textContent = "Invalid code. Try PLAY10 or KIDS15.";
    }
    renderCart();
  });

  document.getElementById("openCartBtn").addEventListener("click", () => {
    renderCart();
    document.getElementById("cartDrawer").classList.remove("hidden");
  });

  document.getElementById("proceedCheckoutBtn").addEventListener("click", () => {
    if (!cart.length) return showToast("Your cart is empty!");
    document.getElementById("cartDrawer").classList.add("hidden");
    document.getElementById("checkoutForm").classList.remove("hidden");
    document.getElementById("qrSuccessView").classList.add("hidden");
    document.getElementById("checkoutTitle").textContent = "💳 Secure Checkout";
    document.getElementById("checkoutModal").classList.remove("hidden");
  });

  document.getElementById("payMethods").addEventListener("click", (e) => {
    const btn = e.target.closest(".pay-chip");
    if (!btn) return;
    selectedPayMethod = btn.dataset.method;
    document.querySelectorAll(".pay-chip").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById("cardFields").classList.toggle("hidden", selectedPayMethod !== "Card");
  });

  document.getElementById("checkoutForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const { total } = calculateCartTotals();
    const payload = {
      customerName: document.getElementById("custName").value.trim(),
      customerEmail: document.getElementById("custEmail").value.trim(),
      customerPhone: document.getElementById("custPhone").value.trim(),
      paymentMethod: selectedPayMethod,
      promoCode: appliedPromo ? appliedPromo.code : "",
      total,
      items: cart
    };

    let savedBooking;
    if (hasPythonBackend) {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      savedBooking = await res.json();
    } else {
      savedBooking = {
        ...payload,
        id: "NP-" + Math.random().toString(36).substring(2, 8).toUpperCase(),
        createdAt: new Date().toLocaleString()
      };
    }

    bookings.unshift(savedBooking);
    localStorage.setItem("novaplay_bookings", JSON.stringify(bookings));
    cart = [];
    appliedPromo = null;
    saveCart();

    document.getElementById("checkoutForm").classList.add("hidden");
    document.getElementById("qrSuccessView").classList.remove("hidden");
    document.getElementById("checkoutTitle").textContent = "✅ Instant QR Entry Pass";
    document.getElementById("qrBookingRef").textContent = savedBooking.id;
    document.getElementById("qrBookingMeta").textContent = `${savedBooking.customerName} • €${Number(savedBooking.total).toFixed(2)} paid via ${savedBooking.paymentMethod}`;
    drawQRCode(savedBooking.id);
    showToast(`Booking ${savedBooking.id} confirmed!`);
  });

  document.getElementById("waiverForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const payload = {
      parentName: document.getElementById("parentName").value.trim(),
      parentEmail: document.getElementById("parentEmail").value.trim(),
      childrenNames: document.getElementById("childrenNames").value.trim()
    };

    let ref = "WV-" + Math.random().toString(36).substring(2, 8).toUpperCase();
    if (hasPythonBackend) {
      const res = await fetch("/api/waivers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        const data = await res.json();
        ref = data.id;
      }
    }

    const banner = document.getElementById("waiverSuccess");
    banner.textContent = `✓ Waiver ${ref} signed for ${payload.childrenNames}. Ready for fast-track check-in!`;
    banner.classList.remove("hidden");
    showToast("Safety waiver saved!");
  });

  document.getElementById("openBookingsBtn").addEventListener("click", () => {
    renderBookingsModal();
    document.getElementById("bookingsModal").classList.remove("hidden");
  });

  document.querySelectorAll("[data-close]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById(btn.dataset.close).classList.add("hidden");
    });
  });
});
