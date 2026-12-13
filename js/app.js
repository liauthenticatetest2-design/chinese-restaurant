document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.querySelector('.menu-button');
  const nav = document.querySelector('.site-nav');

  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const cuisineButtons = document.querySelectorAll('[data-cuisine-button]');
  const cuisinePanels = document.querySelectorAll('[data-cuisine-panel]');

  cuisineButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selectedCuisine = button.dataset.cuisineButton;

      cuisineButtons.forEach((cuisineButton) => {
        const isSelected = cuisineButton === button;
        cuisineButton.classList.toggle('is-active', isSelected);
        cuisineButton.setAttribute('aria-pressed', String(isSelected));
      });

      cuisinePanels.forEach((panel) => {
        panel.hidden = panel.dataset.cuisinePanel !== selectedCuisine;
      });
    });
  });

  document.querySelectorAll('.gallery-grid, .cuisine-photo-grid').forEach((grid) => {
    const emptyMessage = grid.querySelector('.gallery-empty, .cuisine-empty');
    grid.querySelectorAll('img[data-src]').forEach((image) => {
      const item = image.closest('figure');
      if (!item || !image.dataset.src) return;

      image.addEventListener('load', () => {
        item.hidden = false;
        if (emptyMessage) emptyMessage.hidden = true;
      }, { once: true });
      image.addEventListener('error', () => {
        item.hidden = true;
      }, { once: true });

      item.hidden = false;
      image.src = image.dataset.src;
    });
  });
});
