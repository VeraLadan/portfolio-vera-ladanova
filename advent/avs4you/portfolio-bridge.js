/* Возврат из адвент-календаря AVS4YOU в портфолио.
   Кнопка «Вернуться к портфолио» (в футоре: .back-btn; если будет и в шапке: .header__back) ведёт на этот же адвент
   в портфолио (вкладка «Адвент-календари» → AVS4YOU). Клик перехватывается первым, чтобы другие скрипты его не отменили.
   Подключено в index.html после script.js. Если замените index.html — добавьте в конец body: <script src="portfolio-bridge.js"></script> */
(function () {
  var RETURN_URL = '../../index.html?type=advent&brand=avs4you#advent-avs';
  var SEL = '.back-btn, .header__back';
  [].forEach.call(document.querySelectorAll(SEL), function (a) { a.setAttribute('href', RETURN_URL); });
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest(SEL);
    if (!a) return;
    e.preventDefault(); e.stopPropagation();
    if (e.stopImmediatePropagation) e.stopImmediatePropagation();
    location.href = RETURN_URL;
  }, true);
})();
