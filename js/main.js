// Keep links to sections of the original single-page site working.
function followLegacyLink() {
  const section = location.hash.slice(1);
  if (['about', 'pieces', 'commissions', 'links'].includes(section)) {
    location.replace(section + '.html' + location.search);
  }
}
if (document.getElementById('hero')) {
  followLegacyLink();
  window.addEventListener('hashchange', followLegacyLink);
}

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

const root = document.documentElement;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const {
  commissionStatus: rawStatus,
  portraitSets,
  openHoverTexts,
  copyByStatus
} = window.MAGNET_DATA;

// Smooth anchor scrolling & section highlight glow
function glowSection(section) {
  if (!section || reducedMotion.matches) return;

  section.classList.remove('is-glowing');
  void section.offsetWidth;
  section.classList.add('is-glowing');

  setTimeout(() => {
    section.classList.remove('is-glowing');
  }, 1400);
}

function glowHeroImage() {
  if (reducedMotion.matches) return;
  const heroImage = document.querySelector('.hero-mark');
  const heroPortrait = document.querySelector('.hero-portrait-wrap');

  [heroImage, heroPortrait].forEach(element => {
    if (!element) return;

    element.classList.remove('is-glowing');
    void element.offsetWidth;
    element.classList.add('is-glowing');

    setTimeout(() => {
      element.classList.remove('is-glowing');
    }, 1400);
  });
}

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const targetId = link.getAttribute('href');
    if (!targetId) return;

    const target = document.querySelector(targetId);
    if (!target) return;

    // Keep native fragment navigation and browser history.

    if (targetId === '#hero') {
      setTimeout(glowHeroImage, 450);
    } else {
      setTimeout(() => glowSection(target), 450);
    }
  });
});

// Ambient cursor glow
window.addEventListener('mousemove', (e) => {
  if (reducedMotion.matches) return;
  root.style.setProperty('--mx', e.clientX + 'px');
  root.style.setProperty('--my', e.clientY + 'px');
});

// Commission status & portrait behavior
const heroPortrait = document.getElementById('hero-portrait');
const heroPortraitWrap = document.getElementById('hero-portrait-wrap');
const heroSpeech = document.getElementById('hero-speech');
const heroStatus = document.getElementById('hero-portrait-status');
const commissionPill = document.getElementById('commission-pill');
const commissionsHeading = document.getElementById('commissions-heading');
const commissionsCopy = document.getElementById('commissions-copy');
const commissionsProcess = document.getElementById('commissions-process');

let commissionStatus = document.body.dataset.commissions === 'closed' ? 'closed' : 'open';
let activePortraitSet = null;

function choosePortraitSet(status) {
  const set = portraitSets[status] || portraitSets.open;
  return set[Math.floor(Math.random() * set.length)];
}

function syncCommissionUI(status = commissionStatus) {
  const copy = copyByStatus[status] || copyByStatus.open;

  document.body.dataset.commissions = status;
  if (heroStatus) heroStatus.textContent = copy.badge;

  if (commissionPill) commissionPill.textContent = copy.pill;
  if (commissionsHeading) commissionsHeading.textContent = copy.heading;
  if (commissionsCopy) commissionsCopy.textContent = copy.text;
  if (commissionsProcess) commissionsProcess.hidden = status !== 'open';

  if (!heroPortraitWrap) return;
  activePortraitSet = choosePortraitSet(status);
  showIdlePortrait();
}

function showIdlePortrait() {
  if (!activePortraitSet) return;
  heroPortrait.src = activePortraitSet.idle;
  heroSpeech.classList.remove('is-visible');
}

function showHoverPortrait() {
  if (!activePortraitSet) return;

  heroPortrait.src = activePortraitSet.hover;

  if (commissionStatus === 'open') {
    const randomText = openHoverTexts[Math.floor(Math.random() * openHoverTexts.length)];
    heroSpeech.textContent = randomText;
    heroSpeech.classList.add('is-visible');
  } else {
    heroSpeech.classList.remove('is-visible');
  }
}

function loadCommissionStatus() {
  commissionStatus = rawStatus === 1 ? 'open' : 'closed';
  syncCommissionUI(commissionStatus);
}

heroPortraitWrap?.addEventListener('mouseenter', showHoverPortrait);
heroPortraitWrap?.addEventListener('mouseleave', showIdlePortrait);
heroPortraitWrap?.addEventListener('focusin', showHoverPortrait);
heroPortraitWrap?.addEventListener('focusout', showIdlePortrait);

loadCommissionStatus();
