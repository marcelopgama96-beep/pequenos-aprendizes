(() => {
  const track = document.getElementById('activity-track');
  if (!track) return;
  const slides = Array.from(track.children);
  const previous = document.getElementById('activity-prev');
  const next = document.getElementById('activity-next');
  const count = document.getElementById('activity-count');
  const maximum = () => Math.max(0, track.scrollWidth - track.clientWidth);
  const step = () => slides.length > 1 ? slides[1].offsetLeft - slides[0].offsetLeft : track.clientWidth;
  const update = () => {
    const spacing = step() || 1;
    const first = Math.min(slides.length, Math.floor((track.scrollLeft + 2) / spacing) + 1);
    const last = Math.min(slides.length, Math.ceil((track.scrollLeft + track.clientWidth - 24) / spacing));
    previous.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= maximum() - 2;
    count.textContent = (first === last ? first : first + '–' + last) + ' de ' + slides.length;
  };
  const move = direction => {
    track.scrollTo({left: Math.max(0, Math.min(maximum(), track.scrollLeft + direction * step())), behavior: 'instant'});
    update();
  };
  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  track.addEventListener('scroll', update, { passive: true });
  track.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      move(event.key === 'ArrowRight' ? 1 : -1);
    }
  });
  window.addEventListener('resize', update);
  document.querySelector('.gallery-controls').hidden = false;
  update();
})();
