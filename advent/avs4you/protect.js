/* Защита картинок и гифок: блокирует правый клик, перетаскивание и «Сохранить как…».
   Полной защиты в браузере не бывает (F12 / скриншот), но обычному посетителю скопировать сложно. */
(function () {
  function stop(e) { e.preventDefault(); }

  document.addEventListener('contextmenu', stop);          // правый клик / долгое нажатие
  document.addEventListener('dragstart', stop);            // перетаскивание картинки
  document.addEventListener('selectstart', stop);          // выделение
  document.addEventListener('copy', stop);

  document.addEventListener('keydown', function (e) {
    var k = (e.key || '').toLowerCase();
    var ctrl = e.ctrlKey || e.metaKey;
    if (ctrl && (k === 's' || k === 'u' || k === 'p')) stop(e);              // сохранить, исходник, печать
    if (k === 'f12' || (ctrl && e.shiftKey && (k === 'i' || k === 'j' || k === 'c'))) stop(e); // DevTools
  });

  // на все картинки, в том числе созданные позже скриптом
  function lock(img) { img.setAttribute('draggable', 'false'); }
  [].forEach.call(document.images, lock);
  new MutationObserver(function (list) {
    list.forEach(function (m) {
      [].forEach.call(m.addedNodes, function (n) {
        if (n.tagName === 'IMG') lock(n);
        else if (n.querySelectorAll) [].forEach.call(n.querySelectorAll('img'), lock);
      });
    });
  }).observe(document.documentElement, { childList: true, subtree: true });
})();
