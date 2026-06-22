const tbody = document.getElementById('tbody');
const search = document.getElementById('search');

let locales = [];

function renderCurrency(val) {
  const parts = val.split(' / ');
  if (parts.length === 2) {
    return `<span class="currency-code">${parts[0]}</span><span class="currency-name">${parts[1]}</span>`;
  }
  return val;
}

function render(filter) {
  const q = filter.toLowerCase();
  const rows = locales
    .filter(l => !q ||
      l.code.toLowerCase().includes(q) ||
      l.country.toLowerCase().includes(q) ||
      l.language.toLowerCase().includes(q))
    .map(l => `<tr>
      <td><span class="fi fi-${l.country_code} flag"></span></td>
      <td class="code">${l.code}</td>
      <td>${l.language}</td>
      <td>${l.country}</td>
      <td>${renderCurrency(l.currency)}</td>
      <td>${l.tld}</td>
    </tr>`)
    .join('');
  tbody.innerHTML = rows;
}

fetch('/locales')
  .then(r => r.json())
  .then(data => { locales = data; render(''); });

search.addEventListener('input', () => render(search.value));
