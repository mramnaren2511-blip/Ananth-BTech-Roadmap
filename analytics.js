/* Ananth B.Tech Hub — Privacy-First Analytics (GoatCounter, Zero Cookies)
   To activate:
   1. Create a free account at https://www.goatcounter.com/ (e.g. ananthbtech.goatcounter.com).
   2. Set GOATCOUNTER_SITE below to your subdomain (e.g. 'ananthbtech').
   When empty, no network request is made (0 errors / 0 404s). Respects Do Not Track. */
(function () {
  const GOATCOUNTER_SITE = '';

  if (!GOATCOUNTER_SITE) return;
  if (location.protocol !== 'http:' && location.protocol !== 'https:') return;
  if (navigator.doNotTrack === '1' || window.doNotTrack === '1') return;

  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.setAttribute('data-goatcounter', 'https://' + GOATCOUNTER_SITE + '.goatcounter.com/count');
  document.head.appendChild(s);
})();
