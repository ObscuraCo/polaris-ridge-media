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

  // Sticky mobile button
  // Shown only on phones, and hidden whenever: any primary free-consultation button is on screen,
  // the inquiry form is on screen, or it would sit on top of another button.
  var sticky = document.querySelector('[data-sticky]');
  var wrap = sticky && sticky.parentNode;
  if(sticky){
    var formSec = document.getElementById('consultation');
    var ticking = false;
    function rectOf(el){ return el.getBoundingClientRect(); }
    function inView(el){ var r = rectOf(el); return r.height > 0 && r.bottom > 0 && r.top < window.innerHeight; }
    function update(){
      ticking = false;
      var hide = !window.matchMedia('(max-width:700px)').matches;
      var hb = document.querySelector('.biz-hero [data-primary]');
      if(hb && rectOf(hb).bottom > 0) hide = true; // not shown until the hero button has scrolled past
      if(!hide){
        var prim = document.querySelectorAll('[data-primary]');
        for(var i = 0; i < prim.length; i++){ if(inView(prim[i])){ hide = true; break; } }
      }
      if(!hide && formSec && inView(formSec)) hide = true;
      if(!hide){
        var s = rectOf(wrap);
        var others = document.querySelectorAll('main a.button, main button[type="submit"], main .tablist button');
        for(var k = 0; k < others.length; k++){
          var r = rectOf(others[k]);
          if(r.width && r.top < s.bottom && r.bottom > s.top){ hide = true; break; }
        }
      }
      sticky.classList.toggle('is-hidden', hide);
      wrap.classList.toggle('is-hidden', hide);
    }
    function req(){ if(!ticking){ ticking = true; requestAnimationFrame(update); } }
    window.addEventListener('scroll', req, {passive:true});
    window.addEventListener('resize', req);
    window.addEventListener('orientationchange', req);
    document.addEventListener('toggle', req, true);
    update();
  }

  // Section navigation chips: scroll hints, current section highlight
  var quick = document.getElementById('biz-quick');
  if(quick){
    var track = quick.querySelector('.biz-quick-track');
    var chips = Array.prototype.slice.call(track.querySelectorAll('a'));
    function edges(){
      quick.classList.toggle('can-left', track.scrollLeft > 4);
      quick.classList.toggle('can-right', track.scrollLeft + track.clientWidth < track.scrollWidth - 4);
    }
    track.addEventListener('scroll', edges, {passive:true});
    window.addEventListener('resize', edges);
    edges();
    var targets = chips.map(function(a){ return document.querySelector(a.getAttribute('href')); });
    var curTick = false;
    function current(){
      curTick = false;
      var idx = -1, line = (window.matchMedia('(max-width:700px)').matches ? 110 : 40);
      targets.forEach(function(t, i){ if(t && t.getBoundingClientRect().top <= line) idx = i; });
      if(window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) idx = chips.length - 1;
      chips.forEach(function(c, i){
        if(i === idx){
          if(c.getAttribute('aria-current') !== 'true'){
            c.setAttribute('aria-current', 'true');
            if(window.matchMedia('(max-width:700px)').matches){
              var want = c.offsetLeft - 24;
              if(c.offsetLeft < track.scrollLeft + 8 || c.offsetLeft + c.offsetWidth > track.scrollLeft + track.clientWidth - 8) track.scrollTo({left: want, behavior: 'smooth'});
            }
          }
        } else c.removeAttribute('aria-current');
      });
    }
    window.addEventListener('scroll', function(){ if(!curTick){ curTick = true; requestAnimationFrame(current); } }, {passive:true});
    current();
  }
})();
