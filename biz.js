(function(){
  // Tabs (industry examples)
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tablist [role="tab"]'));
  function select(tab, focus){
    tabs.forEach(function(t){
      var on = t === tab;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    if(focus) tab.focus();
    if(tab.scrollIntoView && window.matchMedia('(max-width:700px)').matches){
      var list = tab.parentNode;
      list.scrollTo({left: tab.offsetLeft - 16, behavior: 'smooth'});
    }
  }
  tabs.forEach(function(tab, i){
    tab.addEventListener('click', function(){ select(tab, false); });
    tab.addEventListener('keydown', function(e){
      var n = null;
      if(e.key === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
      else if(e.key === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
      else if(e.key === 'Home') n = tabs[0];
      else if(e.key === 'End') n = tabs[tabs.length - 1];
      if(n){ e.preventDefault(); select(n, true); }
    });
  });

  // Package details: open on desktop, collapsed on mobile
  var mq = window.matchMedia('(max-width:700px)');
  function sync(){
    document.querySelectorAll('.card-details, .exp-details').forEach(function(d){ d.open = !mq.matches; });
  }
  sync();
  if(mq.addEventListener) mq.addEventListener('change', sync); else if(mq.addListener) mq.addListener(sync);

  // Sticky mobile button: hide while the form is on screen
  var sticky = document.querySelector('[data-sticky]');
  var form = document.getElementById('consultation');
  if(sticky && form && 'IntersectionObserver' in window){
    new IntersectionObserver(function(entries){
      sticky.classList.toggle('is-hidden', entries[0].isIntersecting);
    }, {threshold: 0.05}).observe(form);
  }
})();
