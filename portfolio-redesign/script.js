const menuButton = document.querySelector('.nav-toggle');
const header = document.querySelector('.site-header');

if (menuButton && header) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Open navigation menu' : 'Close navigation menu');
    header.classList.toggle('nav-open', !isOpen);
  });

  header.querySelectorAll('.site-nav a').forEach((link) => {
    link.addEventListener('click', () => {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation menu');
      header.classList.remove('nav-open');
    });
  });
}

document.querySelectorAll('[data-year]').forEach((element) => {
  element.textContent = new Date().getFullYear();
});

const contactForm = document.querySelector('#contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    const formData = new FormData(contactForm);
    const subject = encodeURIComponent(formData.get('subject').trim());
    const body = encodeURIComponent(
      `From: ${formData.get('name').trim()} (${formData.get('email').trim()})\n\n${formData.get('message').trim()}`
    );
    document.querySelector('#form-status').textContent = 'Your email app should open with your message ready to send.';
    window.location.href = `mailto:tesnimabdi16@gmail.com?subject=${subject}&body=${body}`;
  });
}
