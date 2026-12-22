document.getElementById('quoteForm').addEventListener('submit', function (event) {
  event.preventDefault();
  var form = event.target;
  var status = document.getElementById('formStatus');
  var name = form.name.value.trim();
  var phone = form.phone.value.trim();
  if (!name || !phone) {
    status.textContent = 'Please add your name and phone number so Neptune can follow up.';
    return;
  }
  status.textContent = 'Thanks, ' + name + ' — this is a demo form, so nothing was sent yet. In the live version, this request would go straight to Neptune.';
  form.reset();
});
