/* Keep the site header independent of the Google translation toolbar. */
(function () {
  'use strict';
  var css = [
    'html{--fc-translate-offset:0px!important;top:0!important}',
    'html body{top:0!important}',
    'iframe.goog-te-banner-frame,iframe.VIpgJd-ZVi9od-ORHb-OEVmcd,iframe[src*="translate.google"][src*="banner"],body>.skiptranslate:has(>iframe.goog-te-banner-frame),body>.skiptranslate:has(>iframe.VIpgJd-ZVi9od-ORHb-OEVmcd){display:none!important}'
  ].join('\n');
  var style = document.createElement('style');
  style.id = 'fc-translation-layout';
  style.textContent = css;
  (document.head || document.documentElement).appendChild(style);
  function resetOffset() {
    [document.documentElement, document.body].forEach(function (el) {
      if (!el) return;
      if (el.style.getPropertyValue('top') !== '0px' ||
          el.style.getPropertyPriority('top') !== 'important') {
        el.style.setProperty('top', '0px', 'important');
      }
    });
  }
  function start() {
    resetOffset();
    var observer = new MutationObserver(resetOffset);
    [document.documentElement, document.body].forEach(function (el) {
      if (el) observer.observe(el, {attributes:true, attributeFilter:['style']});
    });
  }
  if (document.body) start();
  else document.addEventListener('DOMContentLoaded', start, {once:true});
})();
