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

  // Sticky mobile button: hidden while the hero request button or the form is on screen,
  // and while it would sit on top of any other button.
  var sticky = document.querySelector('[data-sticky]');
  if(sticky){
    var heroBtn = document.querySelector('.biz-hero .button-light');
    var formSec = document.getElementById('consultation');
    var ticking = false;
    function overlaps(a, b, pad){
      return a.top < b.bottom + pad && a.bottom > b.top - pad && a.left < b.right && a.right > b.left;
    }
    function inView(el){
      var r = el.getBoundingClientRect();
      return r.bottom > 0 && r.top < window.innerHeight;
    }
    function update(){
      ticking = false;
      var hide = false;
      if(!window.matchMedia('(max-width:700px)').matches){ sticky.classList.add('is-hidden'); return; }
      if(heroBtn && heroBtn.getBoundingClientRect().bottom > 0) hide = true; // not shown until the hero request button has scrolled past
      if(formSec && inView(formSec)) hide = true;
      if(!hide){
        var s = sticky.getBoundingClientRect();
        var others = document.querySelectorAll('main a.button, main button, main summary');
        for(var i = 0; i < others.length; i++){
          var r = others[i].getBoundingClientRect();
          if(r.width && overlaps(s, r, 10) && others[i].closest('.tablist') === null){ hide = true; break; }
        }
      }
      sticky.classList.toggle('is-hidden', hide);
    }
    function req(){ if(!ticking){ ticking = true; requestAnimationFrame(update); } }
    window.addEventListener('scroll', req, {passive:true});
    window.addEventListener('resize', req);
    document.addEventListener('toggle', req, true);
    update();
  }
})();
