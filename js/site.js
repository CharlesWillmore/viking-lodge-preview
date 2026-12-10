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
if (waves && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const cut = matchMedia('(max-width: 599px)').matches ? 'mobile'
    : matchMedia('(max-width: 1024px)').matches ? 'tablet' : 'desktop';
  for (const source of waves.querySelectorAll('[data-src]')) {
    if (source.dataset.src.includes(`home-waves-${cut}-`)) {
      source.src = source.dataset.src;
    }
  }
  const poster = waves.parentElement.querySelector("picture img");
  waves.poster = poster.currentSrc || poster.src;
  waves.muted = true;
  waves.load();
  waves.play().catch(() => {});
}

const compass = document.querySelector('.home-hero__compass');
const quotation = document.querySelector('#home-hero-info');
const closeQuotation = quotation?.querySelector('.home-hero__close');

if (compass && closeQuotation) {
  function setQuotationOpen(open) {
    quotation.hidden = !open;
    compass.setAttribute('aria-expanded', String(open));
    (open ? closeQuotation : compass).focus({ preventScroll: true });
  }

  compass.addEventListener('click', () => setQuotationOpen(quotation.hidden));
  closeQuotation.addEventListener('click', () => setQuotationOpen(false));
  quotation.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setQuotationOpen(false);
  });
}

const freemasonryVideo = document.querySelector('.home-tile__video');

if (freemasonryVideo) {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  freemasonryVideo.addEventListener('playing', () => {
    freemasonryVideo.dataset.playing = '';
  });

  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting || reducedMotion.matches) {
      freemasonryVideo.pause();
      return;
    }

    const cut = matchMedia('(width < 600px)').matches ? 'mobile'
      : matchMedia('(width <= 1024px)').matches ? 'tablet' : 'desktop';
    const source = freemasonryVideo.dataset[cut];
    if (freemasonryVideo.getAttribute('src') !== source) {
      delete freemasonryVideo.dataset.playing;
      freemasonryVideo.src = source;
    }

    freemasonryVideo.muted = true;
    freemasonryVideo.play().catch(() => {});
  });

  observer.observe(freemasonryVideo);
  reducedMotion.addEventListener('change', () => {
    delete freemasonryVideo.dataset.playing;
    observer.unobserve(freemasonryVideo);
    observer.observe(freemasonryVideo);
  });
}
