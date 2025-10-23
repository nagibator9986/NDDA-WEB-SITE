// 1) Мобильное меню
const toggle = document.querySelector('.nav__toggle');
const menu = document.querySelector('#mainmenu');
if (toggle && menu){
  toggle.addEventListener('click', ()=>{
    const open = menu.classList.toggle('show');
    toggle.setAttribute('aria-expanded', String(open));
  });
}

// 2) Хэш-перенаправления с главной (/#ls, /#mi, /#uslugi, /#gosusluga)
const HASH_ROUTES = {
  ls: 'ls.html',
  mi: 'mi.html',
  uslugi: 'uslugi.html',
  gosusluga: 'gosusluga.html'
};
const rawHash = (location.hash || '').replace('#','').toLowerCase();
if (HASH_ROUTES[rawHash]){
  // Мягкий редирект со сдвигом истории
  window.location.replace(HASH_ROUTES[rawHash]);
}

// 3) Поиск по сайту (локальный индекс)
const SEARCH_INDEX = [
  // Внутренние страницы
  { label: 'Лекарственные средства — раздел', url: 'ls.html' },
  { label: 'Медицинские изделия — раздел', url: 'mi.html' },
  { label: 'Государственная услуга — формы и требования', url: 'gosusluga.html' },
  { label: 'Полный перечень услуг', url: 'uslugi.html' },
  // Якоря внутри страниц
  { label: 'ЛС: Порталы и реестры', url: 'ls.html#quick' },
  { label: 'ЛС: Разделы', url: 'ls.html#sections' },
  { label: 'Госуслуга: ЛС', url: 'gosusluga.html#ls' },
  { label: 'Госуслуга: МИ', url: 'gosusluga.html#mi' },
  { label: 'Услуги: Перечень', url: 'uslugi.html#list' },
  { label: 'Услуги: Образцы писем', url: 'uslugi.html#letters' },
  // Внешние порталы
  { label: 'Портал «Экспертиза»', url: 'https://expertise.ndda.kz' },
  { label: 'Госреестр ЛС', url: 'https://register.ndda.kz' },
  { label: 'Оценка качества (OBK)', url: 'https://obk.ndda.kz' },
  { label: 'Референтные цены', url: 'https://cena.dari.kz' }
];

// Диалог поиска
const dlg = document.querySelector('#searchDialog');
const openBtn = document.querySelector('#openSearch');
const searchInput = document.querySelector('#searchInput');
const resultsBox = document.querySelector('#searchResults');

if (dlg && openBtn){
  openBtn.addEventListener('click', ()=>{
    dlg.showModal();
    setTimeout(()=> searchInput?.focus(), 50);
  });
  dlg.addEventListener('click', (e)=>{
    const panel = dlg.querySelector('.search__panel');
    const r = panel.getBoundingClientRect();
    const inside = e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom;
    if (!inside) dlg.close();
  });
}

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

// 4) Анонсы и новости (редактируемые массивы)
const ANNOUNCEMENTS = [
  { date: '2025-10-01', title: 'Профилактика ошибок при подаче заявок на ОБК', url: 'https://www.ndda.kz/rightnews/archive?sefname=novosti_farmacii' },
  { date: '2025-09-24', title: 'Инвентаризация: сроки и порядок', url: 'https://www.ndda.kz/rightnews/archive?sefname=novosti_farmacii' },
  { date: '2025-08-11', title: 'Приём писем по МИ через Личный кабинет', url: 'https://www.ndda.kz/rightnews/archive?sefname=novosti_farmacii' }
];

const NEWS = [
  { date: '2025-10-15', title: 'ВОЗ предупредила о сиропах с токсичным веществом', url: 'https://www.ndda.kz/pages/archive?sefname=novosti' },
  { date: '2025-10-15', title: 'В Астане обсудили лекарственную политику и фармаконадзор', url: 'https://www.ndda.kz/pages/archive?sefname=novosti' },
  { date: '2025-10-13', title: 'Обмен опытом инспекторов: НЦЭЛС и агентство Турции', url: 'https://www.ndda.kz/pages/archive?sefname=novosti' }
];

const announceList = document.querySelector('#announceList');
if (announceList){
  announceList.innerHTML = ANNOUNCEMENTS.map(a => (
    `<li><span class="date">${a.date}</span><a class="title" href="${a.url}" target="_blank" rel="noopener">${a.title}</a></li>`
  )).join('');
}

const newsGrid = document.querySelector('#newsGrid');
if (newsGrid){
  newsGrid.innerHTML = NEWS.map(n => (
    `<a class="news-item" href="${n.url}" target="_blank" rel="noopener">
       <div class="meta">${n.date}</div>
       <div class="title"><strong>${n.title}</strong></div>
       <div class="muted">Подробнее →</div>
     </a>`
  )).join('');
}

// 5) Переключатель языка (заглушка под i18n)
document.querySelectorAll('.topbar__lang .lang').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.topbar__lang .lang').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    console.log('Язык:', btn.dataset.lang);
  });
});
