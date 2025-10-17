(function () {
  const cards = Array.from(document.querySelectorAll('.card'));

  function closeAll() {
    cards.forEach((card) => {
      const button = card.querySelector('.tile');
      const regionId = button?.getAttribute('aria-controls');
      if (!regionId) return;
      const region = document.getElementById(regionId);
      button.setAttribute('aria-expanded', 'false');
      if (region) {
        region.setAttribute('aria-hidden', 'true');
        region.classList.remove('open');
      }
    });
  }

  function openCard(card) {
    const button = card.querySelector('.tile');
    const regionId = button?.getAttribute('aria-controls');
    const region = regionId ? document.getElementById(regionId) : null;
    if (!button || !region) return;

    closeAll();

    button.setAttribute('aria-expanded', 'true');
    region.setAttribute('aria-hidden', 'false');
    region.classList.add('open');

    // create inner panel container once
    if (!region.querySelector('.panel')) {
      const wrapper = document.createElement('div');
      wrapper.className = 'panel';
      while (region.firstChild) wrapper.appendChild(region.firstChild);
      region.appendChild(wrapper);
    }

    // focus the region for screen readers
    region.focus({ preventScroll: true });
  }

  cards.forEach((card) => {
    const button = card.querySelector('.tile');
    const regionId = button?.getAttribute('aria-controls');
    const region = regionId ? document.getElementById(regionId) : null;
    if (!button || !region) return;

    button.addEventListener('click', () => {
      const isOpen = button.getAttribute('aria-expanded') === 'true';
      if (isOpen) {
        button.setAttribute('aria-expanded', 'false');
        region.setAttribute('aria-hidden', 'true');
        region.classList.remove('open');
      } else {
        openCard(card);
      }
    });

    // Support Enter/Space via button defaults; add Escape on document
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAll();
      // return focus to the last open tile if any
      const openBtn = document.querySelector('.tile[aria-expanded="true"]');
      if (openBtn instanceof HTMLElement) openBtn.focus();
    }
  });

  // Close overlays on outside click
  document.addEventListener('click', (e) => {
    const overlay = (e.target instanceof Element) && e.target.closest('.example-steps');
    const tile = (e.target instanceof Element) && e.target.closest('.tile');
    if (!overlay && !tile) {
      closeAll();
    }
  });
})();
