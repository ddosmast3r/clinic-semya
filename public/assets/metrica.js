const counterId = Number(document.currentScript.dataset.counterId);

(function (window, document, scriptSource, counterUrl, callbackName) {
  window[callbackName] = window[callbackName] || function () {
    (window[callbackName].a = window[callbackName].a || []).push(arguments);
  };
  window[callbackName].l = 1 * new Date();
  const firstScript = document.getElementsByTagName(scriptSource)[0];
  const counterScript = document.createElement(scriptSource);
  counterScript.async = 1;
  counterScript.src = counterUrl;
  firstScript.parentNode.insertBefore(counterScript, firstScript);
})(window, document, 'script', 'https://mc.yandex.ru/metrika/tag.js', 'ym');

ym(counterId, 'init', {
  ssr: true,
  clickmap: true,
  ecommerce: 'dataLayer',
  referrer: document.referrer,
  url: location.href,
  trackLinks: true,
  accurateTrackBounce: true,
});
