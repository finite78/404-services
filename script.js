/* ==========================================================================
   404 SERVICES — script.js
   TODO LO EDITABLE ESTÁ EN ESTE PRIMER BLOQUE (CONFIG y products).
   Los textos de la web van en inglés; estos comentarios son solo para ti.
   No hace falta tocar nada por debajo de "LÓGICA DE LA WEB".
   ========================================================================== */

const CONFIG = {
  brand: "404 SERVICES",

  // Dirección oficial de la web (sin barra final). ← pon aquí tu dominio
  siteUrl: "https://finite78.github.io/404-services",

  // Invitación de Discord: todos los botones de la web apuntan aquí.
  // ← pega tu invitación (p. ej. "https://discord.gg/abcd1234"). Vacío = sin botones de Discord.
  discordUrl: "https://discord.gg/j36KqBfwVX",

  // Segundo servidor de la comunidad (el de tu amigo). Sale como una línea en el pie;
  // el nombre visible se saca de la propia URL. ← Vacío = la línea no aparece.
  communityUrl: "https://freedm.wtf",

  // Base de tu API (opcional): estado en vivo, vouches y analítica propia.
  // ← p. ej. "https://api.midominio.com". Vacío = la web no hace ninguna petición.
  apiBase: "",

  // Galerías de producto: actívalas cuando existan las imágenes en assets/products/gallery/.
  gallery: false,

  // Barra de color de arriba del todo
  topbar: { text: "Need help buying?", link: "Open a ticket in our Discord server" },

  hero: {
    badge: "Delivered through Discord tickets",
    titleStart: "The One-Stop Shop for Premium",
    titleAccent: "Software",
    subtitle:
      "404 Services runs entirely through Discord. Pick a product, choose your key, open a ticket and get it delivered in minutes, with real people on the other side.",
  },

  // Comparador de "How it works": dos imágenes del mismo tamaño (recomendado 1600×900).
  // Se ve "before" a la izquierda de la línea y "after" a la derecha.
  // Las etiquetas son opcionales: déjalas en "" para no mostrarlas.
  compare: {
    before: "assets/how/before.webp",
    after: "assets/how/after.webp",
    beforeLabel: "",
    afterLabel: "",
  },

  // Las 6 celdas del bloque "Why Choose 404 Services?"
  advantages: {
    delivery: { title: "Instant Delivery.", text: "Your key lands in your ticket the moment your payment is confirmed." },
    payments: { title: "Secure Payments.", text: "Trusted payment methods, with every order confirmed in your ticket." },
    support: { title: "Discord Support.", text: "No bots, no contact forms. You talk to the team directly inside your own private ticket." },
    updates: { title: "Live Status.", text: "Every product is maintained and its current status is public, all in one place." },
    fees: { title: "No Extra Fees.", text: "The price you see on the site is the price you pay at checkout." },
    keys: { title: "Flexible Keys.", text: "Pick the license that fits you, from short keys to lifetime access." },
  },

  // Las 4 primeras salen en la portada y en cada ficha de producto; todas salen en faq.html
  faq: [
    { q: "How do I buy a product?", a: "Pick a product and a key, press Buy Now and pay securely on the website with PayPal or crypto. Link your Discord during checkout, then open a ticket on our Discord server with your invoice ID to receive your key." },
    { q: "How long does delivery take?", a: "As soon as you open a ticket with your invoice ID, the team checks your payment and sends your key directly in the ticket, usually within minutes." },
    { q: "Which payment methods do you accept?", a: "PayPal (Friends & Family) and the main cryptocurrencies, all through our secure checkout. Prices are in euros and there are no extra fees: the price you see is the price you pay." },
    { q: "Where do I find the setup guide?", a: "Setup guides are for customers only. After paying with your Discord linked, you get your product's role and a private guide channel unlocks in our Discord server." },
    { q: "Why do I need to link my Discord?", a: "It lets us give you your customer role and unlock the private setup guide for the product you bought automatically. Make sure you are in our Discord server before paying." },
    { q: "What do I need to send in my ticket?", a: "Your invoice ID and the payment method you used (PayPal or crypto). You get the invoice ID by email and on the checkout screen after paying." },
    { q: "Which games do you support?", a: "Valorant, Fortnite, Rust, Rainbow Six Siege and Rob Run, plus Windows tools. Each product page shows the game it is for." },
    { q: "Do you offer refunds?", a: "Yes, under our Working Key Guarantee: if your key doesn't work and our team can't get it running with you in your ticket, you get a replacement key or a full refund. Report the problem within 24 hours of delivery. Bans, a change of mind after the key has been used, and problems caused by skipping the setup guide are not covered." },
    { q: "Can I try a product before buying a longer key?", a: "Yes. Most products have a 1 Day Key from €4.99. Try it for a day, and if you like it, pick a week, month or lifetime key next time." },
    { q: "What are the system requirements?", a: "Our products support Windows 10 and Windows 11 (all versions) on both AMD and Intel processors. Check each product page for details." },
    { q: "Who is responsible for my key?", a: "You are. You are responsible for keeping your key and login secure." },
    { q: "What does each status mean?", a: "Available: ready to buy and working normally. Updating: a new version is being worked on. Out of stock: not available for now." },
    { q: "Are there rules for using the products?", a: "Yes. Products must be used responsibly. Misuse or abuse will not be tolerated." },
  ],

  // Fecha de la última revisión de la página de estado (cámbiala a mano al actualizar estados).
  statusUpdated: "November 21, 2026",

  // Bloque "Working Key Guarantee" de la portada y línea de garantía de cada ficha
  guarantee: {
    title: "Working Key Guarantee.",
    short: "If your key doesn't work and we can't fix it, you get a new key or a full refund.",
  },

  footerChip: "Trusted Provider",
  footerAbout: "404 Services offers premium software with a simple buying experience: choose a key, pay securely on the website, open a ticket on Discord and receive your product in minutes.",
  footerLinksText: "Use the quick links below to get around. If you have any other questions, open a ticket on Discord.",
  legal: [
    "Working Key Guarantee: if your key doesn't work and we can't fix it in your ticket within 24 hours of delivery, you get a replacement or a full refund. Bans and change of mind are not covered. You are responsible for keeping your key/login secure. Products must be used responsibly. Misuse or abuse will not be tolerated.",
    "404 SERVICES is an independent brand and is not affiliated with, associated with or endorsed by any other company or brand mentioned. All trademarks belong to their respective owners.",
  ],
};

/* --------------------------------------------------------------------------
   PRODUCTOS
   Campos:
     name        Nombre (la dirección de su ficha se genera sola a partir de él)
     plans       Licencias: [{ label: "Week", price: 14.99, variant: "" }, ...] en euros.
                 El precio "from" de la tarjeta es el más barato.
                 Añade popular: true a una para marcarla como "Popular".
     systems     Lista de sistemas compatibles (se muestra en la ficha)
     features    Opcional. Grupos de características para la ficha:
                 [{ title: "Group", items: ["Feature 1", "Feature 2"] }]
                 Si lo dejas vacío [] la ficha remite a tu Discord.
     category    Categoría (aparece en el lateral del catálogo)
     image       Ruta de imagen, p. ej. "assets/products/mi-producto.jpg"
                 (si lo dejas vacío "" se genera una portada con el logo)
     status      "Available" | "Updating" | "Out of stock"
     komerza     ID de TU producto en Komerza (pago en la web). Si lo dejas vacío "",
                 "Buy Now" usa el campo link o, si tampoco hay, se muestra desactivado.
     variant     (dentro de cada licencia de plans) ID de la variante de Komerza de esa
                 licencia, p. ej. { label: "Week Key", price: 14.99, variant: "abc-123..." }
     link        Enlace de compra alternativo si no usas Komerza ("" = sin enlace)
     featured    true → aparece en la portada (se muestran los 3 primeros)
     statusNote  (opcional) nota que se muestra en la página de estado
     updated     (opcional) fecha propia de "Last updated" en la página de estado
   -------------------------------------------------------------------------- */
const SYSTEMS = ["Windows 10 & 11 (All Winver)", "AMD & Intel Processors"];
const products = [
  { name: "Outplayed Valorant", category: "Valorant", image: "assets/products/outplayed-valorant.webp", status: "Available", komerza: "", link: "", featured: true, systems: SYSTEMS, features: [],
    plans: [{ label: "1 Day Key", price: 9.99, variant: "" }, { label: "1 Week Key", price: 24.99, variant: "" }, { label: "1 Month Key", price: 34.99, variant: "" }, { label: "Lifetime Key", price: 54.99, variant: "" }] },
  { name: "Outplayed Valorant Pro", category: "Valorant", image: "assets/products/outplayed-valorant-pro.webp", status: "Available", komerza: "", link: "", featured: true, systems: SYSTEMS, features: [],
    plans: [{ label: "1 Day Key", price: 9.99, variant: "" }, { label: "1 Week Key", price: 34.99, variant: "" }, { label: "1 Month Key", price: 54.99, variant: "" }, { label: "Lifetime Key", price: 84.99, variant: "" }] },
  { name: "Outplayed Valorant Private", category: "Valorant", image: "", status: "Available", komerza: "", link: "", systems: SYSTEMS, features: [],
    plans: [{ label: "1 Week Key", price: 64.99, variant: "" }, { label: "1 Month Key", price: 149.99, variant: "" }, { label: "3 Months Key", price: 299.99, variant: "" }, { label: "Lifetime Key", price: 549.99, variant: "" }] },
  { name: "Outplayed Valorant Skins", category: "Valorant", image: "", status: "Available", komerza: "", link: "", systems: SYSTEMS, features: [],
    plans: [{ label: "1 Day Key", price: 4.99, variant: "" }, { label: "1 Week Key", price: 14.99, variant: "" }, { label: "1 Month Key", price: 24.99, variant: "" }, { label: "Lifetime Key", price: 39.99, variant: "" }] },
  { name: "Outplayed Fortnite", category: "Fortnite", image: "", status: "Updating", komerza: "", link: "", systems: SYSTEMS, features: [],
    plans: [{ label: "1 Day Key", price: 9.99, variant: "" }, { label: "1 Week Key", price: 29.99, variant: "" }, { label: "1 Month Key", price: 44.99, variant: "" }, { label: "Lifetime Key", price: 64.99, variant: "" }] },
  { name: "Outplayed Perm", category: "Windows", image: "assets/products/outplayed-perm.webp", status: "Available", komerza: "", link: "", featured: true, systems: SYSTEMS, features: [],
    plans: [{ label: "1 Day Key", price: 9.99, variant: "" }, { label: "1 Week Key", price: 19.99, variant: "" }, { label: "1 Month Key", price: 29.99, variant: "" }, { label: "Lifetime Key", price: 54.99, variant: "" }] },
  { name: "Outplayed Rob Run", category: "Rob Run", image: "", status: "Out of stock", komerza: "", link: "", systems: SYSTEMS, features: [],
    plans: [{ label: "1 Day Key", price: 9.99, variant: "" }, { label: "1 Week Key", price: 24.99, variant: "" }, { label: "1 Month Key", price: 34.99, variant: "" }, { label: "Lifetime Key", price: 54.99, variant: "" }] },
  { name: "Bullet Spoofer", category: "Windows", image: "", status: "Available", komerza: "", link: "", systems: SYSTEMS, features: [],
    plans: [{ label: "1 Day Key", price: 4.99, variant: "" }, { label: "3 Days Key", price: 9.99, variant: "" }, { label: "7 Days Key", price: 14.99, variant: "" }, { label: "30 Days Key", price: 34.99, variant: "" }, { label: "90 Days Key", price: 59.99, variant: "" }] },
  { name: "Zaliant Perm", category: "Windows", image: "", status: "Available", updated: "November 24, 2026", statusNote: "V5.0 update: new interface + Windows 11 26H2 support", komerza: "", link: "", systems: SYSTEMS, features: [],
    plans: [{ label: "One-time Key", price: 14.99, variant: "" }, { label: "Lifetime Key", price: 39.99, variant: "" }] },
  { name: "404 Services Temp", category: "Windows", image: "", status: "Available", komerza: "", link: "", systems: SYSTEMS, features: [],
    plans: [{ label: "1 Day Key", price: 4.99, variant: "" }, { label: "1 Week Key", price: 14.99, variant: "" }, { label: "1 Month Key", price: 29.99, variant: "" }, { label: "3 Months Key", price: 69.99, variant: "" }, { label: "Lifetime Key", price: 149.99, variant: "" }] },
  { name: "Pirates Emulator", category: "Fortnite", image: "", status: "Available", komerza: "", link: "", systems: SYSTEMS, features: [],
    plans: [{ label: "24 Hours Key", price: 4.99, variant: "" }, { label: "3 Days Key", price: 12.49, variant: "" }, { label: "7 Days Key", price: 24.99, variant: "" }, { label: "30 Days Key", price: 49.99, variant: "" }, { label: "Lifetime Key", price: 149.99, variant: "" }] },
  { name: "Zalo Emulator", category: "Valorant", image: "", status: "Available", komerza: "", link: "", systems: SYSTEMS, features: [],
    plans: [{ label: "3 Days Key", price: 24.99, variant: "" }, { label: "1 Week Key", price: 49.99, variant: "" }, { label: "1 Month Key", price: 74.99, variant: "" }, { label: "Lifetime Key", price: 199.99, variant: "" }] },
  { name: "Zalo Emulator Pro", category: "Valorant", image: "", status: "Available", komerza: "", link: "", systems: SYSTEMS, features: [],
    plans: [{ label: "1 Week Key", price: 99.99, variant: "" }, { label: "1 Month Key", price: 249.99, variant: "" }, { label: "Lifetime + Valorant Private", price: 499.99, variant: "" }] },
  { name: "Zaliant Rust", category: "Rust", image: "", status: "Available", komerza: "", link: "", systems: SYSTEMS, features: [],
    plans: [{ label: "Week Key", price: 14.99, variant: "" }, { label: "Month Key", price: 39.99, variant: "" }, { label: "Lifetime Key", price: 79.99, variant: "" }] },
  { name: "Zalo Rust", category: "Rust", image: "", status: "Available", komerza: "", link: "", systems: SYSTEMS, features: [],
    plans: [{ label: "1 Day Key", price: 7.99, variant: "" }, { label: "3 Days Key", price: 17.99, variant: "" }, { label: "7 Days Key", price: 29.99, variant: "" }, { label: "30 Days Key", price: 59.99, variant: "" }] },
  { name: "Zalo R6", category: "Rainbow Six", image: "", status: "Available", komerza: "", link: "", systems: SYSTEMS, features: [],
    plans: [{ label: "1 Day Key", price: 8.99, variant: "" }, { label: "3 Days Key", price: 17.99, variant: "" }, { label: "7 Days Key", price: 29.99, variant: "" }, { label: "30 Days Key", price: 59.99, variant: "" }] },
];

