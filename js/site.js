const menuButton = document.querySelector('#menu-toggle');
const navigation = document.querySelector('#site-nav');

if (menuButton && navigation) {
  const setMenu = (expanded) => {
    menuButton.setAttribute('aria-expanded', String(expanded));
    navigation.dataset.expanded = String(expanded);
  };

  navigation.dataset.collapsible = '';
  setMenu(false);
  menuButton.hidden = false;

  menuButton.addEventListener('click', () => {
    setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
  });

  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menuButton.focus();
    }
  });
}

const inquiryForm = document.querySelector('#inquiry-form');
const formStatus = document.querySelector('#inquiry-status');

if (inquiryForm && formStatus) {
  inquiryForm.addEventListener('submit', (event) => {
    event.preventDefault();
    formStatus.textContent = 'Form preview complete. Your entries stayed on this page.';
  });

  inquiryForm.querySelector('button[type="submit"]').disabled = false;
}

const waves = document.querySelector('.home-hero__video');
const waveControl = document.querySelector('.home-hero__motion');

if (waves && waveControl) {
  const sources = Array.from(waves.querySelectorAll('[data-src]'));
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  function playWaves() {
    if (!waves.querySelector('source[src]')) {
      const cut = matchMedia('(max-width: 599px)').matches ? 'mobile'
        : matchMedia('(max-width: 1024px)').matches ? 'tablet' : 'desktop';
      for (const source of sources) {
        if (source.dataset.src.includes(`home-waves-${cut}-`)) {
          source.src = source.dataset.src;
        }
      }
      waves.muted = true;
      waves.load();
    }
    waves.play().catch(() => {});
  }

  waveControl.hidden = false;
  waves.addEventListener('playing', () => {
    waves.classList.add('is-playing');
    waveControl.textContent = 'Pause waves';
  });
  waves.addEventListener('pause', () => {
    waveControl.textContent = 'Play waves';
  });
  waveControl.addEventListener('click', () => {
    if (waves.paused) playWaves();
    else waves.pause();
  });
  if (!reducedMotion.matches) playWaves();
}
