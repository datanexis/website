// Minimal site JS: mobile nav, year injection and simple form validation
document.addEventListener('DOMContentLoaded', function(){
  // set year
  var y = new Date().getFullYear();
  var yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = y;

  // mobile nav toggle
  var navToggle = document.getElementById('navToggle');
  var mainNav = document.getElementById('mainNav');
  if(navToggle && mainNav){
    navToggle.addEventListener('click', function(){
      var expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      mainNav.classList.toggle('open');
    });
  }

  // basic front-end form validation (progressive enhancement)
  var form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit', function(e){
      var name = form.querySelector('[name="name"]');
      var email = form.querySelector('[name="email"]');
      var message = form.querySelector('[name="message"]');
      var missing = [];
      if(!name || !name.value.trim()) missing.push('name');
      if(!email || !email.value.trim()) missing.push('email');
      if(!message || !message.value.trim()) missing.push('message');
      if(missing.length){
        e.preventDefault();
        alert('Please complete required fields: ' + missing.join(', '));
      }
    });
  }
});