/* --------------------------------------------------------------------------
   DETALLES DE CADA PRODUCTO (ficha): descripción, características y requisitos.
   La clave es el nombre exacto del producto. Si un producto no aparece aquí,
   su ficha remite a Discord para ver las características.
     about         Texto corto bajo el título de la sección de características
     features      Grupos (pestañas): [{ title: "Aimbot", items: ["...", "..."] }]
     requirements  Lista de requisitos (sustituye a "Supported Systems")
   -------------------------------------------------------------------------- */
const DETAILS = {
  "Bullet Spoofer": {
    about: "Bullet is a kernel-level HWID spoofer for games with EAC, BattlEye, ACE and RICOCHET. It runs fully in memory, spoofs disks, SMBIOS, network and GPU identifiers, and cleans the traces games leave behind. No BIOS flashing needed.",
    requirements: ["Windows 10 & 11", "Intel & AMD CPUs", "No BIOS flashing needed", "Hyper-V, HVCI, VBS and Smart App Control must be disabled"],
    features: [
      { title: "Stealth", items: ["Runs fully in memory: no executable or driver saved to disk (zero-disk footprint)", "No static keys: dynamic session encryption of memory and traffic", "Automatic WAN IP renewal through your router (UPnP / NAT-PMP, depends on router and ISP)"] },
      { title: "Kernel", items: ["Driver loaded and mapped in memory without touching the disk", "Dynamic code execution in kernel code caves", "Isolated load vector bound to the process PID", "Automatic restore of memory page protection (PTE)", "Cross-core TLB cache sync", "Kernel cache cleanup after injection", "Original MajorFunction pointers restored on unload", "Debug strings removed from kernel memory"] },
      { title: "Disk & Hardware", items: ["Real-time disk IOCTL handling", "NVMe namespace and EUI64 / NGUID randomisation", "Volume serial numbers (VSN) reset", "Hardware responses modified in completion routines", "PnP device ID interception (IRP_MN_QUERY_ID)", "SMBIOS / DMI spoofing through 4 vectors: mssmbios, RSMB, ROM and registry", "BIOS tables changed in physical ROM memory", "SMBIOS types 0, 1, 2, 3, 4 and 17", "Serial numbers kept in sync across every source", "Disk boot sectors and MountedDevices changed"] },
      { title: "System & Network", items: ["MachineGuid, BuildGUID and InstallDate replaced", "MAC address and network adapter spoofing with adapter restart", "GPU identifiers and monitor EDID cleaned and spoofed", "Network stack reset: ARP table, Winsock, NetBIOS and DNS cache", "Vulnerable driver blocklist (CI) management", "HVCI / Memory Integrity and VBS control", "Conflicting anti-cheat services and processes stopped", "Blocklisted RGB drivers disabled", "TPM Base Services (TBS) enabled and normalised"] },
      { title: "Cleaner", items: ["Launch traces cleared: UserAssist, BAM, ShimCache, Amcache, Prefetch", "Steam, Epic Games, EA App and Battle.net tokens and profiles reset", "NTFS USN journals reset on system volumes", "Windows Event Viewer logs cleared", "EAC, BattlEye, RICOCHET and ACE caches, logs and leftovers removed", "Kernel unloaded-driver table (MmUnloadedDrivers) cleaned", "Deferred PiDDBCacheTable cleanup"] },
    ],
  },
  "Zaliant Rob Run": {
    about: "A private external Rob Run cheat: true silent aim, a full ESP with loot and security visuals, radar, vehicles and a free camera.",
    requirements: ["Windows 10 & 11 (all versions)", "AMD & Intel CPUs", "Rob Run installed"],
    features: [
      { title: "Aimbot", items: ["Enable aimbot (master switch)", "Silent aim: shots are redirected in memory, the camera never moves", "Two bindable aim keys (hold / toggle / always), default Alt + RMB", "FOV circle from 30 to 600 px, filled / rainbow / offscreen options", "Aim bone: head, chest, pelvis, hands, feet or any", "Smoothing and speed (follow feel 1–100)", "Prediction to lead moving targets", "Target filters: ignore knocked, ignore citizens, target clan, target police, team check", "Aim distance limit (0 = unlimited)", "Triggerbot", "Weapon: no recoil, no sway, no spread, recoil and spread scale %"] },
      { title: "ESP", items: ["Box: corner, 2D or full, with box fill", "Skeleton: full 94-bone rig, sharp bones outline, skeleton distance", "Snaplines from top, center or bottom", "China hat head marker", "Info tags: name, rank, K/D, distance, weapon, health, armor, clan tag, show self", "State tags: crouch, sprint, reload, in vehicle, knocked, body bag", "Style: max distance, line width, opacity, fade by distance, rainbow", "Role filters: citizen, settler, robber, cop, hubber, prisoner + team check", "Chams: on/off, wireframe, self", "Radar: range, size, opacity, world-space mode"] },
      { title: "World", items: ["Loot ESP: loot, loot nodes, names, distance, value, minimum value filter, opacity", "Loot categories: weapons, ammo, armor, equipment, medicine, grenades, keys, tools, cash, valuables, other", "Rarity toggles from none to exotic", "World objects: containers, doors, dropped loot, vehicle loot", "Security system visuals"] },
      { title: "Misc", items: ["Vehicles: smoothed markers, occupant count, vehicle chams, filters (car, police, van, helicopter)", "Exploits: fast loot reveal", "Camera: FOV override (40–120)", "Free camera (F key, bindable, 1–30 m/s)"] },
    ],
  },
  "Zalo Fortnite": {
    about: "A private Fortnite build with limited access, tuned for performance. The lifetime plan includes the HWID spoofer.",
    requirements: ["Windows 10 / 11 (64-bit)", "Intel or AMD CPU", "Fortnite installed"],
    features: [
      { title: "Aimbot", items: ["Aimbot with custom keybind", "Prediction", "Visible check", "Aimline", "FOV with custom colour", "Smoothing", "Hitbox: head, chest, pelvis or closest", "Max distance", "Aimbot type: memory or silent aim", "No aimbot while holding no weapon", "Humanization (reaction, jitter)", "Per-weapon config: rifle, shotgun, SMG, sniper, pistol"] },
      { title: "Visuals", items: ["Box ESP", "Skeleton ESP", "Head ESP", "Weapon ESP", "Platform ESP", "Distance ESP", "Username ESP", "Snapline ESP", "Ranked ESP", "Kill ESP", "Level ESP", "Outlined ESP", "Spectator count", "Reload bar", "Ammo count", "Arrow ESP (filled arrows)", "Invisible colour"] },
      { title: "ESP Settings", items: ["Render distance", "2D, corner, filled and filled-corner boxes", "Box thickness and rounding", "Skeleton thickness", "Snapline thickness", "Platform position", "World ESP", "Loot ESP: common, rare, epic, legendary, mythic", "Item distance", "World ESP distance"] },
      { title: "Radar", items: ["Radar", "Enemy distance", "Attack alert", "Glider detection", "Radar size", "World ESP on radar", "Loot on radar by rarity"] },
      { title: "Exploits", items: ["Magic bullet", "Magic bullet FOV", "Pickaxe teleport [SHIFT]"] },
      { title: "Misc", items: ["Watermark", "Ignore bots", "Ignore NPCs", "Ignore teammates", "Custom crosshair", "Config system"] },
    ],
  },
  "Zalo R6": {
    about: "Rainbow Six Siege software that stays hidden from every recording and streaming tool.",
    requirements: ["Windows 10 / 11 (22H2 to 26H2)", "Intel or AMD CPU", "Rainbow Six Siege installed"],
    features: [
      { title: "General", items: ["Streamproof for GeForce, Discord, OBS, Medal and any game-capture software"] },
      { title: "Aimbot", items: ["Bullet prediction", "Distance", "Smoothing (min / max)", "FOV", "Multipoint", "Tracers"] },
      { title: "Visuals", items: ["Player ESP: box, skeleton, health, gun, distance, name", "Customisable colours", "Ammo indicator", "Crosshair", "Aimbot FOV circle"] },
      { title: "Misc", items: ["No recoil", "Config import & export via clipboard"] },
    ],
  },
  "Zalo Valorant": {
    about: "The complete Zalo package for Valorant: every tool in one product, built for performance and control.",
    requirements: ["Windows 10 / 11 (64-bit)", "Intel or AMD CPU", "Valorant installed"],
    features: [
      { title: "Included", items: ["Complete Valorant feature set", "Optimized performance", "Frequent updates", "Priority support"] },
    ],
  },
  "Zalo Valorant Pro": {
    about: "A private Valorant build with a personal 1:1 kernel driver, kernel-level injection and a built-in VGC bypass. The lifetime plan includes the HWID spoofer.",
    requirements: ["Windows 10: all versions (64-bit)", "Windows 11: 23H2 only", "Intel or AMD CPU", "Valorant installed", "Fullscreen game mode"],
    features: [
      { title: "Kernel", items: ["1:1 personal kernel private driver", "Kernel-level injection", "Built-in VGC bypass"] },
      { title: "Aimbot", items: ["Memory-based aimbot", "Silent aim", "Perfect no spread", "Perfect plain psilent", "Quick stop and dormancy quick stop", "Customizable speed & recoil control", "Deadzone", "Visible check (also in third person)", "Aim FOV and smoothness", "Automatic fire and rapid fire", "Aimbone selection and bone priority (head → chest → pelvis)", "Custom aim, head and bone keys", "Show FOV and recoil crosshair", "Ignore smoke / through smoke", "Wall penetration with closest penetration bones", "Min damage and max distance", "Hit priority", "Automatic scope", "First visible hitbox"] },
      { title: "Triggerbot", items: ["Trigger aimbot", "Trigger deadzone and recoil control", "Open line of sight check", "Custom trigger key (hold or toggle)", "AI-based trigger", "Per-weapon settings", "Configurable trigger delay", "Burst mode", "Hitbox targeting", "Auto-scope before trigger", "Enemy team only", "Per-agent binding", "Visible-only trigger", "Wallbang trigger"] },
      { title: "Visuals", items: ["Box ESP: 2D, 3D, corner, outline, filled", "Skeleton", "Agent and weapon icons", "Distance", "Health bar (horizontal / vertical)", "Snapline", "Enemy player and agent names", "ESP trail and kill flash", "Ammo & weapon state", "Scoped indicator", "Velocity ESP", "Reload timer", "Firing direction", "Wall pen visualiser", "Spectator list", "Dropped weapon ESP and glow", "Object health ESP", "Damage tracker", "Planted bomb info", "Utility icons", "Customizable minimap radar", "Bullet tracers", "Chams (8 modes), glow and fresnel", "Enemy backtrack chams", "Custom skin texture and sky image", "Hide HUD"] },
      { title: "World", items: ["World fog with modes and rainbow fog", "Skybox changer (all maps) with RGB colours", "Traps ESP", "World ESP", "Smoke and wall trajectory ESP", "Lineup database"] },
      { title: "Misc", items: ["Unlock all skins", "Buddy changer and CS2 skins", "Third person with custom FOV and keybind", "Aspect ratio and FOV changer", "Perfect viewmodel", "No smoke / no walls", "Anti flash", "Bunny hop", "Fast crouch and fast equip", "Anti AFK", "Instalock agent", "Hand and gun chams", "Kill sound and kill say", "Skip tutorial", "Hide widgets", "Config save / load (local or online)"] },
      { title: "Anti-Aim", items: ["Backtrack with customizable speed", "Pocket timer", "Fake lag", "Backtrack chams (12 styles)", "Anti-aim with jitter and flicker", "Yaw modes: backward, left, right, spin, random, custom", "Pitch modes: default, up, down, random, custom"] },
    ],
  },
  "Zalo Emulator": {
    about: "Run your game through the Zalo emulation layer, tuned for stability, low overhead and a clean setup.",
    requirements: ["Windows 10 / 11 (64-bit)", "Intel or AMD CPU", "Administrator access"],
    features: [
      { title: "Included", items: ["Free internal included", "Bypasses TPM, Secure Boot & HVCI restrictions", "Bypasses VAN 152/5", "One-click system spoofing", "No game or system restart required", "No BIOS flashing or Windows reinstall needed", "Unique builds per user", "Play without the anti-cheat"] },
    ],
  },
  "Zalo Emulator Pro": {
    about: "The private edition of the Zalo emulator: 1:1 Vanguard emulation, a private server per user and dedicated 1-on-1 support. The lifetime plan includes Zalo Valorant Pro.",
    requirements: ["Windows 10 / 11 (64-bit)", "Intel or AMD CPU", "Administrator access"],
    features: [
      { title: "Included", items: ["1:1 Vanguard emulation", "Private server per user", "Dedicated 1-on-1 support", "Bypasses TPM, Secure Boot & HVCI restrictions", "Bypasses VAN 152/5", "One-click system spoofing", "No game or system restart required", "No BIOS flashing or Windows reinstall needed", "Unique builds per user", "Play without the anti-cheat"] },
    ],
  },
  "Zalo Rob Run": {
    about: "Full combat, visuals and loot tools for Rob Run.",
    requirements: ["Contact support to confirm your system compatibility before purchase"],
    features: [
      { title: "Combat", items: ["Normal aim and silent aim", "Hit chance", "Custom keybind", "Aim point", "Adjustable radius", "Smoothing and humanisation", "Deadzone", "Role and team filters (choose who is targeted)", "FOV circle with custom colour", "Target line with custom colour", "Recoil control", "Spread control"] },
      { title: "Visuals", items: ["Player ESP: skeleton, box, name, clan tag, held item, distance", "Reload, vehicle, armour, crouch and sprint states", "Chams", "Radar with out-of-view arrows", "Loot ESP: value, category and rarity, with minimum-value filter", "World ESP: cargo, ATMs, doors, bodybags, vehicles", "Camera ESP", "Alarm ESP", "Base ESP: storage, defences, garages, grow tables, crypto farms", "Workbench ESP"] },
      { title: "Misc", items: ["Battle mode", "FOV changer", "Zoom", "Instant loot search"] },
    ],
  },
  "Outplayed Valorant": {
    about: "An external Valorant build with aimbot, triggerbot and full visuals on one loader.",
    requirements: ["Windows 10 (all versions)", "Windows 11 (all versions)", "All CPUs and GPUs (Intel / AMD / NVIDIA)"],
    features: [
      { title: "Visuals", items: ["Skeleton ESP", "Box ESP", "Head ESP", "Name ESP", "Weapon ESP", "Health Bar", "Agent Name", "Agent Icon", "Utility Icon", "Riot Name", "Snapline", "Visible check", "Memory Radar", "Bomb info", "Self modification", "Custom colors"] },
      { title: "Aimbot", items: ["Hitbox", "FOV", "Smooth", "Hotkey", "RCS (Recoil control system)", "Spread compensation", "Silent-Aim", "Auto Fire", "Draw FOV", "Quick Stop", "Humanisation", "Prediction"] },
      { title: "Triggerbot", items: ["Hotkey", "Custom delay"] },
      { title: "Misc", items: ["Load config", "Save config"] },
    ],
  },
  "Outplayed Valorant Pro": {
    about: "The full internal Valorant build: aimbot, triggerbot, ESP, chams, world, anti-aim, skins and more on one loader.",
    requirements: ["Windows 10 (all versions)", "Windows 11 (23H2)", "All CPUs and GPUs (Intel / AMD / NVIDIA)"],
    features: [
      { title: "Aimbot", items: ["Hitbox", "FOV", "Smooth", "Visible check", "Smoke check", "Third-person visible check", "Wall penetration check", "Hotkey", "RCS (Recoil control system)", "Spread compensation", "Silent-Aim", "Auto Fire", "Draw FOV", "Rainbow FOV", "Peek Assist", "Quick Stop"] },
      { title: "Visuals", items: ["Skeleton ESP", "Box ESP", "Head ESP", "Name ESP", "Weapon ESP", "Health Bar", "Agent Name", "Agent Icon", "Utility Icon", "Riot Name", "Snapline", "Visible check", "Minimap Radar", "Bomb info", "Self modification", "Anti-flash", "China hat", "Bullet tracers", "Custom colors"] },
      { title: "Triggerbot", items: ["Hotkey", "Custom delay"] },
      { title: "World", items: ["Spectator list", "Night mode", "Custom Skybox", "Custom fire debris effect", "Hide smoke"] },
      { title: "Anti-Aim", items: ["Spin", "Jitter", "Hotkeys", "Custom Pitch", "Custom Yaw"] },
      { title: "Chams", items: ["Enemy chams", "Self chams", "Gun chams", "Enemy fresnel", "Self fresnel", "Custom colors"] },
      { title: "Skins/Agents", items: ["Unlock All", "Finisher", "Buddy changer", "Gamerdoc buddy", "CS2 skins", "Wukong Model", "Naruto Sage Mode", "Sova = Alien", "Jett = Nami (One Piece)", "Viper = Rebecca (One Piece)", "Sage = Female-Venom", "Brimstone = Thanos", "Phoenix = Playboi Carti", "Iso = Marshmallow"] },
      { title: "Misc", items: ["Bunnyhop", "FOV changer", "Third person", "Chat spammer", "Fast crouch", "Fast Equip", "Custom kill sound", "Insta lock agent", "Load config", "Save config"] },
    ],
  },
  "Outplayed Valorant Private": {
    about: "The most premium Outplayed bundle: the Vanish HWID spoofer, which temporarily randomises your hardware serials without reinstalling Windows or flashing the BIOS, plus the Private Valorant build for both legit and rage play.",
    features: [
      { title: "Spoofed Components", items: ["CPU (TPM)", "Motherboard", "RAM", "SSD NVMe", "Network Card (ARP)", "Router", "Monitor", "Peripherals (USB IDs)"] },
      { title: "Aimbot", items: ["Smoothness Slider", "Aim FOV Slider", "Visible Check", "Shoot Through Smoke", "Headbox Aiming", "Prediction", "Smooth", "No Spread", "Customizable aim key", "pSilent", "Trigger Bot", "Bone Selector (Head, Pelvis, Legs)"] },
      { title: "ESP", items: ["2D Box", "2.5D Box", "Abilities", "Spike Triangle", "Health", "Weapon Icons", "Util Icons", "Recoil Xhair", "Ping ESP (Key: N)", "Hat", "Gun on Ground", "Spike Timer", "Radar", "Agent Icons", "Snaplines", "Projectile Trajectory"] },
      { title: "Visuals", items: ["Outline", "Weapon on Ground Outline", "Util Outline", "Custom Fresnel Color", "Outline Color", "Wireframe Hands", "Hands Glow", "Gun Chams", "Gun Chams Color (Mask)", "Weapon Outline", "Spike Outline", "Projectile Trail", "Wireframe Gun", "Hands Glow Color", "Gun Glow Color"] },
      { title: "Misc", items: ["Bullet Tracers", "Gamerdoc Gun Buddy", "Custom Melee Models", "Bunnyhop", "Anti-Flash", "CS2 Skins", "Immortal Watermark", "Anti-AFK", "Autolock Agent", "1st Person FOV", "Aspect Ratio", "Disconnect / Skip Tutorial", "Unlock All Skins", "Gun Buddy Slider", "Third Person", "Big Weapons", "Spinbot", "Crosshair", "FOV", "Spectrum Dist", "Spectrum Power", "Skybox", "Apocalypse Mode", "Spectrum Mode", "Skybox Color", "Hellfire Mode"] },
      { title: "Skin/Agents", items: ["Goku", "Mikasa", "Mordecai", "Hinata", "Somenga", "Hatsune Miku", "Princess Lexa", "Rukia", "Banana (Peely)", "Shadow", "Toji", "SpongeBob", "Yeat", "Daffy", "Danny", "Tatsu", "Perlica", "Sukuna", "Emotes (Boogie Down, Floss, Laugh It Up, Take the L, Starlit, Dab)"] },
      { title: "World", items: ["Spectator list", "Night mode", "Custom Skybox", "Custom fire debris effect", "Hide smoke"] },
    ],
  },
  "Outplayed Valorant Skins": {
    about: "Unlock and swap every Valorant skin, buddy, card and finisher at any moment, client sided, on one loader.",
    requirements: ["Windows 10 (all versions)", "Windows 11 (23H2)", "All CPUs and GPUs (Intel / AMD / NVIDIA)"],
    features: [
      { title: "Custom Skins", items: ["CS2 skins", "Custom Outplayed Models"] },
      { title: "Skin Changer", items: ["Swap to any skin at any moment", "Swap to any buddy at any moment", "Swap to any finisher at any moment", "Swap to any custom skin at any moment"] },
      { title: "Unlock All", items: ["Unlock all skins", "Unlock all buddies", "Unlock all cards", "Unlock all finishers", "Unlock all levels", "Save config", "Client sided"] },
    ],
  },
  "Outplayed Fortnite": {
    about: "Aimbot, triggerbot, ESP, radar and visuals for Fortnite on one loader.",
    requirements: ["Windows 10 (all versions)", "Windows 11 (all versions)", "All CPUs and GPUs (Intel / AMD / NVIDIA)"],
    features: [
      { title: "Aimbot", items: ["Enable Combat", "Triggerbot", "Weapon Configs", "Magic Bullet", "No Spread", "Prediction", "Visible Check", "No Target Switch", "Aim Curve", "FOV Circle", "Dynamic FOV", "Aim Line", "Acceleration", "Deadzone", "Close Aim", "OOF Arrows", "Disable Aimbot When", "Disable On No Ammo"] },
      { title: "Visuals", items: ["Enable ESP", "Username", "Platform", "Distance", "Weapon", "Ranks", "Level", "Kills", "Ammo", "Skeleton", "Box", "ESP Preview", "Hide Teammates", "Max Distance", "Spectator List", "Radar"] },
      { title: "Misc", items: ["Watermark", "Crosshair", "V-Sync", "ESP Font", "Menu Opacity"] },
    ],
  },
  "Outplayed Perm": {
    about: "An advanced HWID spoofer that permanently randomises and hides your hardware serials, so you can play again in any game.",
    requirements: ["Windows 10 (all versions)", "Windows 11 (all versions)", "All CPUs and GPUs (Intel / AMD / NVIDIA)", "Secure Boot enabled", "HVCI enabled"],
    features: [
      { title: "Supported Games", items: ["Supports all games", "Valorant", "Fortnite", "Apex Legends", "League of Legends", "Roblox", "FiveM"] },
      { title: "Spoofed Hardware", items: ["CPU (TPM)", "Motherboard", "RAM", "SSD NVMe", "Network Card (ARP)", "Router", "Monitor", "Peripherals (USB IDs)"] },
    ],
  },
  "Outplayed Rob Run": {
    about: "An external Rob Run build with aimbot, triggerbot, radar and visuals on one loader.",
    features: [
      { title: "Included", items: ["Aimbot", "Triggerbot", "Radar", "Visuals"] },
    ],
  },
  "Zaliant Valorant Pro": {
    about: "A private Zaliant build for Valorant with a low ban chance: aimbot, server-side anti-aim, full ESP, chams, outline chams, skins and more.",
    requirements: ["Windows 10 & 11 (all versions)", "AMD & Intel CPUs", "Valorant installed"],
    features: [
      { title: "Aimbot", items: ["Enable Aimbot", "Draw FOV", "No Spread", "Auto Shoot", "360 FOV", "Recoil Control", "Visible Check", "FOV", "Smooth", "Bone"] },
      { title: "Anti Aim", items: ["Anti-Aim (Server Side)", "Spin Value", "Fake Lag", "Jitter Range", "DESYNC Range", "Default Yaw", "Anti Aim Key"] },
      { title: "Visuals", items: ["ESP", "2D Box", "3D Box", "Corner Box", "Skeleton", "Head Circle", "Healthbar", "Distance", "Snapline", "China hat", "Weapon Name", "Agent Name", "Agent Icon", "Traps & Skill Name", "Spike Timer", "Dropped Gun"] },
      { title: "Chams", items: ["Add Color", "Rainbow Chams", "RGB Color", "Brightness", "Gun Chams", "Hand Chams", "Hand Chams Material"] },
      { title: "Other", items: ["Wireframe Hand", "Wireframe Weapon", "Wireframe Self", "Wireframe Enemy", "Custom Fresnel", "Brightness", "Fresnel Enemy Color"] },
      { title: "Outline Chams", items: ["Outline Chams", "Rainbow Outlines", "Preset outlines", "Outline Type", "Always Outlined"] },
      { title: "Skins", items: ["Skin Changer", "Buddy Changer"] },
      { title: "Extra", items: ["View Model Changer", "Aspect Ratio Changer", "Third Person", "FOV Changer", "Bunny Hop", "Anti AFK", "Fast Crouch", "Big Weapon", "Skip Tutorial", "Big Gun Size", "FOV Slider", "Third Person Distance", "Aspect Ratio Value", "View Model Distance", "View Model Width"] },
      { title: "Misc", items: ["SkyBox", "SkyBox RGB", "Custom Sky", "Custom Gun", "Save Config", "Load Config", "Cloud Speed", "Cloud Opacity", "Stars Brightness"] },
    ],
  },
  "Zaliant Valorant": {
    about: "A private Zaliant build for Valorant with a low ban chance: aimbot, full ESP, unlock all and stream proof.",
    requirements: ["Windows 10 & 11 (all versions)", "AMD & Intel CPUs", "Valorant installed"],
    features: [
      { title: "Aimbot", items: ["Enable Aimbot", "Aim Position", "Aim FOV", "Aim Rate", "Idle Time", "Duration", "Visible Check", "Smooth", "X Smooth", "Y Smooth", "RCS"] },
      { title: "Visuals", items: ["ESP", "2D Box", "Corner Box", "Box Type", "Box Thickness", "Headbar", "Skeleton", "Healthbar", "Shieldbar", "Agent Name", "Player Nickname", "Weapon Name", "Spike Timer", "Lineup Helper", "Player List", "Snapline"] },
      { title: "Misc Features", items: ["Unlock All", "Performance Mode", "Draw Cube", "Stream Proof"] },
    ],
  },
  "Zaliant Fortnite": {
    about: "A private external Fortnite cheat: aimbot, silent aim, magic bullet, player and world ESP, radar and per-weapon configs.",
    features: [
      { title: "Aimbot", items: ["Enable Aimbot", "Silent Aim", "Magic Bullet", "Shoot Through Walls", "FOV Circle", "Prediction", "Triggerbot", "Visible Check", "Adjustable Aimbot FOV", "Adjustable Smooth", "Hitbox Selection"] },
      { title: "Exploits", items: ["Magic Bullet", "Magic Bullet FOV", "POI teleports", "No Spread", "Pickaxe Teleport"] },
      { title: "Player ESP", items: ["Spectator list (username, platform, counter)", "Box ESP", "Skeleton ESP", "Name ESP", "Distance ESP", "Weapon ESP", "Snaplines", "Head ESP", "Chams"] },
      { title: "Settings ESP", items: ["ESP Distance", "Box Thickness", "Skeleton Thickness", "Snapline Thickness"] },
      { title: "Custom Colors", items: ["Box", "Skeleton", "Name", "Distance", "Snaplines", "Chams", "Weapons", "Crosshair", "FOV Circle"] },
      { title: "World ESP", items: ["Show Loot", "Show Chests", "Show Llamas", "Show Vehicles", "World ESP Distance"] },
      { title: "Radar", items: ["Enable Radar", "Cross radar", "Show Player Distances", "Radar Range", "Show Loot"] },
      { title: "Weapon Config", items: ["Per-weapon Aimbot Settings", "Profiles for snipers, SMGs, ARs, shotguns and more", "FOV per weapon", "Smooth per weapon"] },
      { title: "General Settings", items: ["In-game menu", "VSync", "Show Watermark", "FPS Counter", "ESP in Lobby", "Custom Crosshair", "Length", "Thickness", "Font Size"] },
    ],
  },
  "Zaliant Rust": {
    about: "A private external Rust cheat: per-weapon aimbot, player, prefab and item ESP, and a long list of misc features.",
    requirements: ["Windows 10 & 11 (all versions)", "AMD & Intel CPUs", "Rust installed"],
    features: [
      { title: "Aimbot", items: ["Per-weapon aimbot with hitbox control", "Pistol profile", "Rifle profile", "Sniper profile", "Shotgun profile", "SMG profile", "Other weapon profiles", "Aimbot enable", "Silent aimbot", "Aimbot speed", "Field of view control", "Maximum distance", "Retarget time", "Detach time", "Filter teammates", "Filter bots", "Filter invisible targets", "Filter knocked targets", "Draw aimbot FOV", "Hitbox selection per category"] },
      { title: "ESP", items: ["Enemy ESP", "Team ESP", "Bot ESP", "Sleeper ESP", "Max draw distance", "Player box", "Head dot", "View angles", "Skeleton ESP", "Out of FOV arrows", "Weapon display", "Distance display", "Player name", "Visibility indicator", "Team index display", "Draggable ESP layout"] },
      { title: "Prefabs ESP", items: ["Category-based prefab ESP management", "Hostiles category", "Traps category", "Crates category", "Farmables category", "Corpses category", "Construction category", "Vehicles category", "Monuments category", "Current category selection", "Enable all (Current category)", "Disable all (Current category)", "Enable all (Global)", "Disable all (Global)", "Prefab search filter", "Max distance per category", "Individual prefab toggles", "Per-prefab color picker", "Automatic long-name truncation"] },
      { title: "Dropped Items ESP", items: ["Item ESP by category and search", "Ammunition category", "Equipment category", "Weapons category", "Constructions category", "Resources category", "Clothes category", "Food category", "Meds category", "Traps category", "Misc category", "Components category", "Electrical category", "Fun category", "Current category selection", "Enable all (Current category)", "Disable all (Current category)", "Enable all (Global)", "Disable all (Global)", "Item search filter", "Max distance per category", "Individual item toggles", "Per-item color picker", "Automatic long-name truncation"] },
      { title: "Misc", items: ["Instant Eoka", "Instant bow", "Instant compound", "Thick bullet", "Head hitbox override", "Material override", "No recoil percentage", "No sway percentage", "No spread percentage", "Fire rate percentage", "No slow down", "Long hit", "Spiderman (Keybind)", "Omni sprint (Keybind)", "Debug camera (Keybind)", "Shoot mounted (Keybind)", "Jump shoot (Keybind)", "Flyhack (Keybind)", "Farm assist", "Fast loot", "Bright caves", "Bright night", "X-ray (Keybind)", "Zoom (Keybind)", "Zoom FOV control", "Layer removal options"] },
      { title: "Config", items: ["Config name input", "Add configuration", "Configuration list", "Load configuration", "Save configuration", "Delete configuration", "Clear configuration", "Overlay FPS control", "Developer mode", "Combat mode toggle", "Combat mode keybind option"] },
    ],
  },
  "Zaliant Perm": {
    about: "A permanent HWID spoofer that works for every game, with TPM bypass, Vanguard cleaner and EAC / BattlEye spoofing. Updated to V5.0 with a brand-new interface: the old CMD loader is now a modern app with a hardware overview, one-click spoofing and a built-in cleanup studio.",
    requirements: ["Windows 10 & 11 (incl. the latest 26H2 update)", "AMD & Intel CPUs", "All motherboards supported"],
    features: [
      { title: "V5.0 Update", items: ["Redesigned spoofer interface (CMD to a modern GUI)", "Windows 11 26H2 support", "Fully compatible with Vanguard Pre-Check", "Improved security and protection", "Existing customers: redownload the loader from your Discord guide channel"] },
      { title: "Spoofer", items: ["TPM Bypass", "Driverless TPM Spoofing", "All Games Spoof", "Valorant Spoof", "EAC/BE Spoof", "ASUS Spoof", "Vanguard Cleaner", "Clean Traces in one click", "Seed generator for unique serials"] },
      { title: "Hardware Overview", items: ["CPU, GPU, RAM and storage at a glance", "Windows build detection", "Motherboard serial view before and after spoofing"] },
      { title: "Cleanup Studio", items: ["Temporary files", "Browser cache", "Recycle bin", "Downloads", "Large files (100 MB+)", "Scan on opening", "Skip files in use", "Local cleanup report", "Completion notification"] },
    ],
  },
  "Pirates Emulator": {
    about: "PiratesHunt EAC emulator: a high-end emulation tool made for Fortnite, with hardware identity protection and anti-cheat emulation in a fast, easy interface.",
    requirements: ["Windows 10 & 11 (all builds)", "AMD & Intel CPUs", "All motherboards supported"],
    features: [
      { title: "Core Features", items: ["UAC detection emulation (keeps features like no spread undetected)", "EAC HWID emulation", "UAC HWID emulation", "Premium, intuitive UI", "Automatic background updates"] },
    ],
  },
  "Zalo Rust": {
    about: "Zalo's external Rust cheat. Contact support in our Discord to confirm your system is compatible before buying.",
    requirements: ["Contact support to confirm your system compatibility before purchase"],
    features: [
    ],
  },
};

