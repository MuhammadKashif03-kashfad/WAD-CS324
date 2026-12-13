// Simple form validation for Muhammad Kashif (Roll No. 027).
document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('application-form');
  const message = document.getElementById('form-message');

  // These patterns check the name, email, Pakistani phone, and optional student ID.
  const namePattern = /^[A-Za-z][A-Za-z ]{1,59}$/;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phonePattern = /^(?:\+92|0092|0)3[0-9]{9}$/;
  const studentIdPattern = /^[A-Za-z0-9]+(?:-[A-Za-z0-9]+)*$/;

  function showError(id, hasError) {
    const field = document.getElementById(id);
    const wrapper = field.closest('.field');
    wrapper.classList.toggle('invalid', hasError);
    return !hasError;
  }

  function checkForm() {
    const name = document.getElementById('full-name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim().replace(/[\s()-]/g, '');
    const semester = Number(document.getElementById('semester').value);
    const degree = document.getElementById('degree').value.trim();
    const area = document.getElementById('area').value;
    const studentId = document.getElementById('student-id').value.trim();
    const confirmed = document.getElementById('confirmation').checked;
    const workModeSelected = document.querySelector('input[name="workMode"]:checked');

    const nameOK = showError('full-name', !namePattern.test(name));
    const emailOK = showError('email', !emailPattern.test(email));
    const phoneOK = showError('phone', !phonePattern.test(phone));
    const semesterOK = showError('semester', !Number.isInteger(semester) || semester < 1 || semester > 8);
    const degreeOK = showError('degree', degree.length < 2);
    const areaOK = showError('area', area === '');
    const workModeOK = showError('work-mode-group', !workModeSelected);
    const studentIdOK = showError('student-id', studentId !== '' && !studentIdPattern.test(studentId));
    const confirmationOK = showError('confirmation', !confirmed);

    return nameOK && emailOK && phoneOK && semesterOK && degreeOK && areaOK && workModeOK && studentIdOK && confirmationOK;
  }

  // Hide a field's error while the user is correcting it.
  form.querySelectorAll('input, select').forEach(function (field) {
    field.addEventListener('focus', function () {
      field.closest('.field').classList.remove('invalid');
    });
    field.addEventListener('change', checkForm);
    field.addEventListener('blur', checkForm);
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    if (checkForm()) {
      message.textContent = 'Thank you. Your internship application is complete.';
      message.classList.remove('error');
      alert('Your application form is valid.');
    } else {
      message.textContent = 'Please correct the highlighted fields and try again.';
      message.classList.add('error');
      alert('Please complete the application with valid information.');
    }
  });
});

