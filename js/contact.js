/* ================================================================
   contact.js
   Client-side validation for the contact form (name, email,
   subject, message) plus a simulated submit flow with loading
   state, success message and toast feedback. Also wires up the
   footer newsletter mini-form.
   ================================================================ */
(function () {
  'use strict';

  const form = document.getElementById('contactForm');
  if (form) {
    const nameInput = document.getElementById('contactName');
    const emailInput = document.getElementById('contactEmail');
    const subjectInput = document.getElementById('contactSubject');
    const messageInput = document.getElementById('contactMessage');
    const successMsg = document.getElementById('contactSuccess');
    const submitBtn = form.querySelector('.contact__submit');
    const submitLabel = document.getElementById('submitLabel');

    const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function setError(input, errorId, message) {
      const errorEl = document.getElementById(errorId);
      const field = input.closest('.form-field');
      if (errorEl) errorEl.textContent = message || '';
      if (field) field.classList.toggle('has-error', Boolean(message));
    }

    function validateField(input, errorId) {
      const value = input.value.trim();

      if (!value) {
        setError(input, errorId, 'This field is required.');
        return false;
      }
      if (input === emailInput && !EMAIL_PATTERN.test(value)) {
        setError(input, errorId, 'Please enter a valid email address.');
        return false;
      }
      if (input.hasAttribute('minlength') && value.length < Number(input.getAttribute('minlength'))) {
        setError(input, errorId, 'Please enter at least ' + input.getAttribute('minlength') + ' characters.');
        return false;
      }

      setError(input, errorId, '');
      return true;
    }

    [
      [nameInput, 'errorName'],
      [emailInput, 'errorEmail'],
      [subjectInput, 'errorSubject'],
      [messageInput, 'errorMessage']
    ].forEach(([input, errorId]) => {
      if (!input) return;
      input.addEventListener('blur', () => validateField(input, errorId));
      input.addEventListener('input', () => {
        if (input.closest('.form-field').classList.contains('has-error')) {
          validateField(input, errorId);
        }
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const isNameValid = validateField(nameInput, 'errorName');
      const isEmailValid = validateField(emailInput, 'errorEmail');
      const isSubjectValid = validateField(subjectInput, 'errorSubject');
      const isMessageValid = validateField(messageInput, 'errorMessage');

      if (!(isNameValid && isEmailValid && isSubjectValid && isMessageValid)) {
        if (window.AppToast) window.AppToast.show('Please fix the highlighted fields.', 'error');
        return;
      }

      // Simulate a network request. This is a static site with no
      // backend, so we show a clear success state instead of
      // pretending an email was actually delivered.
      if (submitBtn) submitBtn.setAttribute('disabled', 'true');
      if (submitLabel) submitLabel.textContent = 'Sending...';

      setTimeout(() => {
        if (submitBtn) submitBtn.removeAttribute('disabled');
        if (submitLabel) submitLabel.textContent = 'Send Message';
        if (successMsg) successMsg.hidden = false;
        if (window.AppToast) window.AppToast.show('Message sent successfully!', 'success');
        form.reset();

        setTimeout(() => { if (successMsg) successMsg.hidden = true; }, 5000);
      }, 1100);
    });
  }

  // ---- Footer newsletter mini-form ----
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (window.AppToast) window.AppToast.show('Thanks for subscribing!', 'success');
      newsletterForm.reset();
    });
  }
})();
