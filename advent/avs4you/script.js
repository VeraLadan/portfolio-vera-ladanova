(function () {
  /* Подгонка всего макета (1940px) под ширину экрана */
  var DESIGN_WIDTH = 1940;
  var stageWrap = document.getElementById('stageWrap');
  var stage = document.getElementById('stage');
  function fit() {
    var s = stageWrap.clientWidth / DESIGN_WIDTH;
    stage.style.transform = 'scale(' + s + ')';
    stageWrap.style.height = (stage.offsetHeight * s) + 'px';
  }
  fit();
  window.addEventListener('resize', fit);
  window.addEventListener('load', fit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);

  var pad = function (n) { return String(n).padStart(2, '0'); };
  var grid = document.getElementById('grid');
  var cells = Array.prototype.slice.call(grid.querySelectorAll('.day'));
  var popup = document.getElementById('popup');
  var popupImg = document.getElementById('popupImg');
  var popupFallback = document.getElementById('popupFallback');
  var closeBtn = document.getElementById('popupClose');
  var lastCell = null;
  var POPUP_EXTS = ['png', 'jpg', 'jpeg', 'webp', 'gif'];

  cells.forEach(function (cell) {
    var n = pad(cell.dataset.day);

    /* Гиф всегда играет (в покое затемнена через CSS) */
    var gif = cell.querySelector('.day__gif');
    gif.onerror = function () { gif.remove(); };
    gif.src = 'assets/gifs/day-' + n + '.gif';

    cell.addEventListener('click', function (e) {
      e.stopPropagation();
      cell.classList.remove('is-glow');
      void cell.offsetWidth;
      cell.classList.add('is-glow');
      openPopup(cell);
    });
    cell.addEventListener('animationend', function () {
      cell.classList.remove('is-glow');
    });
  });

  function openPopup(cell) {
    lastCell = cell;
    var n = pad(cell.dataset.day);
    popupFallback.textContent =
      'Day ' + cell.dataset.day + ' — add your image: assets/popups/popup-' + n + '.png (504×504)';
    popupImg.classList.remove('is-loaded');
    var i = 0;
    popupImg.onload = function () { popupImg.classList.add('is-loaded'); };
    popupImg.onerror = tryNext;
    function tryNext() {
      if (i >= POPUP_EXTS.length) return;
      popupImg.src = 'assets/popups/popup-' + n + '.' + POPUP_EXTS[i++];
    }
    tryNext();

    grid.classList.add('has-popup');
    popup.classList.add('is-open');
    popup.setAttribute('aria-hidden', 'false');
    closeBtn.focus({ preventScroll: true });
  }

  function closePopup() {
    if (!popup.classList.contains('is-open')) return;
    popup.classList.remove('is-open');
    popup.setAttribute('aria-hidden', 'true');
    grid.classList.remove('has-popup');
    if (lastCell) lastCell.blur();
  }

  closeBtn.addEventListener('click', function (e) { e.stopPropagation(); closePopup(); });
  document.addEventListener('click', function (e) {
    if (popup.classList.contains('is-open') && !popup.contains(e.target)) closePopup();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closePopup();
  });
})();
