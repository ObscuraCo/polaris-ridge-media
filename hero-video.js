/* Homepage hero video: picks a file by viewport, skips it for reduced-motion / Save-Data (poster stays). */
(function(){
  var v=document.querySelector('.hero-image video');
  if(!v) return;
  var c=navigator.connection||{};
  var still=(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)||c.saveData===true;
  if(still){v.removeAttribute('autoplay');v.removeAttribute('loop');return;}
  var small=window.matchMedia&&matchMedia('(max-width: 820px)').matches;
  v.src='assets/home/'+(small?'home-bg-720.mp4':'home-bg-1080.mp4');
  var p=v.play&&v.play();if(p&&p.catch)p.catch(function(){});
})();
