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
  waves.addEventListener('playing', () => {
    waveControl.hidden = false;
    waveControl.textContent = 'Pause waves';
  });
  waves.addEventListener('pause', () => {
    waveControl.textContent = 'Play waves';
  });
  waveControl.addEventListener('click', () => {
    if (waves.paused) {
      waves.play().catch(() => {});
    } else {
      waves.pause();
    }
  });
}
