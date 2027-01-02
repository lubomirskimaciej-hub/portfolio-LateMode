// Late Mode — portfolio: karuzela (strzałki + przeciąganie myszą)
(() => {
  const track = document.querySelector('[data-carousel]');
  if (!track) return;
  const arrows = document.querySelectorAll('.works__arrows .arrow');

  const step = () => {
    const card = track.querySelector('.card');
    const gap = parseFloat(getComputedStyle(track).columnGap) || 16;
    return card ? card.getBoundingClientRect().width + gap : 333;
  };

  const update = () => {
    const max = track.scrollWidth - track.clientWidth - 2;
    arrows[0].disabled = track.scrollLeft <= 2;
    arrows[1].disabled = track.scrollLeft >= max;
  };

  arrows.forEach(btn => btn.addEventListener('click', () => {
    track.scrollBy({ left: Number(btn.dataset.dir) * step(), behavior: 'smooth' });
  }));
  track.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();

  // przeciąganie myszą (dotyk i gładzik działają natywnie)
  let down = false, moved = false, startX = 0, startLeft = 0;
  track.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    down = true; moved = false; startX = e.clientX; startLeft = track.scrollLeft;
  });
  window.addEventListener('pointermove', e => {
    if (!down) return;
    const dx = e.clientX - startX;
    if (!moved && Math.abs(dx) > 5) { moved = true; track.classList.add('dragging'); }
    if (moved) track.scrollLeft = startLeft - dx;
  });
  window.addEventListener('pointerup', () => {
    if (!down) return;
    down = false;
    if (moved) {
      track.classList.remove('dragging');
      // dociągnij do najbliższej karty
      const s = step();
      track.scrollTo({ left: Math.round(track.scrollLeft / s) * s, behavior: 'smooth' });
    }
  });
  // nie traktuj przeciągnięcia jako kliknięcia w kartę
  track.addEventListener('click', e => { if (moved) { e.preventDefault(); moved = false; } }, true);
})();

// Podgląd zdjęć — kliknij pracę, żeby ją powiększyć
(() => {
  const box = document.getElementById('lightbox');
  if (!box) return;
  const big = box.querySelector('img');
  let lastFocus = null;

  const open = (img) => {
    lastFocus = document.activeElement;
    big.src = img.currentSrc || img.src;
    big.alt = img.alt;
    box.hidden = false;
    requestAnimationFrame(() => box.classList.add('open'));
    document.body.style.overflow = 'hidden';
    box.querySelector('.lightbox__close').focus({ preventScroll: true });
  };
  const close = () => {
    box.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => { box.hidden = true; big.removeAttribute('src'); }, 200);
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  };

  document.querySelectorAll('.gallery img, .cover img, .about__fig img').forEach(img => {
    img.tabIndex = 0;
    img.addEventListener('click', () => open(img));
    img.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(img); } });
  });
  box.addEventListener('click', close);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !box.hidden) close(); });
})();

// Skrót projektu: „Zobacz całość” odsłania resztę prac w pierwotnej kolejności
(() => {
  document.querySelectorAll('.gallery__more button').forEach(btn => {
    const gallery = btn.closest('.gallery');
    btn.addEventListener('click', () => {
      const open = gallery.classList.toggle('gallery--short') === false;
      btn.textContent = open ? btn.dataset.less : btn.dataset.more;
      btn.setAttribute('aria-expanded', open);
      // po rozwinięciu czytamy od początku, po zwinięciu zostajemy przy przycisku
      (open ? gallery : btn).scrollIntoView({ block: open ? 'start' : 'center', behavior: 'instant' });
    });
  });
})();

// Więcej prac: link do projektu (np. #polsup) od razu go otwiera
(() => {
  const openHash = () => {
    const el = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    if (el && el.matches('details')) { el.open = true; el.scrollIntoView({ behavior: 'instant' }); }
  };
  window.addEventListener('hashchange', openHash);
  openHash();
})();

// Wszystkie prace: karuzela pięciu projektów zamienia się w siatkę wszystkich
(() => {
  document.querySelectorAll('.works__all').forEach(btn => {
    const works = btn.closest('.works');
    btn.addEventListener('click', () => {
      const all = works.classList.toggle('works--all');
      works.querySelector('.w-sel').hidden = all;
      works.querySelector('.w-all').hidden = !all;
      btn.textContent = all ? btn.dataset.less : btn.dataset.more;
      btn.setAttribute('aria-expanded', all);
      works.querySelector('.carousel').scrollLeft = 0;
      works.scrollIntoView({ behavior: 'instant' });
      window.dispatchEvent(new Event('resize'));
    });
    works.querySelectorAll('.card--extra').forEach(card => card.addEventListener('click', () => {
      const el = document.getElementById(card.hash.slice(1));
      if (el) el.open = true;
    }));
  });
})();

// Film w galerii — gra bez dźwięku, gdy jest na ekranie
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-film]').forEach(v => {
    const wrap = v.parentElement, btn = wrap.querySelector('.film__btn');
    let stopped = still;                       // zatrzymany ręcznie albo ograniczony ruch
    const sync = () => {
      wrap.classList.toggle('playing', !v.paused);
      btn.setAttribute('aria-label', v.paused ? btn.dataset.play : btn.dataset.pause);
    };
    const play = () => { const p = v.play(); if (p) p.catch(() => {}); };
    const toggle = () => { stopped = !v.paused; if (stopped) v.pause(); else play(); };
    v.addEventListener('play', sync);
    v.addEventListener('pause', sync);
    v.addEventListener('click', toggle);
    btn.addEventListener('click', toggle);
    if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) v.pause(); else if (!stopped) play();
    }, { threshold: .35 }).observe(v);
  });
})();

// Język: bramka wyboru (pierwsza wizyta) + przełącznik PL / EN w nawigacji
(() => {
  const root = document.documentElement;
  const KEY = 'lm-lang';
  const save = (l) => { try { localStorage.setItem(KEY, l); } catch (e) {} };

  // linki przełącznika zapamiętują wybór
  document.querySelectorAll('[data-lang]').forEach(a => {
    a.addEventListener('click', e => {
      save(a.dataset.lang);
      if (a.dataset.lang !== root.lang && window.lmHash && location.hash) {
        e.preventDefault();
        location.href = a.getAttribute('href') + lmHash(a.dataset.lang);
      }
    });
  });

  const gate = document.getElementById('langgate');
  if (!gate || !root.classList.contains('lang-gate')) return;
  gate.focus({ preventScroll: true });

  const pick = (lang, href) => {
    save(lang);
    if (lang === root.lang) {
      gate.classList.add('out');
      setTimeout(() => { root.classList.remove('lang-gate'); gate.remove(); }, 350);
    } else {
      location.href = href + (window.lmHash ? lmHash(lang) : '');
    }
  };
  gate.querySelectorAll('button').forEach(b => b.addEventListener('click', () => pick(b.dataset.pick, b.dataset.href)));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && document.getElementById('langgate')) pick(root.lang, '');
  });
})();
