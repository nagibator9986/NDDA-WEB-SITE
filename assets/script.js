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
    const rect = dlg.querySelector('.search__panel').getBoundingClientRect();
    const inDialog = e.clientX > rect.left && e.clientX < rect.right && e.clientY > rect.top && e.clientY < rect.bottom;
    if (!inDialog) dlg.close();
  });
}

// плавный скролл по якорям
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', (e)=>{
    const id = a.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if (el){
      e.preventDefault();
      el.scrollIntoView({behavior:'smooth', block:'start'});
      // Закрыть мобильное меню
      menu?.classList.remove('show');
      toggle?.setAttribute('aria-expanded','false');
    }
  });
});

// переключатель языка (макет)
document.querySelectorAll('.topbar__lang .lang').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.topbar__lang .lang').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    // Здесь можно внедрить вашу i18n-логику (загрузка JSON/переводов)
    console.log('Язык:', btn.dataset.lang);
  });
});
// --- диалог поиска (если уже есть на сайте, пропустите дубли) ---
const dlg = document.querySelector('#searchDialog');
const openBtn = document.querySelector('#openSearch');
if (dlg && openBtn){
  openBtn.addEventListener('click', ()=> dlg.showModal());
  dlg.addEventListener('click', (e)=>{
    const p = dlg.querySelector('.search__panel').getBoundingClientRect();
    const inside = e.clientX > p.left && e.clientX < p.right && e.clientY > p.top && e.clientY < p.bottom;
    if (!inside) dlg.close();
  });
}

// --- локальный индекс ссылок именно для МИ (подстановки для результатов поиска) ---
const MI_SEARCH_INDEX = [
  { label: 'Мониторинг безопасности МИ', url: 'https://www.ndda.kz/category/monitoring_bezopasnosti_med_izdelii' },
  { label: 'Клинические исследования (материалы МИ)', url: 'https://www.ndda.kz/category/ekspertiza_materialov_klinicheskih_issledovanii_med_izdelii' },
  { label: 'Инспекция МИ', url: 'https://www.ndda.kz/category/inspekciya_mi' },
  { label: 'Экспертиза МИ (РК)', url: 'https://www.ndda.kz/category/ekspertiza_medicinskogo_naznacheniya_i_med_tehniki' },
  { label: 'Экспертиза МИ ЕАЭС', url: 'https://www.ndda.kz/category/ekspertiza_med_izdelii_eaes' },
  { label: 'Ценообразование МИ', url: 'https://www.ndda.kz/category/cenoobrazovanie_mi' },
  { label: 'Консультационные услуги (МИ)', url: 'https://www.ndda.kz/category/konsultacionnye_uslugi_mi' },
  { label: 'Перевод инструкций (МИ)', url: 'https://www.ndda.kz/category/perevod_instrukcii_na_gos_mi' },
  { label: 'Прейскурант цен (МИ)', url: 'https://www.ndda.kz/category/preiskurant_cen_mi' },
  { label: 'Экспертиза ОТХ и КТО', url: 'https://www.ndda.kz/category/eotth_mi' },
  { label: 'Оценка качества МИ', url: 'https://www.ndda.kz/category/obk_mi' }
];

const searchInput = document.querySelector('#searchInput');
const resultsBox = document.querySelector('#searchResults');
if (searchInput && resultsBox){
  searchInput.addEventListener('input', ()=>{
    const q = searchInput.value.trim().toLowerCase();
    resultsBox.innerHTML = '';
    if (!q) return;
    MI_SEARCH_INDEX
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

// --- фильтр карточек по тегам/вводу ---
const cardsGrid = document.querySelector('#cardsGrid');
const filterInput = document.querySelector('#filterInput');
const tagButtons = document.querySelectorAll('.filter .tag');

function applyMiFilter(){
  const text = (filterInput?.value || '').trim().toLowerCase();
  const activeTag = Array.from(tagButtons).find(b=>b.classList.contains('is-active'))?.dataset.tag || 'all';
  cardsGrid?.querySelectorAll('.card').forEach(card=>{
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
    applyMiFilter();
  });
});
filterInput?.addEventListener('input', applyMiFilter);
