document.querySelectorAll('.faq-btn').forEach(button => {
    button.addEventListener('click', () => {
        const content = button.nextElementSibling;
        const arrow = button.querySelector('.arrow');

        if (content.style.display === 'block') {
            content.style.display = 'none';
            arrow.classList.remove('rotate-180');
        } else {
            content.style.display = 'block';
            arrow.classList.add('rotate-180');
        }
    });
});
document.getElementById("services-link").addEventListener("click", function(e) {
  e.preventDefault(); // prevent default link behavior
  document.getElementById("services-section").scrollIntoView({
    behavior: "smooth"
  });
});
document.getElementById("faqs-link").addEventListener("click", function(e) {
  e.preventDefault(); // prevent default jump
  document.getElementById("faqs-section").scrollIntoView({
    behavior: "smooth"
  });
});
document.getElementById("contact-link").addEventListener("click", function(e) {
  e.preventDefault(); // prevent default anchor behavior
  document.getElementById("contact-section").scrollIntoView({
    behavior: "smooth"
  });
});
