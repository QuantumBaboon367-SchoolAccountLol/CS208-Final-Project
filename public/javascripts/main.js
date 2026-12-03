
document.addEventListener('DOMContentLoaded', function () {
  const toggle = document.querySelector('.nav-toggle');
  const navigation = document.querySelector('.main-nav');

  if (!toggle || !navigation) return;

  toggle.addEventListener('click', function () {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';

    toggle.setAttribute('aria-expanded', String(!isOpen));
    navigation.classList.toggle('nav-open', !isOpen);
  });

  navigation.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      toggle.setAttribute('aria-expanded', 'false');
      navigation.classList.remove('nav-open');
    });
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      toggle.setAttribute('aria-expanded', 'false');
      navigation.classList.remove('nav-open');
      toggle.focus();
    }
  });


  // Prevent accidental double submission of comments
  const commentForm = document.querySelector('.comment-form');

  if (commentForm) {
    commentForm.addEventListener('submit', function () {
      const submitButton = commentForm.querySelector(
        'button[type="submit"]'
      );

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = 'Submitting...';
        submitButton.setAttribute('aria-busy', 'true');
      }
    });
  }

});