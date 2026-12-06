/* ZiediOgre.lv — small site behaviours. No libraries. */
(function () {
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- sticky header border ---- */
  var header = document.getElementById('header');
  if (header) {
    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 8); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---- mobile menu ---- */
  var nav = document.getElementById('nav');
  var scrim = document.querySelector('.scrim');
  var openBtn = document.querySelector('[data-nav-open]');
  function setMenu(open) {
    if (!nav) return;
    nav.classList.toggle('is-open', open);
    if (scrim) scrim.classList.toggle('is-open', open);
    if (openBtn) openBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) { var first = nav.querySelector('a'); if (first) first.focus(); }
    else if (openBtn) openBtn.focus();
  }
  if (openBtn) openBtn.addEventListener('click', function () { setMenu(true); });
  document.querySelectorAll('[data-nav-close]').forEach(function (el) {
    el.addEventListener('click', function () { setMenu(false); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav && nav.classList.contains('is-open')) setMenu(false);
  });

  /* ---- cart (front-end placeholder until the shop backend exists) ---- */
  var countEl = document.querySelector('[data-cart-count]');
  var toast = document.querySelector('[data-toast]');
  var toastTimer;
  function readCart() { try { return JSON.parse(localStorage.getItem('zo-cart') || '[]'); } catch (e) { return []; } }
  function writeCart(items) { try { localStorage.setItem('zo-cart', JSON.stringify(items)); } catch (e) {} }
  function renderCount() {
    if (!countEl) return;
    var n = readCart().length;
    countEl.textContent = n;
    countEl.hidden = n === 0;
  }
  function showToast(text) {
    if (!toast) return;
    toast.textContent = text;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('is-visible'); }, 2600);
  }
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-add]');
    if (!btn) return;
    var items = readCart();
    items.push(btn.getAttribute('data-add'));
    writeCart(items);
    renderCount();
    var use = btn.querySelector('use');
    btn.classList.add('is-added');
    if (use) use.setAttribute('href', '#i-check');
    setTimeout(function () {
      btn.classList.remove('is-added');
      if (use) use.setAttribute('href', '#i-plus');
    }, 1600);
    showToast('Pievienots grozam: ' + btn.getAttribute('data-add'));
  });
  renderCount();

  /* ---- best-seller shelf: endless slow auto-scroll + arrows ---- */
  var shelf = document.getElementById('shelf');
  var shelfBtns = document.querySelectorAll('[data-shelf]');
  if (shelf) {
    var auto = !reduceMotion;
    var pausedUntil = 0, hovering = false, visible = true, half = 0;
    if (auto) {
      // duplicate the cards once so the row can loop without a visible jump
      Array.prototype.slice.call(shelf.children).forEach(function (li) {
        var c = li.cloneNode(true);
        c.setAttribute('aria-hidden', 'true');
        c.querySelectorAll('a, button').forEach(function (el) { el.setAttribute('tabindex', '-1'); });
        shelf.appendChild(c);
      });
      shelf.classList.add('is-auto');
      var measure = function () { half = shelf.scrollWidth / 2; };
      measure();
      window.addEventListener('resize', measure);
      var pause = function (ms) { pausedUntil = Date.now() + ms; };
      shelf.addEventListener('mouseenter', function () { hovering = true; });
      shelf.addEventListener('mouseleave', function () { hovering = false; });
      shelf.addEventListener('focusin', function () { pause(8000); });
      shelf.addEventListener('touchstart', function () { pause(6000); }, { passive: true });
      shelf.addEventListener('wheel', function () { pause(4000); }, { passive: true });
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }).observe(shelf);
      }
      var pos = shelf.scrollLeft, last = performance.now();
      var tick = function (t) {
        var dt = Math.min(64, t - last); last = t;
        if (visible && !hovering && !document.hidden && Date.now() > pausedUntil) {
          pos += dt * 0.035;                 // ~35 px per second
          if (half && pos >= half) pos -= half;
          shelf.scrollLeft = pos;
        } else {
          pos = shelf.scrollLeft;            // follow manual scrolling
          if (half && pos >= half) { pos -= half; shelf.scrollLeft = pos; }
        }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
    shelfBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        var card = shelf.querySelector('li');
        var step = card ? card.getBoundingClientRect().width + 28 : 320;
        if (auto) pausedUntil = Date.now() + 5000;
        shelf.scrollBy({ left: +b.getAttribute('data-shelf') * step * 2, behavior: reduceMotion ? 'auto' : 'smooth' });
      });
    });
    if (!auto) {
      var updateShelf = function () {
        var max = shelf.scrollWidth - shelf.clientWidth - 2;
        shelfBtns.forEach(function (b) {
          var dir = +b.getAttribute('data-shelf');
          b.disabled = dir < 0 ? shelf.scrollLeft <= 2 : shelf.scrollLeft >= max;
        });
      };
      shelf.addEventListener('scroll', updateShelf, { passive: true });
      updateShelf();
    }
  }

  /* ---- category list: photo preview follows the cursor (mouse only) ---- */
  var preview = document.querySelector('.cat-preview');
  if (preview && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    var pimg = preview.querySelector('img');
    var x = 0, y = 0, tx = 0, ty = 0, raf = null;
    var loop = function () {
      x += (tx - x) * 0.18; y += (ty - y) * 0.18;
      preview.style.left = x + 'px'; preview.style.top = y + 'px';
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.5 ? requestAnimationFrame(loop) : null;
    };
    document.querySelectorAll('[data-preview]').forEach(function (row) {
      row.addEventListener('mouseenter', function (e) {
        pimg.src = row.getAttribute('data-preview');
        x = tx = e.clientX + 170; y = ty = e.clientY;
        preview.classList.add('is-on');
      });
      row.addEventListener('mousemove', function (e) {
        tx = e.clientX + 170; ty = e.clientY;
        if (!raf) raf = requestAnimationFrame(loop);
      });
      row.addEventListener('mouseleave', function () { preview.classList.remove('is-on'); });
    });
  }

  /* ---- "open now" for salons (Latvian time) ---- */
  function rigaNow() {
    var parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Riga', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
    var get = function (t) { return (parts.find(function (p) { return p.type === t; }) || {}).value; };
    var day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
    return { day: day, mins: parseInt(get('hour'), 10) % 24 * 60 + parseInt(get('minute'), 10) };
  }
  function toMins(s) { var p = s.split(':'); return +p[0] * 60 + +p[1]; }
  var now = rigaNow();
  document.querySelectorAll('[data-hours]').forEach(function (el) {
    // format: "1-5 08:00-19:00|6 09:00-16:00|0 09:00-15:00"  (0 = Sunday)
    var open = false, closesAt = '';
    el.getAttribute('data-hours').split('|').forEach(function (rule) {
      var bits = rule.trim().split(' ');
      var days = bits[0].split('-').map(Number);
      var from = days[0], to = days.length > 1 ? days[1] : days[0];
      var t = bits[1].split('-');
      if (now.day >= from && now.day <= to && now.mins >= toMins(t[0]) && now.mins < toMins(t[1])) { open = true; closesAt = t[1]; }
    });
    el.classList.toggle('is-open', open);
    el.textContent = open ? 'Atvērts līdz ' + closesAt.replace(/^0/, '') : 'Pašlaik slēgts';
  });

  /* ---- footer year ---- */
  var y2 = document.querySelector('[data-year]');
  if (y2) y2.textContent = new Date().getFullYear();

  /* ---- reveal on scroll ---- */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
    // safety net: never leave content hidden if the observer misbehaves
    setTimeout(function () { items.forEach(function (el) { if (el.getBoundingClientRect().top < window.innerHeight * 1.5) el.classList.add('is-in'); }); }, 2500);
  } else {
    items.forEach(function (el) { el.classList.add('is-in'); });
  }
})();
