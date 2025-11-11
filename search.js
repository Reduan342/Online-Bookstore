// --- Mock book dataset ---
const books = [
  { title: 'Introduction to Algorithms', author: 'Cormen et al.', category: 'cs', price: '$89.99', isbn: '9780262033848' },
  { title: 'Clean Code', author: 'Robert C. Martin', category: 'cs', price: '$39.99', isbn: '9780132350884' },
  { title: 'The Pragmatic Programmer', author: 'Andrew Hunt', category: 'cs', price: '$44.99', isbn: '9780201616224' },
  { title: 'A Brief History of Time', author: 'Stephen Hawking', category: 'sci', price: '$18.99', isbn: '9780553380163' },
  { title: 'Sapiens', author: 'Yuval Noah Harari', category: 'nonfiction', price: '$22.99', isbn: '9780062316097' },
  { title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', category: 'fiction', price: '$10.99', isbn: '9780743273565' },
  { title: 'Algorithms', author: 'Robert Sedgewick', category: 'cs', price: '$79.99', isbn: '9780321573513' },
  { title: 'Design Patterns', author: 'Erich Gamma', category: 'cs', price: '$54.99', isbn: '9780201633610' }
];

// --- DOM references ---
const q = document.getElementById('q');
const suggestionsEl = document.getElementById('suggestions');
const resultsEl = document.getElementById('results');
const searchBtn = document.getElementById('searchBtn');
const category = document.getElementById('category');
const resultCount = document.getElementById('resultCount');

// --- Helpers ---
function normalize(s) { return s.trim().toLowerCase(); }

function escapeHtml(s) {
  return s.replaceAll('&','&amp;')
          .replaceAll('<','&lt;')
          .replaceAll('>','&gt;')
          .replaceAll('"','&quot;')
          .replaceAll("'",'&#39;');
}

// --- Render search results ---
function renderResults(list) {
  resultsEl.innerHTML = '';
  resultCount.textContent = list.length;
  if (list.length === 0) {
    resultsEl.innerHTML = '<div class="empty">No results found.</div>';
    return;
  }
  list.forEach(b => {
    const div = document.createElement('div');
    div.className = 'card';
    div.innerHTML = `
      <h3>${escapeHtml(b.title)}</h3>
      <div class="meta">${escapeHtml(b.author)} • ${escapeHtml(b.isbn)}</div>
      <div class="price">${escapeHtml(b.price)}</div>
    `;
    resultsEl.appendChild(div);
  });
}

// --- Search logic ---
function doSearch() {
  const qv = normalize(q.value);
  const cat = category.value;
  const res = books.filter(b => {
    if (cat !== 'all' && b.category !== cat) return false;
    if (!qv) return true;
    return b.title.toLowerCase().includes(qv)
        || b.author.toLowerCase().includes(qv)
        || b.isbn.toLowerCase().includes(qv);
  });
  renderResults(res);
}

// --- Suggestions while typing ---
q.addEventListener('input', () => {
  const term = normalize(q.value);
  if (!term) { suggestionsEl.hidden = true; return; }
  const matches = books.filter(b =>
    b.title.toLowerCase().includes(term) ||
    b.author.toLowerCase().includes(term)
  ).slice(0, 6);

  if (matches.length === 0) { suggestionsEl.hidden = true; return; }
  suggestionsEl.hidden = false;
  suggestionsEl.innerHTML = matches.map(m =>
    `<div class="suggest-item" data-val="${escapeHtml(m.title)}">
      ${escapeHtml(m.title)} <span class="muted">— ${escapeHtml(m.author)}</span>
    </div>`
  ).join('');
});

// --- Suggestion click ---
suggestionsEl.addEventListener('click', e => {
  const item = e.target.closest('.suggest-item');
  if (!item) return;
  q.value = item.dataset.val;
  suggestionsEl.hidden = true;
  doSearch();
});

// --- Search on Enter or Button ---
q.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    e.preventDefault();
    doSearch();
    suggestionsEl.hidden = true;
  }
});
searchBtn.addEventListener('click', () => doSearch());

// --- Initial render ---
renderResults([]);
