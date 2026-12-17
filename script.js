document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      toggle.textContent = open ? '✕' : '☰';
    });
  }
  const cards = [...document.querySelectorAll('.menu-item')];
  const buttons = [...document.querySelectorAll('.filter')];
  const search = document.querySelector('#menuSearch');
  const empty = document.querySelector('#emptyState');
  if (cards.length) {
    let current = 'all';
    const update = () => {
      const term = (search?.value || '').trim().toLowerCase();
      let shown = 0;
      cards.forEach(card => {
        const matchesCategory = current === 'all' || card.dataset.category.split(' ').includes(current);
        const matchesText = !term || card.dataset.name.includes(term) || card.textContent.toLowerCase().includes(term);
        const visible = matchesCategory && matchesText;
        card.hidden = !visible;
        if (visible) shown++;
      });
      if (empty) empty.hidden = shown !== 0;
    };
    buttons.forEach(btn => btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      current = btn.dataset.filter;
      update();
    }));
    search?.addEventListener('input', update);
  }
});
