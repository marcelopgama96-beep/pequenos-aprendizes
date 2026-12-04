(() => {
  const track = document.getElementById('activity-track');
  if (!track) return;
  const slides = Array.from(track.children);
  const previous = document.getElementById('activity-prev');
  const next = document.getElementById('activity-next');
  const count = document.getElementById('activity-count');
  const current = () => Math.max(0, Math.min(slides.length - 1, Math.round(track.scrollLeft / (track.clientWidth || 1))));
  const update = () => {
    const index = current();
    previous.disabled = index === 0;
    next.disabled = index === slides.length - 1;
    count.textContent = (index + 1) + ' de ' + slides.length;
  };
  const move = (direction) => {
    const index = Math.max(0, Math.min(slides.length - 1, current() + direction));
    track.scrollTo({ left: index * track.clientWidth, behavior: 'instant' });
    update();
  };
  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  track.addEventListener('scroll', update, { passive: true });
  track.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      move(event.key === 'ArrowRight' ? 1 : -1);
    }
  });
  window.addEventListener('resize', update);
  document.querySelector('.gallery-controls').hidden = false;
  update();
})();
