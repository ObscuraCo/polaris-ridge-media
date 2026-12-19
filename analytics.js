/* Google Analytics 4 readiness.
   Inert until a Measurement ID is added below, so nothing is collected or loaded today.
   To enable: set GA_MEASUREMENT_ID (format G-XXXXXXXXXX). Honors Do Not Track and Global Privacy Control. */
(function(){
  var GA_MEASUREMENT_ID = '';
  window.prTrack = function(name, params){ if(typeof window.gtag === 'function') window.gtag('event', name, params || {}); };
  if(!GA_MEASUREMENT_ID) return;
  if(navigator.doNotTrack === '1' || navigator.globalPrivacyControl === true) return;
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_MEASUREMENT_ID);
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function(){ window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', GA_MEASUREMENT_ID, { anonymize_ip: true });
})();
