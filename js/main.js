// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

const root = document.documentElement;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const {
  commissionStatus: rawStatus,
  modalContent,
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

// Modal logic
const workModal = document.getElementById('work-modal');
const workModalTitle = document.getElementById('work-modal-title');
const workModalDescription = document.getElementById('work-modal-description');
const workModalBody = document.getElementById('work-modal-body');
const closeWorkModalBtn = document.getElementById('close-work-modal');

let modalOpener = null;
const dialog = workModal.querySelector('.work-modal-dialog');
const background = [...document.querySelectorAll('.site-header, main, .footer')];

function setVideoFit(expanded) {
  const button = dialog.querySelector('.video-fit');
  workModal.classList.toggle('video-expanded', expanded);
  if (!button) return;
  button.textContent = expanded ? 'Back to project' : 'Fit to screen';
  button.focus({ preventScroll: true });
}

function addVideoControl() {
  const figure = dialog.querySelector('.vertical-video');
  if (!figure) return;
  const player = figure.querySelector('video');
  player.setAttribute('aria-label', 'Aircraft model build video');
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'video-fit';
  button.textContent = 'Fit to screen';
  button.addEventListener('click', () => {
    setVideoFit(!workModal.classList.contains('video-expanded'));
  });
  figure.insertBefore(button, figure.querySelector('figcaption'));
}

function openWorkModal(key, opener) {
  const content = modalContent[key];
  if (!content) return;

  modalOpener = opener || document.activeElement;
  workModalTitle.textContent = content.title;
  workModalDescription.textContent = content.description;
  workModalBody.innerHTML = content.body;
  addVideoControl();

  workModal.classList.add('is-open');
  workModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  dialog.scrollTop = 0;
  closeWorkModalBtn.focus({ preventScroll: true });
  background.forEach(element => { element.inert = true; });
}

function closeWorkModal() {
  background.forEach(element => { element.inert = false; });
  if (modalOpener) modalOpener.focus({ preventScroll: true });
  workModal.classList.remove('is-open', 'video-expanded');
  workModal.setAttribute('aria-hidden', 'true');
  workModalBody.innerHTML = '';
  document.body.style.overflow = '';
}

document.querySelectorAll('.modal-trigger').forEach(card => {
  card.addEventListener('click', () => {
    openWorkModal(card.dataset.modal, card);
  });

  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openWorkModal(card.dataset.modal, card);
    }
  });
});

closeWorkModalBtn.addEventListener('click', closeWorkModal);

workModal.addEventListener('click', (e) => {
  if (e.target === workModal) {
    closeWorkModal();
  }
});

document.addEventListener('keydown', (e) => {
  if (!workModal.classList.contains('is-open')) return;
  // Let the browser handle Escape while the video is fullscreen.
  if (document.fullscreenElement || document.webkitFullscreenElement) return;
  if (e.key === 'Escape') {
    e.preventDefault();
    if (workModal.classList.contains('video-expanded')) setVideoFit(false);
    else closeWorkModal();
  }
}, true);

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
  heroStatus.textContent = copy.badge;

  if (commissionPill) commissionPill.textContent = copy.pill;
  if (commissionsHeading) commissionsHeading.textContent = copy.heading;
  if (commissionsCopy) commissionsCopy.textContent = copy.text;
  if (commissionsProcess) commissionsProcess.hidden = status !== 'open';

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

heroPortraitWrap.addEventListener('mouseenter', showHoverPortrait);
heroPortraitWrap.addEventListener('mouseleave', showIdlePortrait);
heroPortraitWrap.addEventListener('focusin', showHoverPortrait);
heroPortraitWrap.addEventListener('focusout', showIdlePortrait);

loadCommissionStatus();
