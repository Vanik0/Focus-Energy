const counters = document.querySelectorAll("[data-counter]");
const focusActionButton = document.querySelector("[data-focus-action]");
const themeToggleButton = document.querySelector("[data-theme-toggle]");
const navToggle = document.querySelector('.nav-toggle');
const topbar = document.querySelector('.topbar');
const formulaButtons = document.querySelectorAll("[data-panel]");
const panelTitle = document.querySelector("[data-panel-title]");
const panelText = document.querySelector("[data-panel-text]");

const panelContent = {
  guarana: {
    title: "Rychlý nástup",
    text:
      "Guarana je součástí složení na zadní straně plechovky a podporuje ostrý start energie v grapefruitové edici.",
  },
  theanine: {
    title: "Vyrovnaný pocit",
    text:
      "L-theanin pomáhá držet dojem čistší a klidnější, aby drink nepůsobil přepáleně.",
  },
  vitamins: {
    title: "B3, B6, B12",
    text:
      "Vitamíny B3, B6 a B12 odpovídají vyznačeným štítkům na boční a zadní straně obalu.",
  },
};

// Taste pill interactivity
const tastePills = document.querySelectorAll('.taste-pill');
const tasteNotes = document.querySelectorAll('[data-taste-note]');

const clearTasteState = () => {
  tastePills.forEach(p => {
    p.classList.remove('is-active');
    p.setAttribute('aria-pressed', 'false');
  });
  tasteNotes.forEach(n => n.classList.remove('is-highlight'));
};

tastePills.forEach((pill) => {
  pill.addEventListener('click', () => {
    const taste = pill.dataset.taste;
    clearTasteState();
    pill.classList.add('is-active');
    pill.setAttribute('aria-pressed', 'true');
    const note = document.querySelector(`[data-taste-note="${taste}"]`);
    if (note) note.classList.add('is-highlight');
  });
});

// Formula panel buttons: switch content when clicked
formulaButtons.forEach((btn) => {
  btn.addEventListener('click', (e) => {
    const key = btn.dataset.panel;
    if (!key || !panelContent[key]) return;
    // update active state
    formulaButtons.forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    // update panel content
    if (panelTitle) panelTitle.textContent = panelContent[key].title;
    if (panelText) panelText.textContent = panelContent[key].text;
    // accessibility
    formulaButtons.forEach(b => b.setAttribute('aria-pressed', 'false'));
    btn.setAttribute('aria-pressed', 'true');
  });
});

// Epic activation helpers
/*function playSfx() {
  try {
    const C = window.AudioContext || window.webkitAudioContext;
    const ctx = new C();
    const now = ctx.currentTime;
    const o1 = ctx.createOscillator();
    const o2 = ctx.createOscillator();
    const g = ctx.createGain();
    o1.type = 'sawtooth';
    o2.type = 'sine';
    o1.frequency.value = 520;
    o2.frequency.value = 880;
    g.gain.value = 0.0001;
    o1.connect(g);
    o2.connect(g);
    g.connect(ctx.destination);
    o1.start(now);
    o2.start(now);
    g.gain.exponentialRampToValueAtTime(0.08, now + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    o1.stop(now + 0.28);
    o2.stop(now + 0.28);
  } catch (e) {
    // audio not available
  }
}/*/
function playSfx() {
  const audio = new Audio('mp3/Focus-aktivace.mp3');
  audio.play();
}

function launchConfetti(count = 28) {
  const container = document.createElement('div');
  container.className = 'confetti-container';
  document.body.appendChild(container);
  const colors = ['#d64bd0', '#8b39d6', '#ffd36b', '#ffffff'];
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'confetti-piece';
    p.style.left = Math.random() * 100 + '%';
    p.style.top = (Math.random() * 10 - 10) + 'vh';
    p.style.background = colors[Math.floor(Math.random() * colors.length)];
    p.style.width = (6 + Math.random() * 12) + 'px';
    p.style.height = (10 + Math.random() * 24) + 'px';
    p.style.animationDelay = (Math.random() * 300) + 'ms';
    container.appendChild(p);
  }
  setTimeout(() => container.remove(), 1600);
}

