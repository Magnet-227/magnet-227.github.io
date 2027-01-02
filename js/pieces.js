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
  const content = window.MAGNET_DATA.modalContent[key];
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
