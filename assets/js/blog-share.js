(() => {
  const menu = document.querySelector('.blog-share');
  if (!menu) return;
  const copy = menu.querySelector('[data-copy]');
  const native = menu.querySelector('[data-native]');
  const status = menu.querySelector('[role="status"]');
  const field = menu.querySelector('input');
  const zh = document.documentElement.lang.startsWith('zh');
  const url = field.value;
  const title = document.querySelector('.blog-post h1').textContent;
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(url);
      status.textContent = zh ? '链接已复制' : 'Link copied';
      field.hidden = true;
    } catch {
      field.hidden = false;
      field.focus();
      field.select();
      status.textContent = zh ? '请复制选中的链接' : 'Copy the selected URL';
    }
  });
  if (navigator.share) {
    native.hidden = false;
    native.addEventListener('click', async () => {
      try {
        await navigator.share({ title, url });
        menu.open = false;
      } catch (error) {
        if (error.name !== 'AbortError') status.textContent = zh ? '请使用复制链接' : 'Try Copy link instead';
      }
    });
  }
  menu.addEventListener('toggle', () => {
    status.textContent = '';
    field.hidden = true;
  });
  document.addEventListener('click', event => {
    if (menu.open && !menu.contains(event.target)) menu.open = false;
  });
  document.addEventListener('keydown', event => {
    if (menu.open && event.key === 'Escape') {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });
})();
