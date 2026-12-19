/* Google Analytics 4 (property: Polaris Ridge Media Website).
   MASTER SWITCH: ANALYTICS_ENABLED is false, so nothing loads or is sent anywhere until the owner approves
   the privacy configuration and flips it to true in the same deploy as the updated privacy policy.
   When enabled, GA4 loads ONLY on the production host below (never localhost or *.vercel.app previews),
   only once per page, and never when Do Not Track or Global Privacy Control is on. */
(function(){
  var ANALYTICS_ENABLED = false;
  var GA_MEASUREMENT_ID = 'G-981XNFBL3X';
  var PRODUCTION_HOSTS = ['www.polarisridgemedia.com'];

  function allowed(){
    if(!ANALYTICS_ENABLED || !GA_MEASUREMENT_ID) return false;
    if(PRODUCTION_HOSTS.indexOf(location.hostname) === -1) return false;
    if(navigator.doNotTrack === '1' || window.doNotTrack === '1' || navigator.msDoNotTrack === '1') return false;
    if(navigator.globalPrivacyControl === true) return false;
    return true;
  }

  var on = allowed();
  var SAFE = /^[A-Za-z0-9 &,.:'\/+\-()$]*$/;           /* allows only option-label characters (no @, no free text), so typed personal data cannot be sent */
  function clean(v){ v = String(v == null ? '' : v).slice(0, 100); return SAFE.test(v) ? v : ''; }

  /* Public helper used by the forms. A no-op unless tracking is active. Parameters carry no personal data. */
  window.prTrack = function(name, params){
    if(!on || typeof window.gtag !== 'function') return;
    var out = {};
    for(var k in (params || {})){ if(Object.prototype.hasOwnProperty.call(params,k)) out[k] = clean(params[k]); }
    try { window.gtag('event', name, out); } catch(e) {}
  };

  if(!on || window.__prGaLoaded) return;      /* guards duplicate loads / duplicate page views */
  window.__prGaLoaded = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function(){ window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', GA_MEASUREMENT_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  });                                          /* config sends the single automatic page_view */

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_MEASUREMENT_ID);
  document.head.appendChild(s);
})();
