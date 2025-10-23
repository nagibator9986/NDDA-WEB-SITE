// мобильное меню
const toggle = document.querySelector('.nav__toggle');
const menu = document.querySelector('#mainmenu');
if (toggle && menu){
  toggle.addEventListener('click', ()=>{
    const open = menu.classList.toggle('show');
    toggle.setAttribute('aria-expanded', String(open));
  });
}

// диалог поиска
const dlg = document.querySelector('#searchDialog');
const openBtn = document.querySelector('#openSearch');
if (dlg && openBtn){
  openBtn.addEventListener('click', ()=> dlg.showModal());
  dlg.addEventListener('click', (e)=>{
    const panel = dlg.querySelector('.search__panel');
    const r = panel.getBoundingClientRect();
    const inside = e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom;
    if (!inside) dlg.close();
  });
}

// быстрый локальный поиск по словарю ссылок
const SEARCH_INDEX = [
  { label: 'Экспертиза лекарственных средств', url: 'https://www.ndda.kz/category/expertise_lek_sredstv' },
  { label: 'Экспертиза материалов клинических исследований', url: 'https://www.ndda.kz/category/ex_klin_issled_lek_sredstv' },
  { label: 'Инспекция (GxP)', url: 'https://www.ndda.kz/category/inspection' },
  { label: 'Ценообразование ЛС', url: 'https://www.ndda.kz/category/cenoobrazovanie_na_lek_sredstva' },
  { label: 'Фармаконадзор', url: 'https://www.ndda.kz/category/pharmakonadzora' },
  { label: 'Оценка качества ЛС и МИ', url: 'https://www.ndda.kz/category/ocenka_kachestva_lek_sredstv' },
  { label: 'ЕАЭС (экспертиза ЛС)', url: 'https://www.ndda.kz/category/eaess' },
  { label: 'Перевод инструкций на гос. язык', url: 'https://www.ndda.kz/category/perevod_instrukcii_na_gos_yazyk_ls' },
  { label: 'Консультационные услуги', url: 'https://www.ndda.kz/category/konsultacionnye_uslugi_ls' },
  { label: 'Прейскурант цен', url: 'https://www.ndda.kz/category/preiskurant_cen_ls' },
  { label: 'Портал «Экспертиза»', url: 'https://expertise.ndda.kz' },
  { label: 'Госреестр ЛС', url: 'https://register.ndda.kz' },
  { label: 'Референтные цены (портал)', url: 'https://cena.dari.kz' },
  { label: 'Оценка качества (портал)', url: 'https://obk.ndda.kz' }
];

const searchInput = document.querySelector('#searchInput');
const resultsBox = document.querySelector('#searchResults');
if (searchInput && resultsBox){
  searchInput.addEventListener('input', ()=>{
    const q = searchInput.value.trim().toLowerCase();
    resultsBox.innerHTML = '';
    if (!q) return;

    SEARCH_INDEX
      .filter(item => item.label.toLowerCase().includes(q))
      .slice(0, 8)
      .forEach(item=>{
        const row = document.createElement('div');
        row.className = 'search__result';
        row.innerHTML = `<span>${item.label}</span><a href="${item.url}" target="_blank" rel="noopener">Открыть</a>`;
        resultsBox.appendChild(row);
      });
  });
}

// фильтр карточек по тегам/вводу
const cardsGrid = document.querySelector('#cardsGrid');
const filterInput = document.querySelector('#filterInput');
const tagButtons = document.querySelectorAll('.filter .tag');

function applyFilter(){
  const text = (filterInput?.value || '').trim().toLowerCase();
  const activeTag = Array.from(tagButtons).find(b=>b.classList.contains('is-active'))?.dataset.tag || 'all';

  cardsGrid.querySelectorAll('.card').forEach(card=>{
    const tags = (card.dataset.tags || '').toLowerCase();
    const title = (card.querySelector('h3')?.textContent || '').toLowerCase();
    const body = (card.querySelector('p')?.textContent || '').toLowerCase();

    let ok = true;
    if (activeTag !== 'all') ok = tags.includes(activeTag);
    if (ok && text) ok = (tags + ' ' + title + ' ' + body).includes(text);
    card.style.display = ok ? '' : 'none';
  });
}
tagButtons.forEach(btn=>{
  btn.addEventListener('click', ()=>{
    tagButtons.forEach(b=>b.classList.remove('is-active'));
    btn.classList.add('is-active');
    applyFilter();
  });
});
filterInput?.addEventListener('input', applyFilter);

// переключатель языка (заглушка)
document.querySelectorAll('.topbar__lang .lang').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.topbar__lang .lang').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    console.log('Язык:', btn.dataset.lang);
  });
});
