const PROMO_VIDEO_SRC = 'assets/video/delta-ai-tekmer-tanitim.mp4';
const PROMO_VIDEO_POSTER = 'assets/video/delta-ai-tekmer-tanitim-poster.jpg';

let modalEl = null;

function pauseAllPromoVideos(exceptEl = null) {
  document.querySelectorAll('.promo-video-el').forEach((vid) => {
    if (vid !== exceptEl && !vid.paused) {
      vid.pause();
    }
  });
}

function ensurePromoModal() {
  if (modalEl) return modalEl;

  const wrapper = document.createElement('div');
  wrapper.className = 'modal fade promo-video-modal';
  wrapper.id = 'promoVideoModal';
  wrapper.tabIndex = -1;
  wrapper.setAttribute('aria-labelledby', 'promoVideoModalTitle');
  wrapper.setAttribute('aria-hidden', 'true');
  wrapper.innerHTML = `
    <div class="modal-dialog modal-xl modal-dialog-centered">
      <div class="modal-content">
        <div class="modal-header">
          <div class="d-flex flex-wrap align-items-center gap-2 min-w-0">
            <span class="promo-video-modal__badge">
              <i class="bi bi-badge-hd-fill" aria-hidden="true"></i>
              <span>1080p • 60 FPS</span>
            </span>
            <h2 class="modal-title h6 mb-0 text-white" id="promoVideoModalTitle">DELTA AI TEKMER Resmî Tanıtım Filmi</h2>
          </div>
          <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Kapat"></button>
        </div>
        <div class="modal-body p-0">
          <div class="promo-video-modal__stage">
            <video
              id="promoModalVideo"
              class="promo-video-el"
              width="1920"
              height="1080"
              controls
              playsinline
              preload="metadata"
              poster="${PROMO_VIDEO_POSTER}"
              aria-label="DELTA AI TEKMER 1 dakikalık kurumsal tanıtım filmi"
            ></video>
          </div>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(wrapper);
  modalEl = wrapper;

  const video = modalEl.querySelector('#promoModalVideo');

  modalEl.addEventListener('shown.bs.modal', () => {
    if (!video) return;
    if (!video.getAttribute('src')) {
      video.setAttribute('src', PROMO_VIDEO_SRC);
      video.load();
    }
    pauseAllPromoVideos(video);
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }
  });

  modalEl.addEventListener('hidden.bs.modal', () => {
    if (!video) return;
    video.pause();
    try {
      video.currentTime = 0;
    } catch {}
  });

  return modalEl;
}

function openPromoModal() {
  pauseAllPromoVideos();
  const el = ensurePromoModal();
  const ModalCtor = window.bootstrap?.Modal;
  if (ModalCtor) {
    ModalCtor.getOrCreateInstance(el).show();
  }
}

function mountInlinePromoPlayer(triggerBtn) {
  const stage = triggerBtn.closest('.promo-film-stage');
  if (!stage) return;

  const video = document.createElement('video');
  video.className = 'promo-video-el';
  video.width = 1920;
  video.height = 1080;
  video.controls = true;
  video.playsInline = true;
  video.preload = 'metadata';
  video.poster = PROMO_VIDEO_POSTER;
  video.src = PROMO_VIDEO_SRC;
  video.setAttribute('aria-label', 'DELTA AI TEKMER 1 dakikalık kurumsal tanıtım filmi');

  pauseAllPromoVideos(video);
  stage.innerHTML = '';
  stage.appendChild(video);

  const playPromise = video.play();
  if (playPromise && typeof playPromise.catch === 'function') {
    playPromise.catch(() => {});
  }
  video.focus({ preventScroll: true });
}

export function initPromoVideoPlayer() {
  document.addEventListener('click', (e) => {
    const modalBtn = e.target.closest('[data-open-promo-video]');
    if (modalBtn) {
      e.preventDefault();
      openPromoModal();
      return;
    }

    const inlineBtn = e.target.closest('[data-inline-promo-player]');
    if (inlineBtn) {
      e.preventDefault();
      mountInlinePromoPlayer(inlineBtn);
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pauseAllPromoVideos();
  });
}
