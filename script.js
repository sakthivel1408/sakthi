document.getElementById('contact-form').addEventListener('submit', function (event) {
  event.preventDefault();
  document.getElementById('form-message').textContent = 'Thank you! Your message has been sent successfully.';
  this.reset();
});