/* GALLERY:start — imágenes de cada producto (las genera herramientas/galerias.py) */
const GALLERY = {
  "Outplayed Valorant": ["assets/products/gallery/outplayed-valorant/1.webp", "assets/products/gallery/outplayed-valorant/2.webp", "assets/products/gallery/outplayed-valorant/3.webp", "assets/products/gallery/outplayed-valorant/4.webp", "assets/products/gallery/outplayed-valorant/5.webp", "assets/products/gallery/outplayed-valorant/6.webp"],
  "Outplayed Valorant Pro": ["assets/products/gallery/outplayed-valorant-pro/1.webp", "assets/products/gallery/outplayed-valorant-pro/2.webp", "assets/products/gallery/outplayed-valorant-pro/3.webp", "assets/products/gallery/outplayed-valorant-pro/4.webp", "assets/products/gallery/outplayed-valorant-pro/5.webp"],
  "Outplayed Valorant Private": ["assets/products/gallery/outplayed-valorant-private/1.webp"],
  "Outplayed Valorant Skins": ["assets/products/gallery/outplayed-valorant-skins/1.webp", "assets/products/gallery/outplayed-valorant-skins/2.webp"],
  "Outplayed Fortnite": ["assets/products/gallery/outplayed-fortnite/1.webp", "assets/products/gallery/outplayed-fortnite/2.webp", "assets/products/gallery/outplayed-fortnite/3.webp", "assets/products/gallery/outplayed-fortnite/4.webp"],
  "Outplayed Perm": ["assets/products/gallery/outplayed-perm/1.webp"],
  "Outplayed Rob Run": ["assets/products/gallery/outplayed-rob-run/1.webp"],
  "Zaliant Valorant Pro": ["assets/products/gallery/zaliant-valorant-pro/1.webp", "assets/products/gallery/zaliant-valorant-pro/2.webp"],
  "Zaliant Valorant": ["assets/products/gallery/zaliant-valorant/1.webp", "assets/products/gallery/zaliant-valorant/2.webp"],
  "Zaliant Fortnite": ["assets/products/gallery/zaliant-fortnite/1.webp", "assets/products/gallery/zaliant-fortnite/2.webp"],
  "Zaliant Rust": ["assets/products/gallery/zaliant-rust/1.webp", "assets/products/gallery/zaliant-rust/2.webp"],
  "Zaliant Perm": ["assets/products/gallery/zaliant-perm/v5-1.webp", "assets/products/gallery/zaliant-perm/v5-2.webp", "assets/products/gallery/zaliant-perm/v5-3.webp"],
  "Zaliant Rob Run": ["assets/products/gallery/zaliant-rob-run/1.webp", "assets/products/gallery/zaliant-rob-run/2.webp", "assets/products/gallery/zaliant-rob-run/3.webp"],
  "Zalo Fortnite": ["assets/products/gallery/zalo-fortnite/1.webp"],
  "Zalo R6": ["assets/products/gallery/zalo-r6/1.webp"],
  "Zalo Valorant": ["assets/products/gallery/zalo-valorant/1.webp"],
  "Zalo Valorant Pro": ["assets/products/gallery/zalo-valorant-pro/1.webp"],
  "Zalo Emulator": ["assets/products/gallery/zalo-emulator/1.webp"],
  "Zalo Emulator Pro": ["assets/products/gallery/zalo-emulator-pro/1.webp"],
  "Zalo Rob Run": ["assets/products/gallery/zalo-rob-run/1.webp"],
  "Pirates Emulator": ["assets/products/gallery/pirates-emulator/1.webp", "assets/products/gallery/pirates-emulator/2.webp"],
  "Bullet Spoofer": ["assets/products/gallery/bullet-spoofer/1.webp", "assets/products/gallery/bullet-spoofer/2.webp", "assets/products/gallery/bullet-spoofer/3.webp"],
};
/* GALLERY:end */

