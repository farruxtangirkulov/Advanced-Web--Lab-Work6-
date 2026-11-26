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
  const nameInput = document.getElementById('fullName');
  const charsLeft = document.getElementById('charsLeft');
  const citySelect = document.getElementById('city');
  const cityChoice = document.getElementById('cityChoice');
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

  /* R3: mark invalid fields with the red .invalid class on blur */
  fieldInputs.forEach((input) => {
    input.addEventListener('blur', () => {
      setFieldState(input, getFieldError(input));
    });
  });

  /* R3: "N characters left" counter while typing the name */
  nameInput.addEventListener('keyup', () => {
    const left = NAME_MAX_LENGTH - nameInput.value.length;
    if (left < 0) {
      charsLeft.textContent = -left + ' characters over the ' + NAME_MAX_LENGTH + '-character limit';
    } else if (left === 1) {
      charsLeft.textContent = '1 character left';
    } else {
      charsLeft.textContent = left + ' characters left';
    }
  });

  /* R4: live "You chose ..." feedback for the city dropdown */
  citySelect.addEventListener('change', () => {
    if (citySelect.value === '') {
      cityChoice.textContent = '';
    } else {
      cityChoice.textContent = 'You chose ' + citySelect.value;
    }
  });

  /* R2 + R5: validate on submit, then confirm and redirect */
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

    if (errors.length === 0) {
      const studentName = nameInput.value.trim();
      if (window.confirm('Register ' + studentName + '?')) {
        window.location.href = 'board.html?name=' + encodeURIComponent(studentName);
      }
    }
  });
}

/* ---------------- Page 2: marks board ---------------- */

/* R9: grade boundaries — Distinction >= 75, Pass >= T, otherwise Fail */
function grade(marks) {
  if (marks >= DISTINCTION_MARK) {
    return 'Distinction';
  }
  if (marks >= PASS_MARK) {
    return 'Pass';
  }
  return 'Fail';
}

function initBoardPage() {
  const welcomeTitle = document.getElementById('welcomeTitle');
  const loadedAt = document.getElementById('loadedAt');
  const loadMessage = document.getElementById('loadMessage');
  const tableBody = document.getElementById('marksBody');
  const sortSelect = document.getElementById('sortSelect');
  const backBtn = document.getElementById('backBtn');

  /* R6: greet the student from the URL and show the load time */
  const visitorName = new URLSearchParams(window.location.search).get('name');
  if (visitorName !== null && visitorName !== '') {
    welcomeTitle.textContent = 'Welcome, ' + visitorName;
  } else {
    welcomeTitle.textContent = 'Welcome, student';
  }
  loadedAt.textContent = 'Loaded at ' + new Date().toLocaleString();

  let students = [];

  function clearElement(element) {
    while (element.firstChild) {
      element.removeChild(element.firstChild);
    }
  }

  /* R9: one <tr> per student, built with createElement + textContent */
  function renderRows(list) {
    clearElement(tableBody);
    list.forEach((student) => {
      const row = document.createElement('tr');
      if (student.name === visitorName) {
        row.classList.add('self-row');
      }

      const nameCell = document.createElement('td');
      nameCell.textContent = student.name;

      const marksCell = document.createElement('td');
      marksCell.textContent = String(student.marks);

      const gradeCell = document.createElement('td');
      const gradeText = grade(student.marks);
      gradeCell.textContent = gradeText;
      if (gradeText === 'Distinction') {
        gradeCell.classList.add('grade-distinction');
      } else if (gradeText === 'Pass') {
        gradeCell.classList.add('grade-pass');
      } else {
        gradeCell.classList.add('grade-fail');
      }

      const cityCell = document.createElement('td');
      cityCell.textContent = student.city;

      row.appendChild(nameCell);
      row.appendChild(marksCell);
      row.appendChild(gradeCell);
      row.appendChild(cityCell);
      tableBody.appendChild(row);
    });
  }

  /* R10: always sort a copy, never the original array */
  function sortedCopy() {
    const copy = [...students];
    if (sortSelect.value === 'marks') {
      copy.sort((a, b) => b.marks - a.marks);
    } else {
      copy.sort((a, b) => a.name.localeCompare(b.name));
    }
    return copy;
  }

  /* R7: fetch with async/await, res.ok check and try/catch */
  async function loadStudents() {
    try {
      const res = await fetch('students.json');
      if (!res.ok) {
        throw new Error('HTTP ' + res.status);
      }
      students = await res.json();
      renderRows(sortedCopy());
    } catch (error) {
      loadMessage.hidden = false;
      loadMessage.textContent =
        'Could not load students.json (' + error.message + '). ' +
        'Serve the folder over HTTP (Live Server or "python3 -m http.server") and reload.';
    }
  }

  sortSelect.addEventListener('change', () => {
    renderRows(sortedCopy());
  });

  /* R10: back button */
  backBtn.addEventListener('click', () => {
    window.history.back();
  });

  loadStudents();
}

/* ---------------- start-up: run the right page ---------------- */

const pageName = document.body.dataset.page;
if (pageName === 'register') {
  initRegisterPage();
} else if (pageName === 'board') {
  initBoardPage();
}

console.log(ENROLMENT_NUMBER);
