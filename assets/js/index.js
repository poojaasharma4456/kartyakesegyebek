// Toggle Menu Functionaliy Start
document.addEventListener("DOMContentLoaded", function () {
  document.querySelector(".menu-icon").addEventListener("click", function () {
    document.body.classList.add("menuToggle");
  });

  document.querySelector(".close-icon").addEventListener("click", function () {
    document.body.classList.remove("menuToggle");
  });
});
// Toggle Menu Functionaliy End

// Header Scroll JS End// Header Scroll JS Start
$(document).ready(function () {
  $(window).scroll(function () {
    var header = $("header");
    header.toggleClass("fixed-header", $(window).scrollTop() > 0);
  });
});
// Header Scroll JS End

// AOS JS Start
AOS.init();
// AOS JS Start


// Read More JS Start
document.querySelectorAll('.subpage-readmore-btn').forEach(function (button) {
  button.addEventListener('click', function (e) {
    e.preventDefault();
    const content = button.parentElement.previousElementSibling;
    if (content) {
      if (content.style.height) {
        content.style.height = null;
      } else {
        content.style.height = content.scrollHeight + 'px';
      }
    }
    button.textContent = button.textContent === 'Číst méně' ? 'Přečtěte si více' : 'Číst méně';
  });
});
// Read More JS End


const blogCards = document.querySelectorAll('.blog-pages-cards');


blogCards.forEach(function (card) {
  card.addEventListener('click', function () {
    const toggleButton = card.querySelector('.toggle-button');
    const hiddenContent = card.querySelector('.hidden-content');


    card.classList.toggle('expanded');

    if (card.classList.contains('expanded')) {
      toggleButton.textContent = 'Olvasson Kevesebbet...';
    } else {
      toggleButton.textContent = 'Olvasson Tovább...';
    }
  });
});


// SignUp Validations Start
function validateEmail() {
  const emailInput = document.getElementsByClassName('emailInput').value;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


  if (!emailInput) {
    alert('Kérjük, adja meg az e-mail címét!');
  } else if (!emailRegex.test(emailInput)) {
    alert('Érvénytelen e-mail cím! Kérjük, adjon meg egy érvényes címet.');
  } else {
    alert('Sikeres regisztráció! Köszönjük.');
  }
}
// SignUp Validations End


// Newsletter Validations Add
function validateNews() {
  const emailInput = document.getElementsByClassName('emailInput').value;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


  if (!emailInput) {
    alert('Kérjük, adja meg az e-mail címét!');
  } else if (!emailRegex.test(emailInput)) {
    alert('Érvénytelen e-mail cím! Kérjük, adjon meg egy érvényes címet.');
  } else {
    alert('Sikeres regisztráció! Köszönjük.');
  }
}
// Newsletter Validations End

// Contact Form Validation Start
function validateForm() {

  const name = document.getElementsByClassName('contact-form').value.trim();
  const email = document.getElementsByClassName('contact-email').value.trim();
  const topic = document.getElementsByClassName('contact-topic').value;
  const message = document.getElementsByClassName('message').value.trim();


  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


  if (name.length < 2 || name.length > 100) {
    alert('A névnek legalább 2 és legfeljebb 100 karakter hosszúnak kell lennie.');
    return false;
  }


  if (!emailRegex.test(email)) {
    alert('Kérjük, adjon meg egy érvényes e-mail címet.');
    return false;
  }


  if (!topic) {
    alert('Kérjük, válasszon egy témát.');
    return false;
  }


  if (message.length < 10 || message.length > 1000) {
    alert('Az üzenetnek legalább 10 és legfeljebb 1000 karakter hosszúnak kell lennie.');
    return false;
  }


  alert('Az űrlapot sikeresen elküldtük! Köszönjük a kapcsolatfelvételt.');
  return true;
}
// Contact Form Validation End

window.onload = function() {
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;  
};