// Light or dark: the reader's choice if they made one, otherwise the system's.
(() => {
  const root = document.documentElement, mq = matchMedia('(prefers-color-scheme: dark)');
  const saved = () => { try { const t = localStorage.getItem('zz-theme'); return t === 'light' || t === 'dark' ? t : null; } catch { return null; } };
  const set = () => { root.dataset.theme = saved() || (mq.matches ? 'dark' : 'light'); };
  root.classList.add('js'); set(); mq.addEventListener('change', set);
  addEventListener('click', (e) => { if (!e.target.closest?.('#theme')) return; const t = root.dataset.theme === 'dark' ? 'light' : 'dark'; root.dataset.theme = t; try { localStorage.setItem('zz-theme', t); } catch { /* private window */ } });
})();
