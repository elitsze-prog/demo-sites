/* Полночь — маленький скрипт: пауза у клипа на первом экране */
(function () {
  var video = document.querySelector('.hero__video');
  var toggle = document.querySelector('.hero__video-toggle');
  if (!video || !toggle) return;

  function label(paused) {
    toggle.textContent = paused ? 'Играть' : 'Пауза';
    toggle.setAttribute('aria-pressed', paused ? 'true' : 'false');
  }

  toggle.hidden = false;

  toggle.addEventListener('click', function () {
    if (video.paused) {
      var started = video.play();
      if (started && started.catch) {
        started.catch(function () { label(true); });
      }
    } else {
      video.pause();
      label(true);
    }
  });

  video.addEventListener('play', function () { label(false); });
  video.addEventListener('pause', function () { label(true); });

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    video.pause();
  }

  label(video.paused);
})();