/* --------------------------------------------------------------------------
   FREE TOOLS (free-tools.html). Para añadir otro programa, copia un bloque.
   download: "" → sin botón de descarga (si hay invitación de Discord, el botón lleva allí)
   -------------------------------------------------------------------------- */
const TOOLS = [
  {
    id: "reborned-sc", name: "404 Services SC", kind: "Serial Checker", version: "1.0", size: "480 KB",
    os: "Win 10 / 11 · x64", icon: "assets/tools/reborned-sc-icon.svg?v=20261209", download: "",
    tagline: "Every hardware ID on your PC. Hide them in one click.",
    shots: [
      { label: "Serials", src: "assets/tools/reborned-sc-serials.webp" },
      { label: "System", src: "assets/tools/reborned-sc-system.webp" },
    ],
    // Ventana interactiva de la web: datos de EJEMPLO (inventados), no son de ningún PC real
    demo: {
      serials: [
        ["Hard Drive", [["Serial", "0025_38B5_71B4_7A3C.", 1], ["Model", "SAMSUNG MZVLQ512HBLU-00B00"]]],
        ["SMBIOS Data", [["Motherboard", "AL8K2M4P7Q3", 1], ["UUID", "6E3F1A2B-7C4D-11EE-9A5B-5E1D08", 1], ["Memory PartNumber", "M471A2G43AB2-CWE"], ["Memory Serial", "32A1F04C", 1]]],
        ["Network", [["MAC Address", "B4-2E-99-5A-17-7C", 1], ["ARP Entry 1", "7E-41-C2-08-9D-64", 1], ["ARP Entry 2", "N/A"], ["ARP Entry 3", "N/A"], ["ARP Entry 4", "N/A"]]],
        ["TPM", [["Status", "Present"], ["Version", "2.0"]]],
      ],
      system: [
        ["System", [["Windows", "Windows 11 Pro (Build 26200)"], ["CPU", "AMD Ryzen 7 5800X 8-Core"], ["GPU", "NVIDIA GeForce RTX 3070"]]],
        ["404 Services", [["Version", "404 SERVICES SC V1.0"], ["Website", CONFIG.siteUrl.replace(/^https?:\/\//, ""), 0, "index.html"], ["Discord", "Join our server", 0, "discord"], ["Spoofers", "View all spoofers", 0, "hwid-spoofer.html"]]],
        ["Basic Information", [["Secure Boot", "Off", 0, 0, "off"], ["TPM", "On", 0, 0, "on"], ["HVCI", "Off", 0, 0, "off"], ["Virtualization", "On", 0, 0, "on"], ["VT-d / IOMMU", "On", 0, 0, "on"]]],
        ["Status", [["Serials", "Hidden", 0, 0, "state"], ["Disks found", "1"]]],
      ],
      hwid: "F5C8E1A93B07D2E4",
    },
    facts: ["v1.0", "480 KB", "Windows 10 & 11", "Read-only", "No install", "Sends nothing"],
  },
];
const TOOLS_SOON = [
  { name: "Next free tool", text: "Another free utility is in the works. Join the Discord to get it first." },
  { name: "Your idea here", text: "Tell us which free tool you want next in our Discord and we may build it." },
];
const TOOLS_FAQ = [
  { q: "Are the tools really free?", a: "Yes. No key, no account and no payment. They are our way of giving something back to the community." },
  { q: "Where do I download them?", a: "In the #free-tools channel of our Discord. Join the server and the download is pinned there with every update." },
  { q: "Is 404 Services SC safe?", a: "It only reads information that Windows already exposes. It does not change your system, does not need administrator rights and does not send anything over the internet." },
  { q: "Windows SmartScreen shows a warning, why?", a: "Small new programs without a paid code-signing certificate trigger SmartScreen at first. Click More info and Run anyway. The file is the one posted in our Discord." },
  { q: "Does 404 Services SC spoof my hardware?", a: "No, it only shows your IDs. If you need new ones, check our HWID spoofers in the store." },
];

/* --------------------------------------------------------------------------
   PÁGINAS POR JUEGO (valorant.html, fortnite.html…). Las genera
   herramientas/paginas-juegos.py; aquí solo están los textos.
   -------------------------------------------------------------------------- */
const GAMES = [
  { slug: "valorant", category: "Valorant", name: "Valorant", title: "Valorant Cheats",
    intro: "Every Valorant cheat we sell in one place: Outplayed builds (Xenon, Elysian, Vanish and Swap) plus emulators, with live status and instant Discord delivery.",
    faq: [
      { q: "Which Valorant cheat should I choose?", a: "Standard builds are the best value for most players. Pro and Private builds add extra features and a smaller user base. Open a ticket on Discord if you want a recommendation for your setup." },
      { q: "Do I need a spoofer for Valorant?", a: "Only if your hardware is already banned. If it is, pair the cheat with one of our HWID spoofers and follow the private setup guide." },
      { q: "Is the status on this page live?", a: "Yes. The status of each product is read from the developer's own status page every few minutes." },
    ] },
  { slug: "fortnite", category: "Fortnite", name: "Fortnite", title: "Fortnite Cheats",
    intro: "Fortnite cheats and EAC emulators from Outplayed and Pirates: aimbot, ESP and private builds with a live status and instant Discord delivery.",
    faq: [
      { q: "Which Fortnite product is best for me?", a: "Private builds are the safest option for regular play. The Pirates emulator is made for players who need EAC emulation. Ask in a ticket if you are unsure." },
      { q: "Does it work after Fortnite updates?", a: "After a game update a product may show Updating for a short time. The status on this page changes automatically when the developer pushes the fix." },
      { q: "How fast is delivery?", a: "Pay on the website, open a ticket with your invoice ID and your key is sent in the ticket." },
    ] },
  { slug: "rust", category: "Rust", name: "Rust", title: "Rust Cheats",
    intro: "Rust externals from Zalo and Zaliant with ESP, aim assistance and loot tools. Pick the key length you need, pay online and get your key through Discord.",
    faq: [
      { q: "Are the Rust cheats external?", a: "Yes, both Rust products run externally. Check the requirements on each product page before buying." },
      { q: "Do I need to confirm compatibility?", a: "For Zalo Rust we recommend opening a ticket first so support can confirm your system is compatible." },
    ] },
  { slug: "rainbow-six", category: "Rainbow Six", name: "Rainbow Six Siege", title: "Rainbow Six Siege Cheats",
    intro: "Rainbow Six Siege cheats with ESP and aim features, delivered through Discord with a private setup guide and a live product status.",
    faq: [
      { q: "Which Windows versions are supported?", a: "Windows 10 and 11 from 22H2 to 26H2 with Intel or AMD CPUs. Rainbow Six Siege must be installed." },
      { q: "Where do I get the loader?", a: "After your purchase the product role unlocks a private guide channel on Discord with the loader and the steps." },
    ] },
  { slug: "rob-run", category: "Rob Run", name: "Rob Run", title: "Rob Run Cheats",
    intro: "Rob Run cheats by Outplayed. Compare builds, check the live status and get your key through a Discord ticket.",
    faq: [
      { q: "Which Rob Run cheat do you sell?", a: "Outplayed Elite, one of the most complete Rob Run cheats. Check its feature tabs on the product page, or ask in a ticket." },
      { q: "What if a product is out of stock?", a: "Out of stock products cannot be bought until the developer releases them again. The status updates automatically." },
    ] },
  { slug: "hwid-spoofer", category: "Windows", name: "HWID Spoofers", title: "HWID Spoofers",
    intro: "Permanent and temporary HWID spoofers for every game: Zaliant Perm, Outplayed Perm, Bullet Spoofer and 404 Services Temp. Get unbanned hardware and play again.",
    faq: [
      { q: "Permanent or temporary spoofer?", a: "A permanent spoofer changes your serials once and keeps them. A temporary spoofer only changes them until you restart, which is useful for testing or occasional use." },
      { q: "Which games are supported?", a: "Our spoofers work for Valorant (Vanguard), EAC and BattlEye games. Check each product page for the exact list." },
      { q: "Can I check if the spoof worked?", a: "Yes. Compare your serials before and after spoofing with a serial checker. Ask in our Discord and we will point you to one." },
    ] },
];

/* ==========================================================================
   LÓGICA DE LA WEB — no necesitas editar a partir de aquí
   ========================================================================== */

const NAV = [
  { id: "home", label: "Home", href: "index.html" },
  { id: "products", label: "Products", href: "products.html" },
  { id: "status", label: "Status", href: "status.html" },
  { id: "tools", label: "Free Tools", href: "free-tools.html" },
  { id: "guides", label: "Guides", href: "guides.html" },
  { id: "faq", label: "FAQ", href: "faq.html" },
  { id: "account", label: "Account", href: "account.html" },
];

const ST = {
  ok: { label: "Available", cls: "ok", hint: "Ready to buy" },
  warn: { label: "Updating", cls: "warn", hint: "New version in progress" },
  off: { label: "Out of stock", cls: "off", hint: "Unavailable for now" },
};
const ST_ALIAS = { available: "ok", disponible: "ok", updating: "warn", actualizando: "warn", "out of stock": "off", agotado: "off" };

const ico = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICONS = {
  chat: ico('<path d="M21 12a8 8 0 0 1-11.8 7L4 20l1.2-4.4A8 8 0 1 1 21 12z"/>'),
  shield: ico('<path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6z"/><path d="m9 12 2 2 4-4"/>'),
  check: ico('<circle cx="12" cy="12" r="9"/><path d="m8.5 12 2.5 2.5 4.5-5"/>'),
  alert: ico('<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5v.01"/>'),
  pulse: ico('<path d="M3 12h4l2.5-7 5 14 2.5-7h4"/>'),
  refresh: ico('<path d="M20 5v5h-5"/><path d="M4 19v-5h5"/><path d="M19.5 10A8 8 0 0 0 5 8M4.5 14A8 8 0 0 0 19 16"/>'),
  xcircle: ico('<circle cx="12" cy="12" r="9"/><path d="m15 9-6 6M9 9l6 6"/>'),
  grip: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="9" cy="6" r="1.6"/><circle cx="15" cy="6" r="1.6"/><circle cx="9" cy="12" r="1.6"/><circle cx="15" cy="12" r="1.6"/><circle cx="9" cy="18" r="1.6"/><circle cx="15" cy="18" r="1.6"/></svg>',
  send: ico('<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>'),
  tag: ico('<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8z"/><circle cx="7" cy="7" r="1.5"/>'),
  headset: ico('<path d="M3 14v-2a9 9 0 0 1 18 0v2"/><path d="M21 15a2 2 0 0 1-2 2h-1v-6h1a2 2 0 0 1 2 2zM3 15a2 2 0 0 0 2 2h1v-6H5a2 2 0 0 0-2 2z"/>'),
  grid: ico('<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>'),
  bag: ico('<path d="M6 8h12l1 12H5z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>'),
};

const $ = (sel, root = document) => root.querySelector(sel);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const money = (n) => new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR" }).format(n);
const statusOf = (p) => ST[ST_ALIAS[String(p.status || "").trim().toLowerCase()] || "ok"];
// insignia de estado (tarjetas, ficha, panel y página de estado)
function sbadge(st, tag = "span", attrs = "", extra = "") {
  const icon = { ok: ICONS.check, warn: ICONS.refresh, off: ICONS.xcircle }[st.cls];
  return `<${tag} class="sbadge st-${st.cls}${extra ? " " + extra : ""}"${attrs}>${icon}${st.label}</${tag}>`;
}
const isDay = (x) => /^(1\s*day|24\s*hours?)\b/i.test(x.label);
const dayPlan = (p) => (p.plans || []).find(isDay);
const fromPrice = (p) => (p.plans && p.plans.length ? Math.min(...p.plans.map((x) => x.price)) : p.price || 0);
const slug = (p) => p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const urlOf = (p) => `product.html?id=${slug(p)}`;
const page = document.body.dataset.page;
const SB_URL = "https://revaqphykwrawrdhbhpt.supabase.co";
const SB_KEY = "sb_publishable_t4kwllt0l6GkzXYZltiMdA_h_zGcRn1";

// Productos añadidos desde el panel de staff (Supabase). Si falla, la web
// sigue con los productos de script.js.
async function loadSiteProducts() {
  if (!/^https?:$/.test(location.protocol)) return;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 1500);
  try {
    const res = await fetch(`${SB_URL}/rest/v1/site_products?select=slug,data&active=eq.true&order=sort.asc,created_at.asc`, {
      headers: { apikey: SB_KEY },
      cache: "no-store",
      signal: ctrl.signal
    });
    if (!res.ok) return;
    const rows = await res.json();
    const seen = new Set(products.map((p) => slug(p)));
    for (const row of rows) {
      const p = row.data;
      if (!p || !p.name) continue;
      const key = row.slug || slug(p);
      if (seen.has(key)) continue;
      p.fromDb = true;
      products.push(p);
      seen.add(key);
    }
  } catch {} finally { clearTimeout(timer); }
}

// acepta "discord.gg/xyz" o "https://discord.gg/xyz"
const fullUrl = (u) => {
  u = String(u || "").trim();
  return u ? (/^https?:\/\//i.test(u) ? u : "https://" + u) : "";
};
const hostOf = (u) => { try { return new URL(u).host.replace(/^www\./, ""); } catch { return ""; } };
const discord = esc(fullUrl(CONFIG.discordUrl));
const communityUrl = fullUrl(CONFIG.communityUrl);
const community = esc(communityUrl);
const communityName = esc(hostOf(communityUrl));
const ext = 'target="_blank" rel="noopener"';
// enlace a Discord solo si hay invitación configurada; si no, texto plano
const dtext = (label) => (discord ? `<a href="${discord}" ${ext}>${label}</a>` : label);
const brandName = CONFIG.brand.charAt(0) + CONFIG.brand.slice(1).toLowerCase();
// enlaces marcados con data-discord en el HTML estático
function wireDiscord() {
  document.querySelectorAll("a[data-discord]").forEach((a) => {
    if (!discord) return a.remove();
    a.href = CONFIG.discordUrl;
    a.target = "_blank";
    a.rel = "noopener";
  });
}


/* ---------- Barra superior, navbar y footer ---------- */
function renderHeader() {
  const host = $("#site-header");
  if (!host) return;
  const current = page === "product" || page === "game" ? "products" : page;
  const links = NAV.map((n) => `<a href="${n.href}"${n.id === current ? ' aria-current="page"' : ""}>${n.label}</a>`).join("");
  host.innerHTML = `
    <a class="skip" href="#main">Skip to content</a>
    <div class="topbar"><span>${esc(CONFIG.topbar.text)}</span>${discord ? `<a href="${discord}" ${ext}>${esc(CONFIG.topbar.link)}</a>` : ""}</div>
    <nav class="nav" aria-label="Main">
      <div class="nav-pill">
        <a class="brand" href="index.html" aria-label="${esc(CONFIG.brand)} home"><img src="assets/logo.png" alt="" width="34" height="22"><span>${esc(CONFIG.brand)}</span></a>
        <div class="nav-links">${links}</div>
        <div class="nav-right">
          ${discord ? `<a class="btn btn--accent btn--pill" href="${discord}" ${ext}>${ICONS.chat}Join Discord</a>` : ""}
          <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-drawer" aria-label="Open menu"><span></span><span></span><span></span></button>
        </div>
      </div>
      <div class="nav-drawer" id="nav-drawer">${links}${discord ? `<a class="btn btn--accent btn--block" href="${discord}" ${ext}>${ICONS.chat}Join Discord</a>` : ""}</div>
    </nav>`;
  const nav = $(".nav", host);
  const toggle = $(".nav-toggle", host);
  const drawer = $("#nav-drawer", host);
  const setOpen = (open) => {
    drawer.classList.toggle("open", open);
    nav.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  toggle.addEventListener("click", () => setOpen(!drawer.classList.contains("open")));
  document.addEventListener("keydown", (e) => e.key === "Escape" && setOpen(false));
  const onScroll = () => nav.classList.toggle("scrolled", scrollY > 24);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function renderFooter() {
  const host = $("#site-footer");
  if (!host) return;
  host.innerHTML = `
    <div class="footer"><div class="container">
      <div class="footer-grid">
        <div>
          <div class="footer-brand">
            <a class="brand" href="index.html"><img src="assets/logo.png" alt="" width="46" height="30"><span>${esc(CONFIG.brand)}</span></a>
            <span class="chip"><i></i>${esc(CONFIG.footerChip)}</span>
          </div>
          ${community && communityName ? `<p class="foot-alt">Community app: <a href="${community}" ${ext} aria-label="Our community app on ${communityName}"><b>${communityName}</b></a></p>` : ""}
          <p>${esc(CONFIG.footerAbout)}</p>
          <h2>Our Products</h2>
          <ul class="dash-list">${products.map((p) => `<li><a href="${urlOf(p)}">${esc(p.name)}</a></li>`).join("")}</ul>
        </div>
        <div class="footer-col">
          <h2>Games</h2>
          <ul class="bullet-list">${GAMES.map((g) => `<li><a href="${g.slug}.html">${esc(g.title)}</a></li>`).join("")}</ul>
        </div>
        <div class="footer-col">
          <h2>Quick Links</h2>
          <p>${esc(CONFIG.footerLinksText)}</p>
          <ul class="bullet-list">
            ${NAV.map((n) => `<li><a href="${n.href}">${n.label}</a></li>`).join("")}
            ${discord ? `<li><a href="${discord}" ${ext}>Discord</a></li>` : ""}
            <li><a href="staff.html">Staff portal</a></li>
          </ul>
        </div>
      </div>
      <div class="legal">
        ${CONFIG.legal.map((t) => `<p>${esc(t)}</p>`).join("")}
        <p>© ${new Date().getFullYear()} ${esc(CONFIG.brand)}. All rights reserved.</p>
      </div>
    </div></div>`;
}

/* ---------- Tarjeta de producto (toda la tarjeta enlaza a su ficha) ---------- */
const HUES = [212, 220, 205, 226, 198, 214];
function coverOf(p, i) {
  return p.image
    ? `<img src="${esc(p.image)}" alt="" loading="lazy">`
    : `<div class="cover-gen" style="--h:${HUES[i % HUES.length]}"><img src="assets/logo.png" alt="" loading="lazy"></div>`;
}
function productCard(p, i) {
  const st = statusOf(p);
  return `
    <a class="pcard" href="${urlOf(p)}" data-reveal style="--d:${(i % 3) * 90}ms">
      <div class="pcard-media">${coverOf(p, i)}</div>
      <p class="pcard-for">For ${esc(p.category)}.</p>
      <h3>${esc(p.name)}</h3>
      ${dayPlan(p) && dayPlan(p).price === fromPrice(p)
        ? `<p class="pcard-label">Try it for a day</p><p class="pcard-price">${money(fromPrice(p))}</p>`
        : `<p class="pcard-label">Starting price</p><p class="pcard-price">from ${money(fromPrice(p))}</p>`}
      <p class="pcard-st">${sbadge(st)}</p>
      <span class="btn btn--block ${st.cls === "off" ? "" : "btn--light"}"${st.cls === "off" ? ' aria-disabled="true"' : ""}>${st.cls === "off" ? "Out of Stock" : "Purchase Now"}</span>
    </a>`;
}

/* ---------- FAQ (acordeón) ---------- */
function renderFaq(host, items) {
  host.innerHTML = items
    .map(
      (f, i) => `
      <div class="faq-item" data-reveal style="--d:${Math.min(i, 5) * 60}ms">
        <h3><button class="faq-q" type="button" aria-expanded="false" aria-controls="faq-a-${i}" id="faq-q-${i}">${esc(f.q)}</button></h3>
        <div class="faq-a" id="faq-a-${i}" role="region" aria-labelledby="faq-q-${i}"><div><p>${esc(f.a)}</p></div></div>
      </div>`
    )
    .join("");
  host.addEventListener("click", (e) => {
    const btn = e.target.closest(".faq-q");
    if (!btn) return;
    const item = btn.closest(".faq-item");
    const open = !item.classList.contains("open");
    item.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", String(open));
  });
}

/* ---------- Portada ---------- */
function renderHero(h) {
  // destellos del hero (posiciones fijas pseudoaleatorias)
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  $("#hero-bg").innerHTML = Array.from({ length: 24 }, () =>
    `<span class="star" style="left:${(rnd() * 96 + 2).toFixed(1)}%;top:${(rnd() * 86 + 6).toFixed(1)}%;--s:${(6 + rnd() * 9).toFixed(0)}px;--t:${(3 + rnd() * 4).toFixed(1)}s;--dl:-${(rnd() * 5).toFixed(1)}s">✦</span>`
  ).join("");

  $("#hero-badge").innerHTML = `<i></i>${esc(h.badge)}<b>›</b>`;
  if (discord) $("#hero-badge").href = CONFIG.discordUrl;
  $("#hero-title").innerHTML = `${esc(h.titleStart)} <span class="accent">${esc(h.titleAccent)}</span>`;
  $("#hero-sub").textContent = h.subtitle;
  $("#hero-cta").innerHTML = `<a class="btn btn--light" href="products.html">Get Started</a>${discord ? `<a class="btn btn--dark" href="${discord}" ${ext}>Join Discord</a>` : ""}`;

}

function renderHome() {
  const h = CONFIG.hero;
  const a = CONFIG.advantages;

  if ($("#hero-title")) renderHero(h);

  const featured = products.filter((p) => p.featured).sort((a, b) => (b.fromDb ? 1 : 0) - (a.fromDb ? 1 : 0));
  $("#featured").innerHTML = (featured.length ? featured : products).slice(0, 3).map(productCard).join("");

  const sample = products[0] ? products[0].name : "your product";
  const tally = { ok: 0, warn: 0, off: 0 };
  products.forEach((p) => tally[statusOf(p).cls]++);
  const minFrom = products.length ? Math.min(...products.map(fromPrice)) : 0;

  // licencias únicas con su precio más bajo (Day, Week, Month, One-time, Lifetime…)
  const ORDER = ["day", "week", "month", "one-time", "lifetime"];
  const keyMap = new Map();
  products.forEach((p) => (p.plans || []).forEach((x) => {
    const k = x.label.replace(/^1\s+/, "").replace(/\s*Key$/i, "").trim();
    keyMap.set(k, Math.min(keyMap.has(k) ? keyMap.get(k) : Infinity, x.price));
  }));
  const rank = (k) => { const n = ORDER.indexOf(k.toLowerCase()); return n < 0 ? 99 : n; };
  const keyTiles = [...keyMap].sort((x, y) => rank(x[0]) - rank(y[0])).slice(0, 6);

  const cap = (x) => `<p class="cell-cap"><b>${esc(x.title)}</b> ${esc(x.text)}</p>`;
  const wall = `<div class="wordwall" aria-hidden="true">${(brandName.toLowerCase() + " ").repeat(220)}</div>`;
  const dashRows = products.slice(0, 4).map((p) => {
    const st = statusOf(p);
    return `<div class="dash-tr"><span>${esc(p.name)}</span><span>${esc(p.category)}</span>${sbadge(st)}<span>${money(fromPrice(p))}</span></div>`;
  }).join("");

  $("#bento").innerHTML = `
    <article class="cell w2" data-reveal>
      <div class="cell-visual">${wall}
        <div class="deliver" aria-hidden="true"><small>Payment Confirmed</small><span>${ICONS.send}Key Sent</span></div>
      </div>
      ${cap(a.delivery)}
    </article>
    <article class="cell w2" data-reveal style="--d:80ms">
      <div class="cell-visual"><div class="orbit" aria-hidden="true"><i></i><i></i><i></i><span>${ICONS.shield}</span></div></div>
      ${cap(a.payments)}
    </article>
    <article class="cell w3" data-reveal style="--d:160ms">
      <div class="cell-visual">
        <div class="dash" aria-hidden="true">
          <div class="dash-side">
            <img src="assets/logo.png" alt="">
            <p>Menu</p>
            <span class="on">Overview</span><span>Products</span><span>Status</span><span>Tickets</span>
          </div>
          <div class="dash-main">
            <p class="dash-crumb">Dashboard /</p>
            <p class="dash-title">Product Status</p>
            <p class="dash-sub">Live status of every ${esc(brandName)} product.</p>
            <div class="dash-stats">
              <div><small>Products</small><b>${products.length}</b></div>
              <div><small>Available</small><b>${tally.ok}</b></div>
              <div><small>Updating</small><b>${tally.warn}</b></div>
              <div><small>Keys from</small><b>${money(minFrom)}</b></div>
            </div>
            <div class="dash-table"><p class="dash-th">Products</p>${dashRows}</div>
          </div>
        </div>
      </div>
      ${cap(a.updates)}
    </article>
    <article class="cell w3" data-reveal>
      <div class="cell-visual">
        <div class="ticket" aria-hidden="true">
          <p class="ticket-h"><span>#</span>ticket-0001</p>
          <p class="ticket-sub">Private channel · You &amp; the ${esc(brandName)} team</p>
          <div class="ticket-msg">
            <div class="ticket-top"><b><img src="assets/logo.png" alt="">${esc(brandName)} Team</b><em>Staff</em></div>
            <p>Payment confirmed. Here's your ${esc(sample)} key, enjoy!</p>
          </div>
        </div>
      </div>
      ${cap(a.support)}
    </article>
    <article class="cell w2" data-reveal style="--d:80ms">
      <div class="cell-visual"><div class="fees" aria-hidden="true"><span class="fees-ico">${ICONS.tag}</span><p>No Extra<br>Fees</p></div></div>
      ${cap(a.fees)}
    </article>
    <article class="cell w2" data-reveal style="--d:160ms">
      <div class="cell-visual"><div class="tiles" aria-hidden="true">${keyTiles.map(([k, v]) => `<span${/life/i.test(k) ? ' class="on"' : ""}><b>${esc(k)}</b><small>from ${money(v)}</small></span>`).join("")}</div></div>
      ${cap(a.keys)}
    </article>
    <article class="cell w7 support" data-reveal>
      <div>
        <p class="support-big">24/7</p>
        <p class="support-word">Support</p>
        <div class="support-cta">
          ${discord ? `<a class="btn btn--accent" href="${discord}" ${ext}>${ICONS.headset}Get Support</a>` : ""}
          <a class="btn btn--dark" href="status.html">${ICONS.grid}Product Status</a>
        </div>
      </div>
    </article>`;

  renderGuarantee();
  renderCompare();
}

/* ---------- Portada: garantía + "pruébalo un día" ---------- */
function renderGuarantee() {
  const host = $("#guar");
  if (!host) return;
  const days = products
    .filter((p) => dayPlan(p) && statusOf(p).cls !== "off")
    .sort((a, b) => dayPlan(a).price - dayPlan(b).price || a.name.localeCompare(b.name))
    .slice(0, 5);
  const steps = [
    ["Tell us in your ticket", "Key not working? Write it in the same ticket where you got it."],
    ["We fix it with you", "The team checks your setup step by step until it runs."],
    ["New key or your money back", "Still not working? You get a replacement or a full refund."],
  ];
  host.innerHTML = `
    <div class="guar-main">
      <span class="pill"><span class="pill-ico">${ICONS.shield}</span>Working Key Guarantee</span>
      <h2 id="t-guarantee">Your key works, <span class="accent">or you get your money back.</span></h2>
      <p class="guar-sub">Zero risk on your order. If it doesn't run, it's on us.</p>
      <ol class="guar-steps">${steps.map(([t, d], i) => `<li><span class="guar-n">0${i + 1}</span><div><b>${esc(t)}</b><p>${esc(d)}</p></div></li>`).join("")}</ol>
      <p class="guar-fine">Report it within 24 hours of delivery. Bans and change of mind are not covered. <a href="faq.html">Full terms</a></p>
    </div>
    ${days.length ? `
    <aside class="guar-try" aria-labelledby="t-try">
      <p class="guar-kicker">Not sure yet?</p>
      <h3 id="t-try">Try it for a day</h3>
      <p class="guar-try-sub">1 Day Keys from <b>${money(dayPlan(days[0]).price)}</b>. Like it? Go for a week or lifetime next.</p>
      <ul class="guar-list">${days.map((p) => `<li><a href="${urlOf(p)}"><span><small>${esc(p.category)}</small>${esc(p.name)}</span><b>${money(dayPlan(p).price)}</b></a></li>`).join("")}</ul>
      <a class="btn btn--light btn--block" href="products.html">${ICONS.bag}See all products</a>
    </aside>` : ""}`;
}

/* ---------- How it works: comparador de dos imágenes ---------- */
function renderCompare() {
  const host = $("#compare");
  const c = CONFIG.compare;
  if (!host || !c) return;
  const tag = (txt, side) => (txt ? `<span class="compare-tag compare-tag--${side}">${esc(txt)}</span>` : "");

  host.innerHTML = `
    <div class="compare-in">
      <div class="compare-stage" style="--x:50%">
        <img class="compare-img" src="${esc(c.before)}" alt="${esc(c.beforeLabel || "Before")}" draggable="false">
        <img class="compare-img compare-top" src="${esc(c.after)}" alt="${esc(c.afterLabel || "After")}" draggable="false">
        ${tag(c.beforeLabel, "l")}${tag(c.afterLabel, "r")}
        <input class="compare-range" type="range" min="0" max="100" value="50" aria-label="Slide to compare both images">
        <span class="compare-line" aria-hidden="true"><i>${ICONS.grip}</i></span>
      </div>
    </div>`;

  const stage = $(".compare-stage", host), range = $(".compare-range", host);
  const set = (v) => {
    v = Math.max(0, Math.min(100, v));
    stage.style.setProperty("--x", v + "%");
    range.value = v;
  };
  stage.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return; // en móvil se arrastra con el dedo
    const r = stage.getBoundingClientRect();
    set(((e.clientX - r.left) / r.width) * 100);
  });
  range.addEventListener("input", () => set(+range.value));
}

/* ---------- Catálogo ---------- */
function renderCatalog() {
  const grid = $("#catalog"), cats = $("#cats"), input = $("#search"), count = $("#count");
  const norm = (s) => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const ALL = "All Products";
  const names = [ALL, ...new Set(products.map((p) => p.category))];
  let active = ALL;

  cats.innerHTML = names.map((c) => `<li><button class="cat" type="button" aria-pressed="${c === active}" data-cat="${esc(c)}">${esc(c)}</button></li>`).join("");

  const draw = () => {
    const q = norm(input.value.trim());
    const list = products.filter((p) => (active === ALL || p.category === active) && (!q || norm(`${p.name} ${p.category}`).includes(q)));
    count.textContent = `${list.length} ${list.length === 1 ? "product" : "products"}`;
    grid.innerHTML = list.length ? list.map(productCard).join("") : `<p class="empty">No products match your search.</p>`;
    observeReveals();
  };
  cats.addEventListener("click", (e) => {
    const b = e.target.closest(".cat");
    if (!b) return;
    active = b.dataset.cat;
    cats.querySelectorAll(".cat").forEach((c) => c.setAttribute("aria-pressed", String(c === b)));
    draw();
  });
  input.addEventListener("input", draw);
  draw();
}

/* ---------- Ficha de producto (product.html?id=nombre-del-producto) ---------- */
function renderProduct() {
  const host = $("#product");
  const id = new URLSearchParams(location.search).get("id");
  const index = products.findIndex((x) => slug(x) === id);
  const p = products[index];
  if (!p) {
    host.innerHTML = `<h1>Product not found</h1><p class="pd-note">This product does not exist or is no longer available.</p><div class="pd-buy"><a class="btn btn--light" href="products.html">View All Products</a></div>`;
    return;
  }
  const st = statusOf(p);
  const plans = p.plans || [];
  let picked = Math.max(0, plans.findIndex((x) => x.popular));
  document.title = `${p.name} — ${CONFIG.brand}`;
  const productUrl = `${CONFIG.siteUrl}/product.html?id=${slug(p)}`;
  const canon = document.createElement("link");
  canon.rel = "canonical";
  canon.href = productUrl;
  document.head.appendChild(canon);
  const setMeta = (prop, value) => {
    let m = document.head.querySelector(`meta[property="${prop}"]`);
    if (!m) { m = document.createElement("meta"); m.setAttribute("property", prop); document.head.appendChild(m); }
    m.setAttribute("content", value);
  };
  const productDesc = `Buy ${p.name} at ${CONFIG.brand}. ${CONFIG.guarantee.short}`;
  setMeta("og:title", `${p.name} — ${CONFIG.brand}`);
  setMeta("og:description", productDesc);
  setMeta("og:url", productUrl);
  const metaDesc = document.head.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", productDesc);

  const det = DETAILS[p.name] || {};
  const feats = det.features || p.features || [];
  const featCount = feats.reduce((n, g) => n + g.items.length, 0);
  const groups = [
    det.requirements
      ? { title: "Requirements", items: det.requirements.map(esc) }
      : { title: "Supported Systems", items: (p.systems || []).map(esc) },
    feats.length
      ? { title: "Media & Showcase", items: [`Videos and screenshots of ${esc(p.name)} are posted in our ${dtext("Discord server")}.`] }
      : { title: "Features & Media", items: [`Full feature list and media for ${esc(p.name)} are available in our ${dtext("Discord server")}.`] },
    { title: "What You Get", items: ["Product key for the plan you choose", "Loader + private setup guide", "All updates during your key length", "Support in your Discord ticket"] },
    { title: "Delivery", items: ["Pay on the website with PayPal or crypto", "Key sent in your Discord ticket"] },
  ].filter((g) => g.items.length);
  const featHtml = feats.length ? `
    <section class="feat" id="features" aria-labelledby="feat-h">
      <h2 class="ghost-h" data-t="Features" id="feat-h">Features</h2>
      ${det.about ? `<p class="feat-about">${esc(det.about)}</p>` : ""}
      ${feats.length > 1 ? `<div class="feat-tabs" role="tablist" aria-label="Feature groups">${feats.map((g, i) => `<button class="feat-tab" type="button" role="tab" id="ft-${i}" aria-controls="fp-${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${esc(g.title)}<span>${g.items.length}</span></button>`).join("")}</div>` : ""}
      ${feats.map((g, i) => `<div class="feat-panel" role="${feats.length > 1 ? "tabpanel" : "region"}" id="fp-${i}" ${feats.length > 1 ? `aria-labelledby="ft-${i}"` : `aria-label="${esc(g.title)}"`} ${i ? "hidden" : ""}><ul class="feat-list">${g.items.map((it) => `<li>${ICONS.check}<span>${esc(it)}</span></li>`).join("")}</ul></div>`).join("")}
    </section>` : "";
  const gal = (CONFIG.gallery && typeof GALLERY !== "undefined" && GALLERY[p.name]) || [];
  const galHtml = gal.length ? `
    <section class="gal" id="gallery" aria-labelledby="gal-h">
      <h2 class="ghost-h" data-t="Gallery" id="gal-h">Gallery</h2>
      <div class="gal-grid">${gal.map((src, i) => `<button class="gal-item" type="button" data-i="${i}" aria-label="Open image ${i + 1} of ${gal.length}"><img src="${esc(src)}" alt="${esc(p.name)} screenshot ${i + 1}" loading="lazy" decoding="async"></button>`).join("")}</div>
    </section>
    <div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="${esc(p.name)} gallery" hidden>
      <button class="lb-x" type="button" aria-label="Close">&times;</button>
      ${gal.length > 1 ? `<button class="lb-nav lb-prev" type="button" aria-label="Previous image">&#8249;</button><button class="lb-nav lb-next" type="button" aria-label="Next image">&#8250;</button>` : ""}
      <figure><img alt=""><figcaption></figcaption></figure>
    </div>` : "";

  host.innerHTML = `
    <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a>/<a href="products.html">Products</a>/<b>${esc(p.name)}</b></nav>
    <p class="pd-for">For ${esc(p.category)}.</p>
    <h1>${esc(p.name)}</h1>
    <div class="pd">
      <div>
        <div class="pd-media">${coverOf(p, index)}</div>
        ${feats.length
          ? `<a class="btn btn--dark btn--block" href="#features">${ICONS.check}See all ${featCount} features</a>`
          : discord ? `<a class="btn btn--dark btn--block" href="${discord}" ${ext}>${ICONS.chat}View Features on Discord</a>` : ""}
      </div>
      <div>
        <p class="pd-label" id="variants-label">Variants</p>
        <div class="variants" role="radiogroup" aria-labelledby="variants-label">
          ${plans.map((x, i) => `<button class="variant" type="button" role="radio" aria-checked="${i === picked}" data-i="${i}"><span>${esc(x.label)}${x.popular ? "<em>Popular</em>" : isDay(x) ? '<em class="em-try">Try it</em>' : ""}</span><b>${money(x.price)}</b></button>`).join("")}
        </div>
        <div class="pd-buy">
          ${st.cls === "off"
            ? `<span class="btn btn--accent" aria-disabled="true">Out of Stock</span>`
            : p.komerza
              ? `<button class="btn btn--accent" type="button" id="buy">${ICONS.bag}Buy Now</button>`
              : p.link
                ? `<a class="btn btn--accent" href="${esc(p.link)}" ${ext}>${ICONS.bag}Buy Now</a>`
                : discord
                  ? `<a class="btn btn--accent" href="${discord}" ${ext}>${ICONS.bag}Buy Now</a>`
                  : `<span class="btn btn--accent" aria-disabled="true" title="Purchases are temporarily unavailable">${ICONS.bag}Buy Now</span>`}
          ${sbadge(st, "a", ' href="status.html"', "sbadge--lg")}
        </div>
        <p class="pd-note">${p.komerza
          ? `Secure checkout with PayPal or crypto. Link your Discord at checkout to unlock your private setup guide, then open a ticket with your invoice ID to receive your key for <b id="pick"></b>.`
          : p.link
            ? `Purchases are completed on the seller's site. Choose <b id="pick"></b>, then open a ticket on Discord if you need help.`
            : discord
              ? `Purchases are completed in a Discord ticket. Open one and ask for <b id="pick"></b>.`
              : `Purchases are temporarily unavailable for <b id="pick"></b>.`}</p>
        <p class="pd-guar">${ICONS.shield}<span><b>${esc(CONFIG.guarantee.title)}</b> ${esc(CONFIG.guarantee.short)} <a href="faq.html">Terms</a></span></p>
      </div>
    </div>
    ${galHtml}
    ${featHtml}
    <h2 class="ghost-h" data-t="Information">Information</h2>
    <div class="fgrid">${groups.map((g) => `<section class="fcard"><h3>${esc(g.title)}</h3><ul>${g.items.map((it) => `<li><span>${it}</span></li>`).join("")}</ul></section>`).join("")}</div>
    <section class="product-faq">
      <div class="section-head"><h2>Frequently Asked Questions</h2><p>Everything you need to know before buying ${esc(p.name)}.</p></div>
      <div class="faq" id="faq"></div>
    </section>`;

  const showPick = () => ($("#pick").textContent = plans[picked] ? `${p.name} — ${plans[picked].label}` : p.name);
  $(".variants", host).addEventListener("click", (e) => {
    const b = e.target.closest(".variant");
    if (!b) return;
    picked = Number(b.dataset.i);
    host.querySelectorAll(".variant").forEach((v) => v.setAttribute("aria-checked", String(v === b)));
    showPick();
  });
  showPick();

  // galería: abrir en grande, flechas, Esc y clic fuera para cerrar
  const lb = $("#lb", host);
  if (lb) {
    let cur = 0, opener = null;
    const img = lb.querySelector("img"), cap = lb.querySelector("figcaption");
    const show = (i) => { cur = (i + gal.length) % gal.length; img.src = gal[cur]; img.alt = `${p.name} screenshot ${cur + 1}`; cap.textContent = `${cur + 1} / ${gal.length}`; };
    const open = (i, from) => { opener = from; show(i); lb.hidden = false; document.body.style.overflow = "hidden"; lb.querySelector(".lb-x").focus(); };
    const close = () => { lb.hidden = true; document.body.style.overflow = ""; opener && opener.focus(); };
    host.querySelectorAll(".gal-item").forEach((b) => b.addEventListener("click", () => open(Number(b.dataset.i), b)));
    lb.querySelector(".lb-x").addEventListener("click", close);
    lb.querySelector(".lb-prev")?.addEventListener("click", () => show(cur - 1));
    lb.querySelector(".lb-next")?.addEventListener("click", () => show(cur + 1));
    lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
    document.addEventListener("keydown", (e) => {
      if (lb.hidden) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(cur - 1);
      if (e.key === "ArrowRight") show(cur + 1);
    });
  }

  // pestañas de características (clic y flechas del teclado)
  const tabs = [...host.querySelectorAll(".feat-tab")];
  const showTab = (i, focus) => {
    tabs.forEach((t, j) => {
      t.setAttribute("aria-selected", String(j === i));
      t.tabIndex = j === i ? 0 : -1;
      host.querySelector(`#fp-${j}`).hidden = j !== i;
    });
    if (focus) tabs[i].focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => showTab(i));
    t.addEventListener("keydown", (e) => {
      const k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (k) { e.preventDefault(); showTab((i + k + tabs.length) % tabs.length, true); }
      if (e.key === "Home") { e.preventDefault(); showTab(0, true); }
      if (e.key === "End") { e.preventDefault(); showTab(tabs.length - 1, true); }
    });
  });

  // pago en la web con Komerza
  const buy = $("#buy", host);
  if (buy) {
    loadKomerza().catch(() => {});
    buy.addEventListener("click", () => {
      const plan = plans[picked] || {};
      track("buy", { p: p.name, k: plan.label || "" });
      loadKomerza()
        .then(() => window.Komerza.open({
          items: [plan.variant ? { productId: p.komerza, variantId: plan.variant } : { productId: p.komerza }],
          theme: "dark",
        }))
        .catch(() => { if (CONFIG.discordUrl) window.open(CONFIG.discordUrl, "_blank", "noopener"); }); // si Komerza no carga, al Discord
    });
  }
  renderFaq($("#faq"), CONFIG.faq.slice(0, 4));
}

