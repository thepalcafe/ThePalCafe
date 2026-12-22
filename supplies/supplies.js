const filters = document.querySelector('.filters');
const items = [...document.querySelectorAll('.gear article')];
for (const group of new Set(['All', ...items.map(item => item.dataset.category)])) {
  const button = document.createElement('button');
  button.textContent = group;
  button.setAttribute('aria-pressed', group === 'All');
  button.onclick = () => {
    for (const tab of filters.children) tab.setAttribute('aria-pressed', tab === button);
    for (const item of items) item.hidden = group !== 'All' && item.dataset.category !== group;
  };
  filters.append(button);
}
