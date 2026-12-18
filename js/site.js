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

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const waves = document.querySelector('.home-hero__video');

if (waves) {
  let wavesInView = false;

  function syncWaves() {
    if (!wavesInView || document.hidden || reducedMotion.matches) {
      waves.pause();
      return;
    }

    if (!waves.paused) return;

    if (!waves.querySelector('source[src]')) {
      const cut = matchMedia('(width < 600px)').matches ? 'mobile'
        : matchMedia('(width <= 1024px)').matches ? 'tablet' : 'desktop';
      for (const source of waves.querySelectorAll('[data-src]')) {
        if (source.dataset.src.includes(`home-waves-${cut}-`)) {
          source.src = source.dataset.src;
        }
      }
      const poster = waves.parentElement.querySelector('picture img');
      waves.poster = poster.currentSrc || poster.src;
      waves.muted = true;
      waves.load();
    }

    waves.play().catch((error) => {
      if (error.name === 'NotAllowedError') {
        document.addEventListener('click', syncWaves, { once: true });
      }
    });
  }

  const observer = new IntersectionObserver(([entry]) => {
    wavesInView = entry.isIntersecting;
    syncWaves();
  });
  observer.observe(waves);
  document.addEventListener('visibilitychange', syncWaves);
  reducedMotion.addEventListener('change', syncWaves);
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

const homePreviews = document.querySelectorAll('.home-preview-video');

if (homePreviews.length) {
  const observer = new IntersectionObserver((entries) => {
    const cut = matchMedia('(width < 600px)').matches ? 'mobile'
      : matchMedia('(width <= 1024px)').matches ? 'tablet' : 'desktop';

    for (const { target: video, isIntersecting } of entries) {
      if (!isIntersecting || reducedMotion.matches || video.ended) {
        video.pause();
        continue;
      }

      const source = video.dataset[cut] ?? video.dataset.src;
      if (video.getAttribute('src') !== source) {
        delete video.dataset.playing;
        video.src = source;
      }

      video.muted = true;
      video.play().catch(() => {});
    }
  });

  for (const video of homePreviews) {
    video.addEventListener('playing', () => { video.dataset.playing = ''; });
    observer.observe(video);
  }

  reducedMotion.addEventListener('change', () => {
    for (const video of homePreviews) {
      observer.unobserve(video);
      observer.observe(video);
    }
  });
}
