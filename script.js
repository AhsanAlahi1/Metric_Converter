// navbar js

document.getElementById("menu-icon").addEventListener('click', () => {
  document.getElementById("side-navbar").classList.toggle("side-nav-toggle")
});
document.getElementById("crose-icon").addEventListener('click', () => {
  document.getElementById("side-navbar").classList.remove("side-nav-toggle")
});

// FaQs section

let faqs = document.querySelectorAll('.FaQs-sec');

faqs.forEach(faq => {
  let icon = faq.querySelector('.question-sec-icon');
  let answer = faq.querySelector('.answer');

  icon.addEventListener('click', () => {
    answer.classList.toggle('answer-toggle');
    icon.classList.toggle('icon-rotate');
  });
});