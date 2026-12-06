const cards = document.querySelectorAll('.project-card[data-video]');
const dialog = document.getElementById('video-dialog');
const dialogVideo = dialog.querySelector('video');
const dialogTitle = document.getElementById('video-dialog-title');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const dot = document.querySelector('.cursor-dot');
  const outline = document.querySelector('.cursor-outline');
  let targetX = 0, targetY = 0, outlineX = 0, outlineY = 0;
  let started = false, frame = null;

  function animateCursor() {
    const follow = reducedMotion.matches ? 1 : 0.2;
    outlineX += (targetX - outlineX) * follow;
    outlineY += (targetY - outlineY) * follow;
    outline.style.left = `${outlineX}px`;
    outline.style.top = `${outlineY}px`;
    frame = Math.abs(targetX - outlineX) + Math.abs(targetY - outlineY) > 0.2
      ? requestAnimationFrame(animateCursor) : null;
  }

  window.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;
    targetX = event.clientX;
    targetY = event.clientY;
    if (!started) {
      outlineX = targetX;
      outlineY = targetY;
      started = true;
    }
    dot.style.left = `${targetX}px`;
    dot.style.top = `${targetY}px`;
    document.body.classList.add('custom-cursor', 'cursor-visible');
    outline.classList.toggle('is-interactive',
      event.target instanceof Element && !!event.target.closest('a, button, summary, [role="button"]'));
    if (frame === null) frame = requestAnimationFrame(animateCursor);
  }, { passive: true });

  window.addEventListener('mouseout', event => {
    if (!event.relatedTarget) document.body.classList.remove('custom-cursor', 'cursor-visible');
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) document.body.classList.remove('custom-cursor', 'cursor-visible');
  });
}

for (const card of cards) {
  const preview = card.querySelector('video');
  card.addEventListener('mouseenter', () => {
    if (reducedMotion.matches) return;
    preview.currentTime = 0;
    preview.play().catch(() => {});
  });
  card.addEventListener('mouseleave', () => {
    preview.pause();
    preview.load(); // Reset the media element so its poster appears again.
  });
  card.querySelector('.watch-button').addEventListener('click', () => {
    preview.pause();
    dialogTitle.textContent = card.dataset.title;
    dialogVideo.innerHTML = '';
    const source = document.createElement('source');
    source.src = card.dataset.video;
    source.type = card.dataset.type;
    dialogVideo.append(source);
    dialogVideo.load();
    dialog.showModal();
    dialogVideo.play().catch(() => {});
  });
}

function closeVideo() {
  dialogVideo.pause();
  dialog.close();
  dialogVideo.removeAttribute('src');
  dialogVideo.innerHTML = '';
  dialogVideo.load();
}
document.getElementById('close-video').addEventListener('click', closeVideo);
dialog.addEventListener('click', event => {
  if (event.target === dialog) closeVideo();
});
dialog.addEventListener('close', () => {
  dialogVideo.pause();
});

