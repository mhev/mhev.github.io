// Demos start only on request, including for touch and reduced-motion users.
document.querySelectorAll('.app-media video').forEach(video => {
  const media = video.closest('.app-media');
  const name = video.closest('.app-card').querySelector('.app-title').textContent;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'demo-toggle';
  button.textContent = '▶ Play demo';
  button.setAttribute('aria-label', `Play ${name} demo`);
  button.setAttribute('aria-pressed', 'false');
  media.append(button);

  const reset = () => {
    media.classList.remove('is-playing');
    button.textContent = '▶ Play demo';
    button.setAttribute('aria-label', `Play ${name} demo`);
    button.setAttribute('aria-pressed', 'false');
  };
  video.addEventListener('pause', reset);
  video.addEventListener('error', () => {
    reset();
    button.textContent = 'Demo unavailable';
    button.setAttribute('aria-label', `${name} demo unavailable`);
    button.disabled = true;
  });
  button.addEventListener('click', async () => {
    if (!video.paused) {
      video.pause();
      return;
    }
    document.querySelectorAll('.app-media video').forEach(other => {
      if (other !== video) other.pause();
    });
    try {
      await video.play();
      media.classList.add('is-playing');
      button.textContent = 'Ⅱ Pause demo';
      button.setAttribute('aria-label', `Pause ${name} demo`);
      button.setAttribute('aria-pressed', 'true');
    } catch {
      reset();
    }
  });
});