/* ---------- Komerza (se carga solo en las fichas que tienen ID) ---------- */
let komerzaLoading;
function loadKomerza() {
  if (window.Komerza) return Promise.resolve();
  komerzaLoading ||= new Promise((ok, fail) => {
    const sc = document.createElement("script");
    sc.src = "https://checkout.komerza.com/embed/embed.iife.js";
    sc.async = true;
    sc.onload = () => (window.Komerza ? ok() : fail());
    sc.onerror = () => { komerzaLoading = null; fail(); };
    document.head.appendChild(sc);
  });
  return komerzaLoading;
}

/* ---------- Free Tools (free-tools.html) ---------- */
function renderTools() {
  const host = $("#tools");
  if (!host) return;
  const IC = {
    gift: ico('<path d="M20 12v10H4V12"/><path d="M2 7h20v5H2z"/><path d="M12 22V7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>'),
    shield: ico('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>'),
    lock: ico('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),
    dl: ico('<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>'),
    discord: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.3 4.4A19.6 19.6 0 0 0 15.4 3l-.6 1.3a18.2 18.2 0 0 0-5.5 0L8.6 3a19.6 19.6 0 0 0-4.9 1.4C.6 9 0 13.6.3 18.1a19.8 19.8 0 0 0 6 3l1.3-2.1c-.7-.3-1.4-.6-2-1l.5-.4a14.1 14.1 0 0 0 12 0l.5.4c-.6.4-1.3.7-2 1l1.3 2.1a19.7 19.7 0 0 0 6-3c.4-5.2-.8-9.7-3.6-13.7zM8.5 15.4c-1.2 0-2.1-1.1-2.1-2.4s.9-2.4 2.1-2.4 2.2 1.1 2.1 2.4c0 1.3-.9 2.4-2.1 2.4zm7 0c-1.2 0-2.1-1.1-2.1-2.4s.9-2.4 2.1-2.4 2.2 1.1 2.1 2.4c0 1.3-.9 2.4-2.1 2.4z"/></svg>',
  };
  const discordBtn = (label) => (discord ? `<a class="btn btn--accent ft-cta" href="${discord}" ${ext}>${IC.discord}<span>${label}</span></a>` : "");
  const mask = (v) => (v.length <= 4 ? v : v.slice(0, 2) + "*".repeat(Math.min(12, v.length - 4)) + v.slice(-2));
  const scIc = {
    web: ico('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'),
    min: ico('<path d="M6 12h12"/>'), x: ico('<path d="M6 6l12 12M18 6 6 18"/>'),
    eye: ico('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path d="M3 3l18 18"/>'),
    eyeOn: ico('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
    ref: ico('<path d="M21 12a9 9 0 0 1-15.5 6.2L3 16"/><path d="M3 12a9 9 0 0 1 15.5-6.2L21 8"/><path d="M21 3v5h-5M3 21v-5h5"/>'),
    copy: ico('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>'),
    ok: ico('<path d="m5 12 5 5 9-10"/>'),
  };
  const scVal = ([label, v, secret, link, kind]) => {
    const href = link === "discord" ? CONFIG.discordUrl : link;
    if (link === "discord" && !href) return `<div class="sc-row"><span>${esc(label)}</span><span class="sc-link">${esc(v)}</span></div>`;
    const val = href ? `<a href="${esc(href)}"${link === "discord" ? ` ${ext}` : ""} class="sc-link">${esc(v)}</a>`
      : `<button type="button" class="sc-v${kind ? " sc-" + kind : ""}"${secret ? ` data-secret="${esc(v)}"` : ""} data-raw="${esc(v)}" title="Click to copy">${esc(secret ? mask(v) : v)}</button>`;
    return `<div class="sc-row"><span>${esc(label)}</span>${val}</div>`;
  };
  const scGroup = ([h, rows]) => `<div class="sc-group"><h4>${esc(h)}</h4>${rows.map(scVal).join("")}</div>`;
  const scPage = (groups, i, hwid) => `
    <div class="sc-page${i ? "" : " on"}" data-page="${i}">
      <div class="sc-panel">${groups.slice(0, 2).map(scGroup).join("")}${i ? `<p class="sc-tipline">Tip: turn on Hide serials before sharing a screenshot.</p>` : ""}</div>
      <div class="sc-panel">${groups.slice(2).map(scGroup).join("")}<div class="sc-row sc-hwid"><span>HWID</span><button type="button" class="sc-v" data-secret="${esc(hwid)}" data-raw="${esc(hwid)}" title="Click to copy">${esc(mask(hwid))}</button></div></div>
    </div>`;
  const scApp = (t) => `
    <div class="sc-fit"><div class="sc-app" role="application" aria-label="${esc(t.name)} demo">
      <div class="sc-head">
        <img class="sc-logo" src="assets/logo.png" alt="">
        <div class="sc-title"><b>SERIAL CHECKER</b><small>YOUR HWID SERIALS</small></div>
        <div class="sc-win">
          <a href="index.html" aria-label="Website">${scIc.web}</a>
          ${discord ? `<a href="${discord}" ${ext} aria-label="Discord"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.3 4.4A19.6 19.6 0 0 0 15.4 3l-.6 1.3a18.2 18.2 0 0 0-5.5 0L8.6 3a19.6 19.6 0 0 0-4.9 1.4C.6 9 0 13.6.3 18.1a19.8 19.8 0 0 0 6 3l1.3-2.1c-.7-.3-1.4-.6-2-1l.5-.4a14.1 14.1 0 0 0 12 0l.5.4c-.6.4-1.3.7-2 1l1.3 2.1a19.7 19.7 0 0 0 6-3c.4-5.2-.8-9.7-3.6-13.7zM8.5 15.4c-1.2 0-2.1-1.1-2.1-2.4s.9-2.4 2.1-2.4 2.2 1.1 2.1 2.4c0 1.3-.9 2.4-2.1 2.4zm7 0c-1.2 0-2.1-1.1-2.1-2.4s.9-2.4 2.1-2.4 2.2 1.1 2.1 2.4c0 1.3-.9 2.4-2.1 2.4z"/></svg></a>` : ""}
          <button type="button" class="sc-min" aria-label="Minimize">${scIc.min}</button>
          <button type="button" class="sc-close" aria-label="Close">${scIc.x}</button>
        </div>
      </div>
      <div class="sc-body">${scPage(t.demo.serials, 0, t.demo.hwid)}${scPage(t.demo.system, 1, t.demo.hwid)}<div class="sc-scan" aria-hidden="true"></div></div>
      <div class="sc-dots">${t.shots.map((sh, i) => `<button type="button" aria-label="${esc(sh.label)} page" data-go="${i}"${i ? "" : ' class="on"'}></button>`).join("")}</div>
      <div class="sc-foot">
        <span class="sc-by">FREE TOOL BY <b>404 SERVICES</b></span>
        <div class="sc-btns">
          <button type="button" class="sc-hide on" aria-pressed="true" aria-label="Hide serials">${scIc.eye}</button>
          <button type="button" class="sc-ref" aria-label="Refresh">${scIc.ref}</button>
          <button type="button" class="sc-copy" aria-label="Copy report">${scIc.copy}</button>
        </div>
        <span class="sc-ver">404 SERVICES SC V1.0</span>
      </div>
      <div class="sc-toast" role="status" aria-live="polite"></div>
      <button type="button" class="sc-reopen"><img src="${esc(t.icon)}" alt="">404 Services SC<small>Click to open</small></button>
    </div></div>`;

  host.innerHTML = TOOLS.map((t) => `
    <article class="ft-show" id="${esc(t.id)}">
      <header class="ft-hero" data-reveal>
        <div class="ft-id">
          <img src="${esc(t.icon)}" alt="" width="64" height="64">
          <h2>${esc(t.name)}</h2>
          <span class="ft-free">FREE</span>
        </div>
        <p class="ft-tag">${esc(t.tagline)}</p>
        <div class="ft-actions">
          ${t.download ? `<a class="btn btn--accent ft-cta" href="${esc(t.download)}" download>${IC.dl}<span>Download</span></a>` : discordBtn("Get it on Discord")}
          ${t.download || !discord ? "" : `<span class="ft-where">Pinned in <b>#free-tools</b></span>`}
        </div>
        <ul class="ft-facts">${t.facts.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      </header>
      <div class="ft-stage" data-reveal style="--d:120ms">
        <div class="ft-tabs" role="tablist" aria-label="${esc(t.name)} pages">${t.shots.map((sh, i) => `<button type="button" role="tab" aria-selected="${!i}" data-shot="${i}">${esc(sh.label)}</button>`).join("")}</div>
        <div class="ft-window">
          ${scApp(t)}
        </div>
        <p class="ft-try">Try it: hide the serials, switch pages, copy the report. Demo data, not a real PC.</p>
      </div>
    </article>`).join("") + `
    <div class="ft-soon">
      ${TOOLS_SOON.map((x, i) => `<div class="ft-soon-card" data-reveal style="--d:${i * 90}ms"><span class="ft-lock">${IC.lock}</span><div><b>${esc(x.name)}</b><p>${esc(x.text)}</p></div><span class="ft-soon-tag">Coming soon</span></div>`).join("")}
    </div>`;

  // Ventana de 404 Services SC que funciona en la web (todo con datos de ejemplo)
  host.querySelectorAll(".ft-show").forEach((tool) => {
    const t = TOOLS.find((x) => x.id === tool.id);
    const fit = tool.querySelector(".sc-fit"), app = tool.querySelector(".sc-app"), q = (x) => app.querySelector(x);
    const pages = app.querySelectorAll(".sc-page"), dots = app.querySelectorAll(".sc-dots button"), tabs = tool.querySelectorAll(".ft-tabs button");
    const W = 876, H = 488;
    new ResizeObserver(() => { const k = fit.clientWidth / W; app.style.transform = `scale(${k})`; fit.style.height = H * k + "px"; }).observe(fit);

    const go = (i) => {
      pages.forEach((pg, k) => pg.classList.toggle("on", k === i));
      dots.forEach((d, k) => d.classList.toggle("on", k === i));
      tabs.forEach((b, k) => b.setAttribute("aria-selected", String(k === i)));
      q(".sc-title b").textContent = i ? "SYSTEM" : "SERIAL CHECKER";
      q(".sc-title small").textContent = i ? "Your PC at a glance" : "YOUR HWID SERIALS";
    };
    dots.forEach((d) => d.addEventListener("click", () => go(+d.dataset.go)));
    tabs.forEach((b) => b.addEventListener("click", () => go(+b.dataset.shot)));

    let toastT;
    const toast = (msg) => { const el = q(".sc-toast"); el.textContent = msg; el.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove("on"), 1500); };
    const copyText = async (txt) => {
      try { await navigator.clipboard.writeText(txt); }
      catch { const ta = document.createElement("textarea"); ta.value = txt; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch {} ta.remove(); }
    };

    let hidden = true;
    const hideBtn = q(".sc-hide");
    hideBtn.addEventListener("click", () => {
      hidden = !hidden;
      hideBtn.classList.toggle("on", hidden); hideBtn.setAttribute("aria-pressed", String(hidden));
      hideBtn.innerHTML = hidden ? scIc.eye : scIc.eyeOn;
      app.querySelectorAll("[data-secret]").forEach((el, i) => {
        el.classList.add("swap");
        setTimeout(() => { el.textContent = hidden ? mask(el.dataset.secret) : el.dataset.secret; el.classList.remove("swap"); }, 120 + i * 25);
      });
      app.querySelectorAll(".sc-state").forEach((el) => { el.textContent = hidden ? "Hidden" : "Visible"; el.classList.toggle("vis", !hidden); });
      toast(hidden ? "Serials hidden" : "Serials visible");
    });

    q(".sc-ref").addEventListener("click", (e) => {
      if (app.classList.contains("scanning")) return;
      app.classList.add("scanning"); e.currentTarget.classList.add("spin");
      setTimeout(() => { app.classList.remove("scanning"); e.currentTarget.classList.remove("spin"); toast("Hardware read again"); }, 900);
    });

    q(".sc-copy").addEventListener("click", async (e) => {
      const b = e.currentTarget, rows = [];
      [...t.demo.serials, ...t.demo.system].forEach(([h, list]) => { rows.push(`[${h}]`); list.forEach(([l, v, sec]) => rows.push(`${l}: ${sec && hidden ? mask(v) : v}`)); });
      rows.push(`HWID: ${hidden ? mask(t.demo.hwid) : t.demo.hwid}`);
      await copyText(`404 SERVICES SC V1.0 (demo data)\n${rows.join("\n")}`);
      b.innerHTML = scIc.ok; b.classList.add("ok"); toast("Report copied");
      setTimeout(() => { b.innerHTML = scIc.copy; b.classList.remove("ok"); }, 1300);
    });

    app.querySelectorAll(".sc-v").forEach((el) => el.addEventListener("click", async () => {
      await copyText(el.textContent); el.classList.add("copied"); toast(`${el.parentNode.firstElementChild.textContent} copied`);
      setTimeout(() => el.classList.remove("copied"), 700);
    }));

    const shut = () => app.classList.add("closed");
    q(".sc-min").addEventListener("click", shut);
    q(".sc-close").addEventListener("click", shut);
    q(".sc-reopen").addEventListener("click", () => app.classList.remove("closed"));
  });

  const steps = [
    ["Join our Discord", "Open the invite and verify your account. It takes a few seconds."],
    ["Open #free-tools", "Every free tool is pinned there with its latest version."],
    ["Download & run", "No installation needed. Extract the zip and open the app."],
  ];
  const st = $("#ft-steps");
  if (st) st.innerHTML = steps.map(([h, d], i) => `<li class="ft-step" data-reveal style="--d:${i * 90}ms"><span class="ft-num">${i + 1}</span><b>${esc(h)}</b><p>${esc(d)}</p></li>`).join("")
    + (discord ? `<li class="ft-step ft-step--cta" data-reveal style="--d:270ms"><b>Ready?</b><p>All free tools in one channel.</p>${discordBtn("Join the Discord")}</li>` : "");
  const faq = $("#faq");
  if (faq && !faq.childElementCount) renderFaq(faq, TOOLS_FAQ);
  observeReveals();
}

/* ---------- Página de un juego (valorant.html, fortnite.html…) ---------- */
function renderGame() {
  const g = GAMES.find((x) => x.slug === document.body.dataset.game);
  if (!g) return;
  const list = products.filter((p) => p.category === g.category);
  $("#game-count").textContent = `${list.length} ${list.length === 1 ? "product" : "products"}`;
  $("#game-grid").innerHTML = list.map(productCard).join("");
  const links = $("#game-links");
  if (links && !links.childElementCount)
    links.innerHTML = GAMES.map((x) => `<li><a class="cat" href="${x.slug}.html"${x === g ? ' aria-current="page"' : ""}>${esc(x.name)}</a></li>`).join("") +
      `<li><a class="cat" href="products.html">All products</a></li>`;
  const faq = $("#faq");
  if (faq && !faq.childElementCount) renderFaq(faq, g.faq);
  observeReveals();
}

/* ---------- Estado ---------- */
function renderStatus() {
  const SI = { ok: ICONS.check, warn: ICONS.refresh, off: ICONS.xcircle };
  const tally = { ok: 0, warn: 0, off: 0 };
  products.forEach((p) => tally[statusOf(p).cls]++);
  const allOk = tally.ok === products.length;
  const cls = allOk ? "ok" : tally.off ? "off" : "warn";
  const title = allOk ? "All Systems Operational" : tally.off ? "Some Products Unavailable" : "Some Products Updating";
  const detail = allOk
    ? "All products are available and running smoothly"
    : [tally.ok && `${tally.ok} available`, tally.warn && `${tally.warn} updating`, tally.off && `${tally.off} out of stock`].filter(Boolean).join(" · ");
  $("#overall").className = `overall st-${cls}`;
  $("#overall").innerHTML = `<span class="overall-ico">${SI[cls]}</span><div><b>${title}</b><span>${detail}</span></div>`;

  $("#status-grid").innerHTML = products
    .map((p, i) => {
      const st = statusOf(p);
      const bg = p.image ? `<span class="scard-bg" style="background-image:url('${esc(p.image)}')" aria-hidden="true"></span>` : "";
      const note = p.statusNote ? ` · ${esc(p.statusNote)}` : "";
      return `<li class="scard st-${st.cls}" data-reveal style="--d:${(i % 2) * 70}ms">${bg}<h3><a href="${urlOf(p)}">${esc(p.name)}</a></h3><p>Last updated: ${esc(p.updated || CONFIG.statusUpdated)}${note}</p><span class="sbadge">${SI[st.cls]}${st.label}</span></li>`;
    })
    .join("");
  $("#legend").innerHTML = Object.values(ST)
    .map((s) => `<li class="st-${s.cls}"><span class="lg-ico">${SI[s.cls]}</span><div><b>${s.label}</b><small>${s.hint}</small></div></li>`)
    .join("");
  $("#status-updated").textContent = `Page last updated: ${CONFIG.statusUpdated}`;
}

/* ---------- Imágenes que faltan: portada de marca en vez de icono roto ---------- */
function fixImage(img) {
  if (!img || img.dataset.fb) return;
  img.dataset.fb = "1";
  const galItem = img.closest(".gal-item");
  if (galItem) {
    galItem.hidden = true;
    const gal = galItem.closest(".gal");
    if (gal && ![...gal.querySelectorAll(".gal-item")].some((b) => !b.hidden)) gal.hidden = true;
    return;
  }
  const media = img.closest(".pcard-media, .pd-media");
  if (media) {
    const card = media.closest(".pcard");
    const cards = [...document.querySelectorAll(".pcard")];
    const i = card ? Math.max(0, cards.indexOf(card)) : 0;
    media.innerHTML = `<div class="cover-gen" style="--h:${HUES[(i + 6) % HUES.length]}"><img src="assets/logo.png" alt="" loading="lazy"></div>`;
    return;
  }
  if (img.closest(".cover-gen")) { img.style.display = "none"; return; }
  img.src = "assets/logo.png";
  img.classList.add("img-contain");
}
document.addEventListener("error", (e) => { if (e.target instanceof HTMLImageElement) fixImage(e.target); }, true);
function scanImages() {
  document.querySelectorAll("img").forEach((img) => { if (img.complete && img.naturalWidth === 0) fixImage(img); });
}

/* ---------- Aparición al hacer scroll ---------- */
let revealObserver;
function observeReveals() {
  const els = document.querySelectorAll("[data-reveal]:not(.in)");
  if (!("IntersectionObserver" in window)) return els.forEach((el) => el.classList.add("in"));
  revealObserver ||= new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add("in");
        revealObserver.unobserve(en.target);
      }),
    { threshold: 0.05, rootMargin: "0px 0px -20px 0px" }
  );
  els.forEach((el) => revealObserver.observe(el));
}

/* ---------- Estado en tiempo real (opcional) ----------
   Si rellenas API_BASE, tu API responde en /api/status con el estado de cada proveedor.
   Si falla, no hay API o el producto no tiene proveedor público, se usa el estado escrito arriba. */
// La URL base se configura arriba, en CONFIG.apiBase (vacío = sin peticiones).
const API_BASE = CONFIG.apiBase;
const LIVE_KEY = "rb_live_status", LIVE_TTL = 5 * 60e3;
const liveDate = (iso) => new Date(iso).toLocaleString("en-GB", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" });
function applyLive(d) {
  if (!d || !d.products) return false;
  let changed = false;
  for (const p of products) {
    const s = d.products[p.name];
    if (!s) { p.updated ||= CONFIG.statusUpdated; continue; }      // sin proveedor público: fecha manual
    const before = `${p.status}|${p.statusNote || ""}`;
    p.status = s.status;
    p.statusNote = s.note || (s.status === "Available" ? p.statusNote : "") || "";
    p.updated = liveDate(d.updatedAt);
    if (before !== `${p.status}|${p.statusNote}`) changed = true;
  }
  CONFIG.statusUpdated = liveDate(d.updatedAt);
  return changed;
}
let liveCached = null;
try { liveCached = JSON.parse(sessionStorage.getItem(LIVE_KEY)); } catch {}
if (liveCached && Date.now() - liveCached.t < LIVE_TTL) applyLive(liveCached.d);
else liveCached = null;
function fetchLive() {
  if (!API_BASE || liveCached || !/^https?:$/.test(location.protocol)) return;
  fetch(API_BASE + "/api/status", { cache: "no-store" })
    .then((r) => (r.ok && /json/.test(r.headers.get("content-type") || "") ? r.json() : null))
    .then((d) => {
      if (!d || !d.products) return;
      let stored = false;
      try { sessionStorage.setItem(LIVE_KEY, JSON.stringify({ t: Date.now(), d })); stored = true; } catch {}
      const changed = applyLive(d);
      if (page === "status") { renderStatus(); observeReveals(); }
      else if (!changed) return;
      else if (page === "products") $("#search")?.dispatchEvent(new Event("input"));
      else if (page === "game") renderGame();
      else if ((page === "home" || page === "product") && stored) location.reload();   // sin almacenamiento no recarga (evita bucles)
    })
    .catch(() => {});
}

/* ---------- Arranque ---------- */
/* Header and footer render after the added products load. */
/* ---------- Estadísticas propias (sin cookies ni datos personales) ----------
   Solo cuenta: visitas (1 por sesión) y su origen, fichas vistas, clics en "Buy Now" y en Discord.
   Tu API lo suma por día (endpoint /api/t).
   El origen (TikTok, YouTube, Discord, Google...) se detecta solo; no hace falta cambiar los enlaces. */
function track(e, extra = {}) {
  if (!API_BASE) return;
  try { if (new URL(CONFIG.siteUrl).origin !== location.origin) return; } catch { return; }   // solo en tu dominio
  try {
    const body = JSON.stringify({ e, pg: page || "", ...extra });
    if (!(navigator.sendBeacon && navigator.sendBeacon(API_BASE + "/api/t", body)))
      fetch(API_BASE + "/api/t", { method: "POST", body, keepalive: true, mode: "no-cors" }).catch(() => {});
  } catch {}
}
(() => {
  let first = false;
  try { first = !sessionStorage.getItem("rb_v"); sessionStorage.setItem("rb_v", "1"); } catch {}
  if (first) {
    // De dónde viene la visita, sin tocar los enlaces:
    // 1) navegador interno de la app (TikTok, Instagram, Discord...), 2) página de la que viene,
    // 3) ?r= o utm_source si algún día los usas.
    const ua = navigator.userAgent || "";
    const APPS = [[/musical_ly|tiktok|bytedancewebview|trill_/i, "tiktok"], [/instagram/i, "instagram"],
      [/discord/i, "discord"], [/\bFBAN|FBAV|FB_IAB/i, "facebook"], [/snapchat/i, "snapchat"], [/twitter/i, "x"]];
    const SITES = [[/tiktok/, "tiktok"], [/youtube|youtu\.be/, "youtube"], [/discord/, "discord"], [/instagram/, "instagram"],
      [/google\./, "google"], [/bing\./, "bing"], [/duckduckgo/, "duckduckgo"], [/(^|\.)t\.co$|twitter|x\.com/, "x"],
      [/reddit/, "reddit"], [/trustpilot/, "trustpilot"], [/komerza/, "komerza"]];
    const q = new URLSearchParams(location.search);
    let src = (q.get("r") || q.get("utm_source") || "").toLowerCase().slice(0, 20);
    src = { tt: "tiktok", yt: "youtube", dc: "discord", ig: "instagram" }[src] || src;
    if (!src) { const hit = APPS.find(([re]) => re.test(ua)); if (hit) src = hit[1]; }
    if (!src) {
      let h = "";
      try { h = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, "") : ""; } catch {}
      if (!h || h === location.hostname) src = "direct";
      else { const hit = SITES.find(([re]) => re.test(h)); src = hit ? hit[1] : h.replace(/\.(com|net|gg|cc|co|org|io)$/, ""); }
    }
    track("visit", { src });
  }
  document.addEventListener("click", (ev) => {
    const a = ev.target.closest && ev.target.closest('a[href*="discord.gg"]');
    if (a) track("discord");
  }, true);
})();

async function start() {
  renderHeader();
  await loadSiteProducts();
  renderFooter();
  if (page === "home") renderHome();
  if (page === "products") renderCatalog();
  if (page === "product") renderProduct();
  if (page === "status") renderStatus();
  if (page === "game") renderGame();
  if (page === "tools") renderTools();
  if (page === "faq") renderFaq($("#faq"), CONFIG.faq);
  if (page === "product") {
    const id = new URLSearchParams(location.search).get("id");
    const pr = products.find((x) => slug(x) === id);
    if (pr) track("view", { p: pr.name });
  }
  wireDiscord();
  scanImages();
  addEventListener("load", scanImages);
  observeReveals();
}
start();
fetchLive();
