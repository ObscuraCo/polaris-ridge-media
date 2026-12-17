(function(){
  var form = document.getElementById('consult-form');
  if(!form) return;
  var statusEl = document.getElementById('consult-status');
  var submitBtn = form.querySelector('button[type="submit"]');
  var submitLabel = submitBtn.innerHTML;

  // "Ask about this" buttons pre-check the matching service in the form
  document.querySelectorAll('[data-service]').forEach(function(btn){
    btn.addEventListener('click', function(){
      var box = form.querySelector('input[name="services_interested"][value="' + btn.getAttribute('data-service').replace(/"/g,'\\"') + '"]');
      if(box) box.checked = true;
    });
  });

  form.addEventListener('submit', function(e){
    e.preventDefault();
    statusEl.textContent = '';
    statusEl.className = 'form-status';
    if(!form.elements.name.value.trim() || !/^\S+@\S+\.\S+$/.test(form.elements.email.value.trim())){
      statusEl.textContent = 'Please add your name and a valid email so I can reach you.';
      statusEl.className = 'form-status form-status-error';
      return;
    }
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    var payload = {};
    new FormData(form).forEach(function(value, key){
      if(key === 'services_interested'){
        payload[key] = payload[key] ? payload[key] + ', ' + value : value;
      } else { payload[key] = value; }
    });
    payload.subject = 'Business consultation request' + (payload.business_name ? ' from ' + payload.business_name : '');

    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(payload)
    })
      .then(function(res){ return res.json(); })
      .then(function(data){
        if(data.success){
          form.hidden = true;
          document.getElementById('consult-intro').hidden = true;
          statusEl.textContent = "Thanks, that's on its way. I'll be in touch soon to set up your discovery call.";
          statusEl.className = 'form-status form-status-success';
        } else { throw new Error(data.message || 'Something went wrong.'); }
      })
      .catch(function(){
        statusEl.textContent = "That didn't go through. Please try again, or email contact@polarisridgemedia.com.";
        statusEl.className = 'form-status form-status-error';
        submitBtn.disabled = false;
        submitBtn.innerHTML = submitLabel;
      });
  });
})();
