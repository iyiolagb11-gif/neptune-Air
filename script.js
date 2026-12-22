document.getElementById('quoteForm').addEventListener('submit', function (event) {
  event.preventDefault();
  var form = event.target;
  var status = document.getElementById('formStatus');
  var button = form.querySelector('button[type="submit"]');
  var name = form.name.value.trim();
  var phone = form.phone.value.trim();
  var email = form.email.value.trim();
  if (!name || !phone) {
    status.textContent = 'Add your name and phone number so Neptune can call you back.';
    (name ? form.phone : form.name).focus();
    return;
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    status.textContent = 'That email address does not look complete. Check it, or leave the field blank.';
    form.email.focus();
    return;
  }
  status.textContent = 'Thanks, ' + name + '. This sample form sends nothing yet. On the live site your request would go straight to Neptune. To reach them now, call 646.863.2132.';
  button.classList.add('sent');
  button.textContent = 'Request noted';
  form.reset();
  setTimeout(function(){ button.classList.remove('sent'); button.textContent = 'Send request'; }, 3200);
});

(function () {
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = document.querySelectorAll('[data-reveal]');
  if (!reduced && 'IntersectionObserver' in window && items.length) {
    document.documentElement.classList.add('js');
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (item) { observer.observe(item); });
  }

  var header = document.querySelector('.site-header');
  var call = document.querySelector('.mobile-call');
  var heroScene = document.querySelector('.scene-hero svg');
  var ticking = false;
  function onScroll() {
    var y = window.scrollY || 0;
    if (header) header.classList.toggle('scrolled', y > 24);
    if (call) call.classList.toggle('show', y > 420);
    if (heroScene && !reduced && y < 900) {
      heroScene.style.transform = 'translateY(' + Math.min(10, y * 0.018) + 'px)';
    }
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();
})();
