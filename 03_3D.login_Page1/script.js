document.addEventListener('DOMContentLoaded', function () {
  const form = document.querySelector('form');
  const inputs = document.querySelectorAll('.neumorphic-input');
  const button = document.querySelector('.neumorphic-button');
  const card = document.getElementById('card');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    let isValid = true;
    inputs.forEach(input => {
      if (!input.value.trim()) {
        input.style.boxShadow =
          'inset 12px 12px 24px rgba(255, 0, 0, 0.3), inset -12px -12px 24px rgba(255, 255, 255, 1), 0 0 0 4px rgba(255, 0, 0, 0.5)';
        isValid = false;
      } else {
        input.style.boxShadow = '';
      }
    });

    if (isValid) {
      button.innerHTML = 'WELCOME!';
      button.style.background = 'linear-gradient(145deg, #4CAF50, #45a049)';
      setTimeout(() => {
        button.innerHTML = 'SIGN IN';
        button.style.background = 'linear-gradient(145deg, #667eea, #764ba2)';
      }, 2000);
    }
  });

  inputs.forEach(input => {
    input.addEventListener('input', function () {
      this.style.boxShadow = '';
    });
  });
});