function launchRocket() {
  const rocket = document.createElement('div');
  rocket.className = 'rocket';
  rocket.innerHTML = `
    <div class="trail"></div>
    <svg viewBox="0 0 64 112" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g fill="none" fill-rule="evenodd">
        <path d="M32 2c4 0 12 6 12 18 0 12-8 24-12 30-4-6-12-18-12-30 0-12 8-18 12-18z" fill="#fff" opacity="0.06"/>
        <path d="M32 6c3.8 0 10.8 5.1 10.8 15.2 0 10.1-7 20.2-10.8 25.3-3.8-5.1-10.8-15.2-10.8-25.3C21.2 11.1 28.2 6 32 6z" fill="#d64bd0"/>
        <rect x="26" y="44" width="12" height="40" rx="6" fill="#111"/>
        <ellipse cx="32" cy="90" rx="10" ry="8" fill="#ffb86b"/>
      </g>
    </svg>`;
  document.body.appendChild(rocket);
  rocket.addEventListener('animationend', () => rocket.remove());
}

const animateCounter = (element) => {
  const target = Number(element.dataset.counter);
  element.textContent = target;
};

const observer = new IntersectionObserver(
  (entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      animateCounter(entry.target);
      currentObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.4 }
);

counters.forEach((counter) => observer.observe(counter));

let focusTimer = null;
const FOCUS_MS = 5000; // 5 seconds

function deactivateFocus(btn) {
  const label = btn.querySelector('.btn-label');
  const orig = label ? label.dataset.orig || label.textContent : '';
  if (label) label.textContent = orig;
  btn.classList.remove('is-locked', 'is-busy', 'primary-btn--active');
  btn.setAttribute('aria-pressed', 'false');
  document.body.classList.remove('is-boosted', 'is-epic', 'focus-locked');
  const gallery = document.querySelector('.can-stage');
  gallery?.classList.remove('can-epic');
  if (focusTimer) {
    clearTimeout(focusTimer);
    focusTimer = null;
  }
}

focusActionButton?.addEventListener("click", () => {
  const btn = focusActionButton;
  if (!btn) return;
  const label = btn.querySelector('.btn-label');
  if (label && !label.dataset.orig) label.dataset.orig = label.textContent;

  // if currently active, deactivate early
  if (btn.classList.contains('is-locked')) {
    deactivateFocus(btn);
    return;
  }

  // activate for FOCUS_MS
  btn.classList.add('is-locked', 'is-busy', 'primary-btn--active');
  btn.setAttribute('aria-pressed', 'true');
  if (label) label.textContent = 'Focusing…';

  document.body.classList.add('is-boosted', 'is-epic', 'focus-locked');
  playSfx();
  launchConfetti(36);
  const gallery = document.querySelector('.can-stage');
  gallery?.classList.add('can-epic');
  const shell = document.querySelector('.page-shell');
  shell?.classList.add('screen-shake');
  setTimeout(() => { shell?.classList.remove('screen-shake'); }, 650);

  // mid state
  setTimeout(() => {
    if (btn.classList.contains('is-locked') && label) label.textContent = 'Aktivováno';
    btn.classList.remove('is-busy');
  }, 1200);

  // schedule deactivation after FOCUS_MS
  focusTimer = setTimeout(() => deactivateFocus(btn), FOCUS_MS);
});

// Theme / intensity toggle
themeToggleButton?.addEventListener('click', () => {
  // navigate to gallery page
  window.location.href = 'photos.html';
});

// Mobile nav toggle
if (navToggle && topbar) {
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    topbar.classList.toggle('nav-open');
  });

  // close nav when a link is clicked
  topbar.querySelectorAll('.nav a').forEach(a => {
    a.addEventListener('click', () => {
      navToggle.setAttribute('aria-expanded', 'false');
      topbar.classList.remove('nav-open');
    });
  });
}
