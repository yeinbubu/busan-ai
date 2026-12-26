{
  // 휴대폰 메뉴 열고 닫기
  const menu = document.getElementById('menu'), nav = document.getElementById('nav');
  const set = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); menu.textContent = open ? '닫기' : '메뉴'; };
  menu.onclick = () => set(!nav.classList.contains('open'));
  nav.onclick = e => { if (e.target.closest('a')) set(false); };
  addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
  // 오늘 요일 표시 (한국 시간 기준, 공휴일은 구분하지 않음)
  const day = new Date(Date.now() + 9 * 3600e3).getUTCDay();
  document.querySelectorAll('tr[data-d]').forEach(r => r.classList.toggle('today', r.dataset.d.split(' ').includes(String(day))));
}
