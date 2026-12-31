(() => {
  const config = window.ESHOK_SITE_CONFIG || {};
  document.querySelectorAll('[data-download-link]').forEach(link => {
    if (config.downloadUrl) link.href = config.downloadUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  });
