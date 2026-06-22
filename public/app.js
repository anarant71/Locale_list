const tbody = document.getElementById('tbody');
const search = document.getElementById('search');

let locales = [];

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
      <td>${l.currency}</td>
      <td>${l.tld}</td>
    </tr>`)
    .join('');
  tbody.innerHTML = rows;
}

fetch('/locales')
  .then(r => r.json())
  .then(data => { locales = data; render(''); });

search.addEventListener('input', () => render(search.value));
