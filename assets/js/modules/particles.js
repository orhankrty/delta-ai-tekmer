/**
 * Samsun TEKMER — tsParticles Slim v4 Güvenli Başlatıcı
 * Yalnızca hareket azaltma kapalıyken ağ parçacıklarını başlatır;
 * kullanıcı Hareketi Azalt açtığında anında temizler.
 */

import { prefersReducedMotion } from './a11y-toolbar.js';

let activeContainer = null;

export async function initParticles() {
  const target = document.getElementById('tekmerParticles');
  if (!target || typeof window.tsParticles === 'undefined' || typeof window.loadSlim === 'undefined') {
    return;
  }

  const start = async () => {
    if (prefersReducedMotion() || activeContainer) return;
    try {
      await window.loadSlim(window.tsParticles);
      activeContainer = await window.tsParticles.load({
        id: 'tekmerParticles',
        options: {
          fullScreen: { enable: false },
          fpsLimit: 60,
          detectRetina: true,
          background: { color: { value: 'transparent' } },
          interactivity: {
            events: {
              onHover: { enable: true, mode: 'grab' },
              resize: { enable: true }
            },
            modes: {
              grab: {
                distance: 150,
                links: { opacity: 0.45 }
              }
            }
          },
          particles: {
            color: { value: ['#ffffff', '#29bdf5'] },
            links: {
              color: '#6cd6ff',
              distance: 140,
              enable: true,
              opacity: 0.22,
              width: 1
            },
            move: {
              enable: true,
              speed: 1.15,
              direction: 'none',
              outModes: { default: 'bounce' }
            },
            number: {
              value: 48,
              density: { enable: true, width: 1200, height: 800 }
            },
            opacity: { value: { min: 0.2, max: 0.55 } },
            shape: { type: 'circle' },
            size: { value: { min: 1.5, max: 3.5 } }
          }
        }
      });
    } catch {
      // Sessiz zarif düşüş — arka plan koyu kurumsal gradyan olarak görünmeye devam eder
    }
  };

  const stop = () => {
    if (activeContainer) {
      activeContainer.destroy();
      activeContainer = null;
    }
  };

  if (!prefersReducedMotion()) {
    await start();
  }

  window.addEventListener('tekmer:motionchange', (e) => {
    if (e.detail?.reduced) {
      stop();
    } else {
      start();
    }
  });
}
