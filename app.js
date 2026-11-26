// Author: Tangirkulov Farrux | Enrolment number: A85204925010 | 26 November 2026
'use strict';

/* ------------------------------------------------------------------
   My personal values (Part 2), derived from A85204925010:
   last four digits D1 D2 D3 D4 = 5 0 1 0
   P = 6 + (D4 mod 4) = 6   -> minimum password length
   M = 20 + D1       = 25   -> maximum full-name length
   T = 40 + D4       = 40   -> pass mark (Distinction is fixed at 75)
------------------------------------------------------------------ */

const ENROLMENT_NUMBER = 'A85204925010';
const PASSWORD_MIN_LENGTH = 6;
const NAME_MAX_LENGTH = 25;
const PASS_MARK = 40;
const DISTINCTION_MARK = 75;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[0-9]{9}$/;

/* ---------------- Page 1: registration form ---------------- */

/* R2: every rule returns an error message, or '' when the field is fine */
function getFieldError(input) {
  const trimmed = input.value.trim();

  if (input.name === 'fullName') {
    if (trimmed === '') {
      return 'Full name is required.';
    }
    if (trimmed.length > NAME_MAX_LENGTH) {
      return 'Full name must be ' + NAME_MAX_LENGTH + ' characters or fewer.';
    }
    return '';
  }

  if (input.name === 'email') {
    if (trimmed === '') {
      return 'Email is required.';
    }
    if (!EMAIL_PATTERN.test(trimmed)) {
      return 'Email must look like name@example.com.';
    }
    return '';
  }

  if (input.name === 'phone') {
    if (trimmed === '') {
      return 'Phone is required.';
    }
    if (!PHONE_PATTERN.test(trimmed)) {
      return 'Phone must contain exactly 9 digits.';
    }
    return '';
  }

  if (input.name === 'password') {
    if (input.value === '') {
      return 'Password is required.';
    }
    if (input.value.length < PASSWORD_MIN_LENGTH) {
      return 'Password must be at least ' + PASSWORD_MIN_LENGTH + ' characters long.';
    }
    return '';
  }

  if (input.name === 'confirmPassword') {
    if (input.value === '') {
      return 'Please confirm your password.';
    }
    if (input.value !== document.getElementById('password').value) {
      return 'Passwords do not match.';
    }
    return '';
  }

  if (input.name === 'city') {
    if (input.value === '') {
      return 'Please choose your city.';
    }
    return '';
  }

  return '';
}

/* R3: toggle the red-border class */
function setFieldState(input, message) {
  if (message === '') {
    input.classList.remove('invalid');
  } else {
    input.classList.add('invalid');
  }
}

function initRegisterPage() {
  const form = document.getElementById('regForm');
  const errorList = document.getElementById('errorList');
  const fieldInputs = Array.from(form.querySelectorAll('input, select'));

  /* R2: errors go into the <ul> with createElement + textContent */
  function renderErrors(messages) {
    errorList.textContent = '';
    messages.forEach((message) => {
      const item = document.createElement('li');
      item.textContent = message;
      errorList.appendChild(item);
    });
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const errors = [];
    fieldInputs.forEach((input) => {
      const message = getFieldError(input);
      setFieldState(input, message);
      if (message !== '') {
        errors.push(message);
      }
    });
    renderErrors(errors);
  });
}

/* ---------------- Page 2: marks board ---------------- */

function initBoardPage() {
  /* implemented in a later commit */
}

/* ---------------- start-up: run the right page ---------------- */

const pageName = document.body.dataset.page;
if (pageName === 'register') {
  initRegisterPage();
} else if (pageName === 'board') {
  initBoardPage();
}

console.log(ENROLMENT_NUMBER);
