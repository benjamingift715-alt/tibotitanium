const video = document.querySelector('#product-video');
const overlay = document.querySelector('.play-overlay');
if (video && overlay) {
  overlay.addEventListener('click', () => {
    video.play().then(() => { overlay.hidden = true; }).catch(() => { overlay.hidden = true; video.focus(); });
  });
  video.addEventListener('play', () => { overlay.hidden = true; });
  video.addEventListener('ended', () => { overlay.hidden = false; });
}
