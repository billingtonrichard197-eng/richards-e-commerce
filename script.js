
// footer year
document.getElementById('year').textContent = new Date().getFullYear();

// animate category meters when visible
function animateMeters() {
  document.querySelectorAll('.meter > .bar').forEach(s => {
    const w = s.getAttribute('data-width') || '0';
    s.style.width = w + '%';
  });
}

// run once when categories come into view
function inViewport(el) {
  const r = el.getBoundingClientRect();
  return r.top <= (window.innerHeight || document.documentElement.clientHeight) && r.bottom >= 0;
}

function checkCategories() {
  const categories = document.getElementById('categories');
  if (categories && inViewport(categories)) {
    animateMeters();
    window.removeEventListener('scroll', checkCategories);
  }
}
window.addEventListener('scroll', checkCategories);
window.addEventListener('load', checkCategories);

// smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', function(e){
    const href = this.getAttribute('href');
    if(!href || href === '#') return;
    const el = document.querySelector(href);
    if(el){
      e.preventDefault();
      el.scrollIntoView({behavior:'smooth', block:'start'});
    }
  });
});

// fake form submit — replace with your backend handler later
document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const subj = document.getElementById('subject').value.trim();
  alert('Thanks ' + (name || 'there') + '! Your message "' + (subj || '...') + '" was received. We will reply at ' + document.getElementById('email').value);
  this.reset();
});

// simple client-side bootstrap validation (optional)
(function () {
  'use strict'
  const forms = document.querySelectorAll('.needs-validation')
  Array.prototype.slice.call(forms).forEach(function (form) {
    form.addEventListener('submit', function (event) {
      if (!form.checkValidity()) {
        event.preventDefault()
        event.stopPropagation()
      }
      form.classList.add('was-validated')
    }, false)
  })
})();
