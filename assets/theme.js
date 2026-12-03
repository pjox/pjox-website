(() => {
  const root = document.documentElement;
  const key = 'pjox-theme';
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  const themeColor = document.querySelector('meta[name="theme-color"]');

  function applyTheme(choice) {
    if (choice === 'light' || choice === 'dark') {
      root.dataset.theme = choice;
    } else {
      delete root.dataset.theme;
    }
    const dark = root.dataset.theme === 'dark' || (!root.dataset.theme && system.matches);
    themeColor?.setAttribute('content', dark ? '#161615' : '#fafaf8');
  }

  try {
    applyTheme(localStorage.getItem(key));
  } catch {
    applyTheme();
  }

  system.addEventListener('change', () => applyTheme(root.dataset.theme));
  document.addEventListener('DOMContentLoaded', () => {
    // Hairline under the sticky header once the page has scrolled.
    const nav = document.querySelector('.site-nav');
    if (nav) {
      const onScroll = () => nav.classList.toggle('is-stuck', window.scrollY > 4);
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    const control = document.querySelector('.theme-control');
    const select = control.querySelector('select');
    select.value = root.dataset.theme || 'system';
    control.hidden = false;

    select.addEventListener('change', () => {
      applyTheme(select.value);
      try {
        if (select.value === 'system') {
          localStorage.removeItem(key);
        } else {
          localStorage.setItem(key, select.value);
        }
      } catch {
        // Keep the selected theme on this page when storage is unavailable.
      }
    });
  });
})();
