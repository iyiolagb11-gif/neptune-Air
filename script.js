document.getElementById('quoteForm').addEventListener('submit', function (event) {
  event.preventDefault();
  var form = event.target;
  var status = document.getElementById('formStatus');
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
  status.textContent = 'Thanks, ' + name + '. This sample form sends nothing yet — on the live site your request would go straight to Neptune. To reach them now, call 646.863.2132.';
  form.reset();
});

// Scroll reveal: sections and drawings ease in once, section to section.
// No JavaScript or no IntersectionObserver means everything stays visible.
(function () {
  var items = document.querySelectorAll('[data-reveal]');
  if (!('IntersectionObserver' in window) || !items.length) return;
  document.documentElement.classList.add('js');
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  items.forEach(function (item) { observer.observe(item); });
})();
