(() => {
  const buttons = [...document.querySelectorAll('[data-filter]')];
  const publications = [...document.querySelectorAll('.publication')];
  const results = document.querySelector('.results-count');

  function filterPublications(topic) {
    let shown = 0;
    for (const pub of publications) {
      const tags = (pub.dataset.tags || '').split(/\s+/);
      const visible = topic === 'all' || tags.includes(topic);
      pub.hidden = !visible;
      if (visible) shown++;
    }
    for (const button of buttons) {
      const active = button.dataset.filter === topic;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    }
    if (results) results.textContent = `Showing ${shown} publication${shown === 1 ? '' : 's'}`;
  }

  buttons.forEach(button => button.addEventListener('click', () => filterPublications(button.dataset.filter)));
  document.querySelectorAll('[data-scroll-filter]').forEach(link => {
    link.addEventListener('click', () => filterPublications(link.dataset.scrollFilter));
  });
  document.getElementById('current-year').textContent = String(new Date().getFullYear());
})();
