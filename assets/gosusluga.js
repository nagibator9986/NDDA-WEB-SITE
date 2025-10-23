// мобильное меню
const toggle = document.querySelector('.nav__toggle');
const menu = document.querySelector('#mainmenu');
if (toggle && menu){
  toggle.addEventListener('click', ()=>{
    const open = menu.classList.toggle('show');
    toggle.setAttribute('aria-expanded', String(open));
  });
}

// вкладки ЛС/МИ
const tabs = document.querySelectorAll('.tab');
const panels = {
  ls: document.querySelector('#panel-ls'),
  mi: document.querySelector('#panel-mi'),
};

// включить секцию по хэшу (#mi или #ls)
function activate(by){
  tabs.forEach(b=>{
    const is = b.dataset.tab === by;
    b.classList.toggle('is-active', is);
    b.setAttribute('aria-selected', String(is));
  });
  Object.entries(panels).forEach(([k, el])=>{
    const on = k === by;
    el.toggleAttribute('hidden', !on);
    el.classList.toggle('is-active', on);
  });
  // прокрутка к началу раздела
  document.querySelector('#tabs')?.scrollIntoView({behavior:'smooth', block:'start'});
}
tabs.forEach(btn=>{
  btn.addEventListener('click', ()=> activate(btn.dataset.tab));
});

// автоактивация по хэшу
const hash = (location.hash || '').replace('#','');
if (hash === 'mi' || hash === 'ls'){ activate(hash); }

// переключатель языка (заглушка)
document.querySelectorAll('.topbar__lang .lang').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.topbar__lang .lang').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    console.log('Язык:', btn.dataset.lang);
  });
});
