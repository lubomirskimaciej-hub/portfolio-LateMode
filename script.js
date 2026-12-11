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
