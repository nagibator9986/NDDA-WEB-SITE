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

const SEARCH_INDEX = [
  // Перечень услуг (название + ссылка на прейскурант/портал, где есть)
  { label:'Экспертиза ЛС и МИ', url:'https://adilet.zan.kz' },
  { label:'Оценка качества ЛС и МИ', url:'https://adilet.zan.kz' },
  { label:'Экспертиза материалов для КИ ЛС', url:'https://adilet.zan.kz' },
  { label:'Оценка ОТХ/КТО МИ', url:'https://adilet.zan.kz' },
  { label:'Фармаконадзор (пострегистрационный мониторинг)', url:'#list' },
  { label:'Доклинические исследования / биоэквивалентность', url:'https://www.ndda.kz/upload/dari.kz/Preiskurant/pril1.pdf' },
  { label:'Инспекция системы фармаконадзора', url:'https://www.ndda.kz/upload/ndda/ls/preiskurant_cen/2r.pdf' },
  { label:'Консультационные услуги', url:'https://www.ndda.kz/upload/ndda/ls/concultciya/price_cons_ru.pdf' },
  { label:'Референтное ценообразование', url:'https://www.ndda.kz/upload/ndda/ls/preiskurant_cen/prliozhenie_4-21.pdf' },
  { label:'Издание специализированного журнала', url:'https://www.ndda.kz/upload/ndda/ls/preiskurant_cen/5r.pdf' },
  { label:'Перевод ИМП/МИ и макетов', url:'https://www.ndda.kz/upload/ndda/ls/preiskurant_cen/7r.pdf' },
  { label:'Испытания ЛС/МИ/БАД/косметики', url:'https://www.ndda.kz/upload/ndda/ls/preiskurant_cen/8r.pdf' },
  { label:'Экспертиза принадлежности к МИ', url:'https://www.ndda.kz/upload/ndda/ls/preiskurant_cen/9r.pdf' },
  { label:'Фарм. инспекция (ЕАЭС)', url:'https://www.ndda.kz/upload/ndda/ls/preiskurant_cen/10r.pdf' },
  { label:'Инспекция МИ (ЕАЭС)', url:'https://www.ndda.kz/upload/ndda/ls/preiskurant_cen/11r.pdf' },
  { label:'Инспекции GLP/GCP/GMP (вне РК)', url:'https://www.ndda.kz/upload/ndda/ls/preiskurant_cen/price_rus_13_310823.pdf' },
  { label:'Инспекция производственных площадок МИ', url:'https://www.ndda.kz/upload/ndda/ls/preiskurant_cen/pril12.pdf' },
  { label:'Обучающие мероприятия по обращению ЛС и МИ', url:'https://www.ndda.kz/upload/dari.kz/Preiskurant/pril1.pdf' },

  // Образцы писем (прямые DOCX)
  { label:'Шаблон письма: архивные материалы', url:'https://www.ndda.kz/upload/ndda/pismaobrazcy/1.docx' },
  { label:'Шаблон письма: перевод на гос. язык', url:'https://www.ndda.kz/upload/ndda/pismaobrazcy/2.docx' },
  { label:'Шаблон письма: доп. материалы по экспертизе', url:'https://www.ndda.kz/upload/ndda/pismaobrazcy/3.docx' },
  { label:'Шаблон письма: приостановление экспертизы', url:'https://www.ndda.kz/upload/ndda/pismaobrazcy/4.docx' },
  { label:'Шаблон письма: проведение инспекции', url:'https://www.ndda.kz/upload/ndda/pismaobrazcy/5.docx' },
  { label:'Шаблон письма: продление сроков экспертизы', url:'https://www.ndda.kz/upload/ndda/pismaobrazcy/6.docx' },
  { label:'Шаблон письма: расчёт образцов', url:'https://www.ndda.kz/upload/ndda/pismaobrazcy/7.docx' },
  { label:'Шаблон письма: редактирование сведений на сайте', url:'https://www.ndda.kz/upload/ndda/pismaobrazcy/8.docx' },
  { label:'Шаблон письма: сдача рег. досье ЛС (МИ)', url:'https://www.ndda.kz/upload/ndda/pismaobrazcy/9.docx' },
  { label:'Шаблон письма: снятие с экспертных работ', url:'https://www.ndda.kz/upload/ndda/pismaobrazcy/10.docx' },
  { label:'Шаблон письма: согласование данных на сайте', url:'https://www.ndda.kz/upload/ndda/pismaobrazcy/11.docx' },
  { label:'Шаблон письма: стадия экспертизы', url:'https://www.ndda.kz/upload/ndda/pismaobrazcy/12.docx' },
  { label:'Шаблон письма: обучение', url:'https://www.ndda.kz/upload/ndda/pismaobrazcy/13.docx' },
  { label:'Шаблон письма: отчёт по безопасности (PSUR)', url:'https://www.ndda.kz/upload/ndda/pismaobrazcy/14.docx' },
  { label:'Шаблон письма: отчёт по безопасности (SIOMS)', url:'https://www.ndda.kz/upload/ndda/pismaobrazcy/15.docx' },
  { label:'Шаблон письма: оценка качества (отбор с рынка)', url:'https://www.ndda.kz/upload/ndda/pismaobrazcy/16.docx' },
  { label:'Шаблон письма: возврат денежных средств', url:'https://www.ndda.kz/upload/ndda/pismaobrazcy/17.docx' },
  { label:'Шаблон письма: аналитическая экспертиза', url:'https://www.ndda.kz/upload/ndda/pismaobrazcy/18.docx' },
  { label:'Шаблон письма: ценообразование', url:'https://www.ndda.kz/upload/ndda/pismaobrazcy/19.docx' },
  { label:'Шаблон письма: карты сообщений о НЯ (ЛС/МИ)', url:'https://www.ndda.kz/upload/ndda/pismaobrazcy/20.docx' },
  { label:'Шаблон письма: проведение исследований', url:'https://www.ndda.kz/upload/ndda/pismaobrazcy/21.docx' },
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
      .slice(0, 10)
      .forEach(item=>{
        const row = document.createElement('div');
        row.className = 'search__result';
        row.innerHTML = `<span>${item.label}</span><a href="${item.url}" target="_blank" rel="noopener">Открыть</a>`;
        resultsBox.appendChild(row);
      });
  });
}

// фильтр карточек
const cardsGrid = document.querySelector('#cardsGrid');
const filterInput = document.querySelector('#filterInput');
const tagButtons = document.querySelectorAll('.filter .tag');

function applyFilter(){
  const text = (filterInput?.value || '').trim().toLowerCase();
  const activeTag = Array.from(tagButtons).find(b=>b.classList.contains('is-active'))?.dataset.tag || 'all';

  cardsGrid.querySelectorAll('.card.service').forEach(card=>{
    const tags = (card.dataset.tags || '').toLowerCase();
    const title = (card.querySelector('h3')?.textContent || '').toLowerCase();
    const body = (card.querySelector('p')?.textContent || '').toLowerCase();
    let ok = true;
    if (activeTag !== 'all') ok = tags.includes(activeTag);
    if (ok && text) ok = (tags+' '+title+' '+body).includes(text);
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
