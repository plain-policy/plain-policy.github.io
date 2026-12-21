(function () {
  var d = document;
  /* mobile menu */
  var m = d.querySelector('.menu'), n = d.getElementById('nav');
  function closeNav() { if (n) { n.classList.remove('open'); } if (m) { m.setAttribute('aria-expanded', 'false'); } }
  if (m && n) {
    m.addEventListener('click', function () { var o = n.classList.toggle('open'); m.setAttribute('aria-expanded', o ? 'true' : 'false'); });
    n.addEventListener('click', function (e) { var t = e.target; while (t && t !== n) { if (t.tagName === 'A') { closeNav(); return; } t = t.parentNode; } });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeNav(); });
  }
  /* reading progress bar + header shadow */
  var bar = d.querySelector('.progress span'), top = d.querySelector('.top'), tick = false;
  function upd() {
    tick = false;
    var h = d.documentElement, s = h.scrollTop || d.body.scrollTop, t = h.scrollHeight - h.clientHeight;
    if (bar) bar.style.width = (t > 0 ? Math.min(100, s / t * 100) : 0) + '%';
    if (top) { if (s > 8) top.classList.add('stuck'); else top.classList.remove('stuck'); }
  }
  window.addEventListener('scroll', function () { if (!tick) { tick = true; (window.requestAnimationFrame || setTimeout)(upd); } }, { passive: true });
  upd();
  /* gentle reveal for cards */
  var rv = [].slice.call(d.querySelectorAll('.rv'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -5% 0px' });
    rv.forEach(function (el, i) { el.style.transitionDelay = ((i % 3) * 70) + 'ms'; io.observe(el); });
  } else { rv.forEach(function (el) { el.classList.add('in'); }); }
  /* later pages of a multi-page guide: compact header so the text starts higher */
  if (/-p\d+\.html$/.test(location.pathname)) { var ph = d.querySelector('.phero'); if (ph) ph.classList.add('mini'); }
  /* floating "next page" button: multi-page guides get a button that is always in reach (last page -> next guide) */
  var art = d.querySelector('article.art'), nx = null, lab = 'Next page';
  if (art) {
    var dn = art.querySelector('a[data-next]');
    if (dn) { nx = dn; lab = dn.getAttribute('data-next'); }
    else if (/\/articles\//.test(location.pathname)) {
      [].forEach.call(art.querySelectorAll('a.cta'), function (a) { var s = a.querySelector('strong'); if (!nx && s && /^Next page/.test(s.textContent)) nx = a; });
      if (!nx) { nx = art.querySelector('.grid a.card'); lab = 'Next guide'; }
    }
    if (nx) { var np = d.createElement('a'); np.className = 'nextpill'; np.href = nx.getAttribute('href'); np.innerHTML = lab + ' <b>&rarr;</b>'; d.body.appendChild(np); }
  }
  /* close button of the mobile ad (the button is added by assets/ads.js) */
  var x = d.querySelector('.anchor .x');
  if (x) x.addEventListener('click', function () { var a = d.querySelector('.anchor'); if (a) a.style.display = 'none'; });
})();
