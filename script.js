console.log("Portfolio de Enrique cargado con efectos hacker ✔");

// =============================
// 1. EFECTO MÁQUINA DE ESCRIBIR
// =============================
const typingElement = document.getElementById("typing");
const roles = [
  "Listo para unirme a tu equipo IT",
  "Sysadmin en formación",
  "Apasionado de la Ciberseguridad",
  "Administrador de Sistemas",
  "Hacker ético en construcción"
];

let roleIndex = 0;
let charIndex = 0;
let typingForward = true;

function typeEffect() {
  if (!typingElement) return;

  const current = roles[roleIndex];

  if (typingForward) {
    typingElement.textContent = current.slice(0, charIndex++);
    if (charIndex > current.length) {
      typingForward = false;
      setTimeout(typeEffect, 1200);
      return;
    }
  } else {
    typingElement.textContent = current.slice(0, charIndex--);
    if (charIndex < 0) {
      typingForward = true;
      roleIndex = (roleIndex + 1) % roles.length;
      charIndex = 0;
    }
  }

  const speed = typingForward ? 60 : 35;
  setTimeout(typeEffect, speed);
}

// =============================
// 2. AÑO AUTOMÁTICO EN FOOTER
// =============================
const yearSpan = document.getElementById("year");
if (yearSpan) yearSpan.textContent = new Date().getFullYear();

// =============================
// 3. TABS: CAMBIO DE SECCIÓN
// =============================
function initTabs() {
  const links = document.querySelectorAll(".nav-link[data-section]");
  const sections = document.querySelectorAll(".section-view");

  if (!links.length || !sections.length) return;

  function showSection(id) {
    sections.forEach(sec => {
      sec.classList.toggle("active-view", sec.id === id);
    });
    links.forEach(link => {
      link.classList.toggle("active", link.dataset.section === id);
    });
  }

  links.forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      const targetId = link.dataset.section;
      if (targetId) {
        showSection(targetId);
      }
    });
  });

  // Si abres con #skills, #proyectos, etc.
  const hash = window.location.hash.replace("#", "");
  if (hash) {
    const exists = Array.from(sections).some(sec => sec.id === hash);
    if (exists) showSection(hash);
  }
}

// =============================
// 4. EFECTO GLITCH RANDOM EN EL NOMBRE
// =============================
function randomGlitch() {
  const name = document.querySelector(".glitch");
  if (!name) return;

  name.classList.add("glitch-active");
  setTimeout(() => name.classList.remove("glitch-active"), 400);
}

setInterval(() => {
  if (Math.random() > 0.4) randomGlitch();
}, 5000);

// =============================
// 5. ALERTAS HACKER RANDOM
// =============================
function createAlert() {
  const alert = document.createElement("div");
  alert.classList.add("hacker-alert");

  const messages = [
    "WARNING: Suspicious traffic detected on port 22",
    "ALERT: Failed login attempts from unknown host",
    "INFO: New device connected to internal network",
    "SECURITY: Firewall rule updated successfully",
    "SCAN: No critical vulnerabilities found"
  ];

  alert.textContent = messages[Math.floor(Math.random() * messages.length)];
  document.body.appendChild(alert);

  setTimeout(() => alert.remove(), 2500);
}

setInterval(() => {
  if (Math.random() > 0.3) createAlert();
}, 12000);

// =============================
// 6. EFECTO MATRIX (CÓDIGO QUE CAE)
// =============================
const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", () => {
  resizeCanvas();
  // actualizamos columnas / drops al cambiar tamaño
  columns = Math.floor(window.innerWidth / fontSize);
  drops = Array(columns).fill(1);
});

const characters = "01<>/*$#@&%$01<>|".split("");
const fontSize = 14;
let columns = Math.floor(window.innerWidth / fontSize);
let drops = Array(columns).fill(1);

function drawMatrix() {
  ctx.fillStyle = "rgba(0, 0, 0, 0.08)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#0aff0a";
  ctx.font = fontSize + "px monospace";

  for (let i = 0; i < drops.length; i++) {
    const text = characters[Math.floor(Math.random() * characters.length)];
    ctx.fillText(text, i * fontSize, drops[i] * fontSize);

    if (drops[i] * fontSize > canvas.height && Math.random() > 0.95) {
      drops[i] = 0;
    }
    drops[i]++;
  }
}
setInterval(drawMatrix, 60);

// =============================
// 7. CAMBIO DE FOTO (TÚ + HACKER + VAMPIRO)
// =============================
function startPhotoSwap() {
  const photo = document.getElementById("profile-photo");
  if (!photo) return;

  // Nombres EXACTOS de las imágenes en tu carpeta
  const images = [
    "kikefoto.png",   // tu foto
    "Hacker1.jpg",    // H mayúscula
    "hacker3.jpg",
    "Vampiro.jpg"     // V mayúscula
  ];

  let index = 0;

  setInterval(() => {
    photo.classList.add("fading-out");

    setTimeout(() => {
      index = (index + 1) % images.length;
      photo.src = images[index];
      photo.classList.remove("fading-out");
      photo.classList.add("fading-in");

      setTimeout(() => {
        photo.classList.remove("fading-in");
      }, 450);
    }, 450);
  }, 4500);
}

// =============================
// 8. “VIRUS” VOLANDO POR LA PANTALLA
// =============================
let virusParticles = [];

function createVirusSwarm() {
  const layer = document.createElement("div");
  layer.classList.add("virus-layer");
  document.body.appendChild(layer);

  const count = 18; // nº de virus
  const w = window.innerWidth;
  const h = window.innerHeight;

  for (let i = 0; i < count; i++) {
    const icon = document.createElement("i");
    icon.className = "fa-solid fa-virus virus";
    layer.appendChild(icon);

    virusParticles.push({
      el: icon,
      x: Math.random() * w,
      y: Math.random() * h,
      dx: (Math.random() * 0.6 + 0.2) * (Math.random() < 0.5 ? -1 : 1),
      dy: (Math.random() * 0.6 + 0.2) * (Math.random() < 0.5 ? -1 : 1)
    });
  }

  requestAnimationFrame(animateViruses);
}

function animateViruses() {
  const w = window.innerWidth;
  const h = window.innerHeight;

  virusParticles.forEach(v => {
    v.x += v.dx;
    v.y += v.dy;

    // rebotan / reaparecen por el otro lado
    if (v.x < -40) v.x = w + 40;
    if (v.x > w + 40) v.x = -40;
    if (v.y < -40) v.y = h + 40;
    if (v.y > h + 40) v.y = -40;

    v.el.style.transform = `translate(${v.x}px, ${v.y}px)`;
  });

  requestAnimationFrame(animateViruses);
}

// Si cambia el tamaño de la ventana, recolocamos un poco
window.addEventListener("resize", () => {
  virusParticles.forEach(v => {
    v.x = Math.random() * window.innerWidth;
    v.y = Math.random() * window.innerHeight;
  });
});

// =============================
// 9. INICIO
// =============================
document.addEventListener("DOMContentLoaded", () => {
  typeEffect();
  startPhotoSwap();
  initTabs();
  createVirusSwarm();
});


