(function(){
  var form = document.getElementById('consult-form');
  if(!form) return;
  var statusEl = document.getElementById('consult-status');
  var submitBtn = form.querySelector('button[type="submit"]');
  var submitLabel = submitBtn.innerHTML;

  // Service-specific buttons pre-select the matching service (others stay as they are, so several can be chosen)
  document.querySelectorAll('[data-service]').forEach(function(btn){
    btn.addEventListener('click', function(){
      var wanted = btn.getAttribute('data-service');
      Array.prototype.forEach.call(form.querySelectorAll('input[name="services_interested"]'), function(box){
        if(box.value === wanted) box.checked = true;
      });
    });
  });

  function setError(input, msg){
    var err = document.getElementById('err-' + input.name);
    if(err) err.textContent = msg;
    if(msg){ input.setAttribute('aria-invalid', 'true'); } else { input.removeAttribute('aria-invalid'); }
  }
  function validate(){
    var name = form.elements.name, email = form.elements.email, firstBad = null;
    if(!name.value.trim()){ setError(name, 'Please enter your name.'); firstBad = firstBad || name; } else setError(name, '');
    var v = email.value.trim();
    if(!v){ setError(email, 'Please enter your email address.'); firstBad = firstBad || email; }
    else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)){ setError(email, 'That email address doesn\u2019t look right. Please check it and try again.'); firstBad = firstBad || email; }
    else setError(email, '');
    return firstBad;
  }
  ['name','email'].forEach(function(n){
    form.elements[n].addEventListener('input', function(){ if(this.getAttribute('aria-invalid')) validate(); });
  });

  form.addEventListener('submit', function(e){
    e.preventDefault();
    statusEl.textContent = '';
    statusEl.className = 'form-status';
    var bad = validate();
    if(bad){
      statusEl.textContent = 'Please fix the highlighted field' + (form.querySelectorAll('[aria-invalid="true"]').length > 1 ? 's' : '') + ' and send again.';
      statusEl.className = 'form-status form-status-error';
      bad.focus();
      return;
    }
    // Spam protection: hidden honeypot. Bots that fill it get a normal-looking success and nothing is sent.
    if(form.elements.botcheck && form.elements.botcheck.checked){ showSuccess(null, true); return; }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    var payload = {};
    new FormData(form).forEach(function(value, key){
      if(key === 'services_interested'){ payload[key] = payload[key] ? payload[key] + ', ' + value : value; }
      else { payload[key] = value; }
    });
    if(!payload.services_interested) payload.services_interested = 'Not specified';
    payload.subject = 'Business consultation request' + (payload.business_name ? ' from ' + payload.business_name : '');

    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(payload)
    })
      .then(function(res){ return res.json().then(function(data){ return {ok: res.ok, data: data}; }); })
      .then(function(r){ var data = r.data; if(r.ok && data && data.success === true){ showSuccess(payload.services_interested); } else { throw new Error((data && data.message) || 'failed'); } })
      .catch(function(){
        statusEl.textContent = "That didn't go through. Please try again, or email contact@polarisridgemedia.com.";
        statusEl.className = 'form-status form-status-error';
        submitBtn.disabled = false;
        submitBtn.innerHTML = submitLabel;
        statusEl.focus();
      });
  });

  function showSuccess(svc, silent){
    if(!silent && window.prTrack) window.prTrack('generate_lead', {form_type: 'consulting', services: svc || 'Not specified', services_count: svc ? String(svc.split(', ').length) : '0'});
    form.hidden = true;
    document.getElementById('consult-intro').hidden = true;
    statusEl.textContent = "Thank you. Your request has been sent. I'll reply by email to set up your free 20-minute discovery call. If you don't hear from me soon, write to contact@polarisridgemedia.com.";
    statusEl.className = 'form-status form-status-success';
    statusEl.focus();
    if(statusEl.scrollIntoView) statusEl.scrollIntoView({block:'center'});
  }
})();
