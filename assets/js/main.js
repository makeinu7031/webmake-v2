document.addEventListener('DOMContentLoaded', () => {
  const burger = document.querySelector('.burger');
  const navLinks = document.querySelector('.nav-links');

  if (!burger || !navLinks) {
    return;
  }

  const isMobileNav = () => window.matchMedia('(max-width: 600px)').matches;

  const syncNavA11y = (open) => {
    if (isMobileNav()) {
      navLinks.setAttribute('aria-hidden', open ? 'false' : 'true');
    } else {
      navLinks.removeAttribute('aria-hidden');
    }
  };

  const setMenuOpen = (open) => {
    navLinks.classList.toggle('open', open);
    burger.classList.toggle('active', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.classList.toggle('nav-open', open);
    syncNavA11y(open);
  };

  setMenuOpen(false);

  burger.addEventListener('click', () => {
    setMenuOpen(!navLinks.classList.contains('open'));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  window.addEventListener('resize', () => {
    if (!isMobileNav()) {
      setMenuOpen(false);
    } else {
      syncNavA11y(navLinks.classList.contains('open'));
    }
  });
});