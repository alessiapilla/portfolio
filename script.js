// ---------- Section tabs ----------
const links = document.querySelectorAll('.nav-link');
const panels = document.querySelectorAll('.panel');
const pageNum = document.getElementById('page-num');
const panelIds = [...panels].map(p => p.id);

const pad = n => String(n).padStart(2, '0');
document.getElementById('page-total').textContent = pad(panelIds.length);

function showTab(id, scroll = true) {
  if (!panelIds.includes(id)) id = panelIds[0];

  panels.forEach(p => p.classList.toggle('active', p.id === id));
  links.forEach(l => {
    const on = l.dataset.tab === id;
    l.classList.toggle('active', on);
    if (on) l.setAttribute('aria-current', 'page');
    else l.removeAttribute('aria-current');
  });

  pageNum.textContent = pad(panelIds.indexOf(id) + 1);
  if (scroll) window.scrollTo({ top: 0 });
}

// Any link to #about / #education / #experience / #projects switches sections
document.addEventListener('click', e => {
  const link = e.target.closest('a[href^="#"]');
  if (!link) return;

  const id = link.getAttribute('href').slice(1);
  if (!panelIds.includes(id)) {
    // Placeholder links (href="#") do nothing until you add a real URL
    if (id === '') e.preventDefault();
    return;
  }

  e.preventDefault();
  if (location.hash !== `#${id}`) history.pushState(null, '', `#${id}`);
  showTab(id);
});

window.addEventListener('popstate', () => showTab(location.hash.slice(1)));
showTab(location.hash.slice(1), false);

// ---------- Projects: numbering, filter counts, filtering ----------
const projects = [...document.querySelectorAll('.work-item')];
const filters = document.querySelectorAll('.filter');
const categoriesOf = p => (p.dataset.category || '').split(' ');

projects.forEach((p, i) => {
  p.querySelector('.work-num').textContent = pad(i + 1);
});

filters.forEach(btn => {
  const cat = btn.dataset.filter;
  const count = cat === 'all' ? projects.length : projects.filter(p => categoriesOf(p).includes(cat)).length;
  btn.querySelector('sup').textContent = count;

  btn.addEventListener('click', () => {
    filters.forEach(b => b.classList.toggle('active', b === btn));
    projects.forEach(p => p.classList.toggle('hide', cat !== 'all' && !categoriesOf(p).includes(cat)));
  });
});

// ---------- Footer year ----------
document.querySelectorAll('.year').forEach(el => (el.textContent = new Date().getFullYear()));
