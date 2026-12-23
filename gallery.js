const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
for (const gallery of document.querySelectorAll('.gallery')) {
  const rail = gallery.querySelector('.rail');
  const slides = Array.from(rail.querySelectorAll('.slide'));
  const output = gallery.querySelector('output');
  const previous = gallery.querySelector('[data-action="prev"]');
  const next = gallery.querySelector('[data-action="next"]');
  const current = () => {
    const left = rail.scrollLeft;
    return slides.reduce((best, slide, index) =>
      Math.abs(slide.offsetLeft - slides[0].offsetLeft - left) <
      Math.abs(slides[best].offsetLeft - slides[0].offsetLeft - left) ? index : best, 0);
  };
  function update() {
    const index = current();
    output.value = `${index + 1} / ${slides.length}`;
    previous.disabled = index === 0;
    next.disabled = index === slides.length - 1;
  }
  function move(delta) {
    const index = Math.max(0, Math.min(slides.length - 1, current() + delta));
    rail.scrollTo({left: slides[index].offsetLeft - slides[0].offsetLeft,
                   behavior: reducedMotion.matches ? 'instant' : 'smooth'});
  }
  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  rail.addEventListener('scroll', update, {passive: true});
  rail.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    }
  });
  update();
}
