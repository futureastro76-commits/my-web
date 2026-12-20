// Mobile navigation
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });

  navigation.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navigation.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
    });
  });
}

// Automatically display the current year in the footer.
document.querySelectorAll('.year').forEach(element => {
  element.textContent = new Date().getFullYear();
});

// Demonstration contact form: validates fields in the browser but does not send data.
const contactForm = document.querySelector('#contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', event => {
    event.preventDefault();
    const feedback = contactForm.querySelector('.form-feedback');
    feedback.textContent = 'Thank you. This demonstration form is working, but message delivery has not been connected yet.';
    contactForm.reset();
  });
}

// Demonstration student registration form.
const registrationForm = document.querySelector('#registration-form');
if (registrationForm) {
  const levelSelect = registrationForm.querySelector('#level');
  const combinationField = registrationForm.querySelector('#combination-field');
  const combinationSelect = registrationForm.querySelector('#combination');
  const entryYearInput = registrationForm.querySelector('#entry-year');
  const dobInput = registrationForm.querySelector('#dob');
  const today = new Date();
  const currentYear = today.getFullYear();
  const todayIso = [
    currentYear,
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0')
  ].join('-');

  const updateCombinationField = () => {
    const isAdvanced = levelSelect.value === 'a-level';
    combinationField.hidden = !isAdvanced;
    combinationSelect.disabled = !isAdvanced;
    combinationSelect.required = isAdvanced;
    if (!isAdvanced) {
      combinationSelect.value = '';
    }
  };

  entryYearInput.min = String(currentYear);
  entryYearInput.max = String(currentYear + 5);
  entryYearInput.value = String(currentYear);
  dobInput.max = todayIso;

  levelSelect.addEventListener('change', updateCombinationField);
  updateCombinationField();

  registrationForm.addEventListener('submit', event => {
    event.preventDefault();
    const feedback = registrationForm.querySelector('.form-feedback');
    if (!registrationForm.checkValidity()) {
      registrationForm.reportValidity();
      feedback.textContent = 'Please complete all required fields before submitting.';
      return;
    }

    feedback.textContent = 'Thank you. The registration enquiry was validated successfully. This demonstration has not submitted or stored your information.';
    registrationForm.reset();
    entryYearInput.value = String(currentYear);
    updateCombinationField();
  });
}
