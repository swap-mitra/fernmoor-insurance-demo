'use client';

function switchTheme() {
  const root = document.documentElement;
  const shown = root.dataset.aicTheme;
  const dark = shown === 'dark' || (shown === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
  const next = dark ? 'light' : 'dark';
  root.dataset.aicTheme = next;
  try {
    localStorage.setItem('theme', next);
  } catch {
    // The browser blocks storage, so the choice lasts until the page is reloaded.
  }
}

export function ThemeSwitch() {
  return (
    <button type="button" className="theme-switch" aria-label="Switch between light and dark" onClick={switchTheme}>
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor" />
      </svg>
    </button>
  );
}
