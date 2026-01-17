// script.js
// Show/hide password functionality
const passKey = document.querySelector('.pass-key');
const showBtn = document.querySelector('.show');
if (showBtn && passKey) {
  showBtn.addEventListener('click', () => {
    if (passKey.type === 'password') {
      passKey.type = 'text';
      showBtn.textContent = 'HIDE';
    } else {
      passKey.type = 'password';
      showBtn.textContent = 'SHOW';
    }
  });
}

// Facebook and Gmail button functionality
const facebookBtn = document.querySelector('.facebook');
const gmailBtn = document.querySelector('.gmail');
if (facebookBtn) {
  facebookBtn.addEventListener('click', () => {
    window.open('https://facebook.com', '_blank');
  });
}
if (gmailBtn) {
  gmailBtn.addEventListener('click', () => {
    window.open('https://mail.google.com', '_blank');
  });
}

// Login feedback functionality
const form = document.querySelector('form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Login successful!');
  });
}
