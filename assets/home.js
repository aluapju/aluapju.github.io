(() => {
  const zone = 'Asia/Taipei';
  const target = new Date('2027-01-01T00:00:00+08:00').getTime();
  const launch = new Date('2027-02-10T00:00:00+08:00').getTime();
  const $ = id => document.getElementById(id);
  const parts = new Intl.DateTimeFormat('en-CA',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
  const datePart = type => parts.find(part => part.type === type)?.value || '00';
  const localDate = Number(datePart('year') + datePart('month') + datePart('day'));

  const title = $('stage-title');
  const kicker = $('stage-kicker');
  const description = $('stage-description');
  const countdown = $('countdown-wrap');
  const orbital = $('orbital-scene');
  const reveal = $('anniversary-reveal');

  if (localDate >= 20270210) {
    kicker.textContent = 'THE NEXT CHAPTER';
    title.innerHTML = '新篇章，正式開始<span class="title-period">。</span>';
    description.textContent = '歡迎來到全新的 AluaPJUnder™。';
    countdown.hidden = true;
    orbital.style.opacity = '0';
    reveal.classList.add('is-active');
    reveal.setAttribute('aria-hidden','false');
    window.setTimeout(() => reveal.classList.remove('is-active'), 2200);
  } else if (localDate >= 20270101) {
    kicker.textContent = 'OUR JOURNEY BEGINS SOON';
    title.textContent = '我們即將出發！';
    description.textContent = '下一段旅程，正在地平線另一端等待。';
    countdown.hidden = true;
  } else if (localDate === 20261231) {
    kicker.textContent = 'ONE MORE DAY';
    title.textContent = '我們......要出發了嗎？';
    description.textContent = '新的一年，即將帶來新的可能。';
  } else {
    kicker.textContent = 'A NEW CHAPTER IS LOADING';
    title.innerHTML = '我們正在繼續努力<span class="title-period">。</span>';
    description.textContent = '每一個想法，都讓下一個版本更接近完整。';
  }

  function updateCountdown() {
    if (localDate >= 20270101) return;
    const remaining = Math.max(0,target-Date.now());
    const values = {
      days: Math.floor(remaining/86400000),
      hours: Math.floor(remaining%86400000/3600000),
      minutes: Math.floor(remaining%3600000/60000),
      seconds: Math.floor(remaining%60000/1000)
    };
    Object.entries(values).forEach(([id,value]) => { if ($(id)) $(id).textContent = String(value).padStart(2,'0'); });
  }
  updateCountdown();
  window.setInterval(updateCountdown,1000);

  const menuButton = document.querySelector('.menu-toggle');
  const nav = $('primary-nav');
  menuButton?.addEventListener('click',() => {
    const open = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded',String(!open));
    nav.classList.toggle('is-open',!open);
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click',() => {
    nav.classList.remove('is-open');
    menuButton?.setAttribute('aria-expanded','false');
  }));

  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      const progress = Math.min(window.scrollY/900,1);
      if (orbital && localDate >= 20270101 && localDate < 20270210) {
        orbital.style.transform = `translateY(${-48 + progress*8}%) rotate(${progress*22}deg) scale(${1+progress*.28})`;
      }
      ticking = false;
    });
  }
  window.addEventListener('scroll',onScroll,{passive:true});
})();