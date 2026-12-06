import { prefersReducedMotion } from '../core/utils.js';

let activeContainer = null;
let bootObserver = null;
let visibilityObserver = null;
let sectionVisible = false;
let initialized = false;

export async function initParticles() {
  const target = document.getElementById('tekmerParticles');
  if (!target) return;

  const section = target.closest('.services-showcase') || target;

  const syncPlayState = () => {
    if (!activeContainer) return;
    if (sectionVisible && !document.hidden && !prefersReducedMotion()) {
      activeContainer.play();
    } else {
      activeContainer.pause();
    }
  };

  const start = async () => {
    if (
      prefersReducedMotion() ||
      activeContainer ||
      typeof window.tsParticles === 'undefined' ||
      typeof window.loadSlim === 'undefined'
    ) {
      return;
    }
    try {
      await window.loadSlim(window.tsParticles);
      activeContainer = await window.tsParticles.load({
        id: 'tekmerParticles',
        options: {
          fullScreen: { enable: false },
          fpsLimit: 60,
          detectRetina: false,
          background: { color: { value: 'transparent' } },
          interactivity: {
            events: {
              onHover: { enable: true, mode: 'grab' },
              onClick: { enable: true, mode: 'push' },
              resize: { enable: true }
            },
            modes: {
              grab: {
                distance: 148,
                links: { opacity: 0.45 }
              },
              push: {
                quantity: 2
              }
            }
          },
          particles: {
            color: { value: ['#ffffff', '#29bdf5', '#6cd6ff'] },
            links: {
              color: '#6cd6ff',
              distance: 135,
              enable: true,
              opacity: 0.24,
              width: 1
            },
            move: {
              enable: true,
              speed: 1.1,
              direction: 'none',
              outModes: { default: 'bounce' }
            },
            number: {
              value: 34,
              limit: { value: 44 },
              density: { enable: true, width: 1200, height: 800 }
            },
            opacity: { value: { min: 0.24, max: 0.62 } },
            shape: { type: 'circle' },
            size: { value: { min: 1.6, max: 3.4 } }
          }
        }
      });

      if ('IntersectionObserver' in window && !visibilityObserver) {
        visibilityObserver = new IntersectionObserver(
          (entries) => {
            sectionVisible = Boolean(entries[0]?.isIntersecting);
            syncPlayState();
          },
          { threshold: 0.02 }
        );
        visibilityObserver.observe(section);
      } else {
        sectionVisible = true;
      }
      syncPlayState();
    } catch {

    }
  };

  const stop = () => {
    if (bootObserver) {
      bootObserver.disconnect();
      bootObserver = null;
    }
    if (visibilityObserver) {
      visibilityObserver.disconnect();
      visibilityObserver = null;
    }
    if (activeContainer) {
      activeContainer.destroy();
      activeContainer = null;
    }
  };

  const scheduleLazyBoot = () => {
    if (prefersReducedMotion()) return;
    if (!('IntersectionObserver' in window)) {
      start();
      return;
    }
    if (bootObserver) bootObserver.disconnect();
    bootObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          bootObserver?.disconnect();
          bootObserver = null;
          sectionVisible = true;
          start();
        }
      },
      { rootMargin: '260px 0px 260px 0px', threshold: 0.01 }
    );
    bootObserver.observe(section);
  };

  if (!initialized) {
    initialized = true;
    document.addEventListener('visibilitychange', syncPlayState);
    section.addEventListener('contentvisibilityautostatechange', (e) => {
      sectionVisible = !e.skipped;
      syncPlayState();
    });
    window.addEventListener('tekmer:motionchange', (e) => {
      if (e.detail?.reduced) {
        stop();
      } else {
        scheduleLazyBoot();
      }
    });
  }

  scheduleLazyBoot();
}
