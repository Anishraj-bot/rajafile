
let menuIcon = document.querySelector('#menu-icon');
let navbarToggler = document.querySelector('.navbar-toggler');

navbarToggler.addEventListener('click', () => {
  // collapse open ஆனதா close ஆனதா check பண்ணணும்
  if (navbarToggler.getAttribute('aria-expanded') === 'true') {
    menuIcon.classList.remove('bi-list');
    menuIcon.classList.add('bi-x-circle-fill', 'big-icon');
  } else {
    menuIcon.classList.remove('bi-x-circle-fill', 'big-icon');
    menuIcon.classList.add('bi-list');
  }
});






// ==============================scroll reveal===========================
ScrollReveal({
  reset: true,
  distance: '80px',
  duration: 2000,
  delay: 200
})
ScrollReveal().reveal('.home-content, .heading', { origin: 'top' });
ScrollReveal().reveal('.home-img, .services-container, .portfolio-box, .contact form', { origin: 'bottom' });
ScrollReveal().reveal('.home-content h1, .about-img', { origin: 'left' });
ScrollReveal().reveal('.home-content p, .about-content', { origin: 'right' });



// type js
const typed = new Typed('.multiple-text', {
  strings: ['Frontend Developer', 'Backend Developer', 'Python Full Stack Developer', 'Cyber Tech Mastry', 'Ethical Hacker'],
  typeSpeed: 100,
  backSpeed: 100,
  backDelay: 1000,
  loop: true
});











// ==============================read more ===========================

// function toggleReadMore(event) {
//   event.preventDefault(); // prevent default link behavior
//   const moreText = document.querySelector(".more");
//   const dots = document.querySelector(".dots");
//   const btn = event.target;

//   if (moreText.style.display === "none") {
//     moreText.style.display = "inline";
//     dots.style.display = "none";
//     btn.textContent = "Read Less";
//   } else {
//     moreText.style.display = "none";
//     dots.style.display = "inline";
//     btn.textContent = "Read More";
//   }
// }











// ==============================contact form===========================

document.querySelectorAll(".btn.read-more-btn").forEach(function(btn){
  btn.addEventListener("click", function(event){
    event.preventDefault();
    const parent = btn.closest("div, p"); // nearest parent container
    const moreText = parent.querySelector(".more");
    const dots = parent.querySelector(".dots");

    if (moreText && dots) {
      if (moreText.style.display === "none" || moreText.style.display === "") {
        moreText.style.display = "inline";
        dots.style.display = "none";
        btn.textContent = "Read Less";
      } else {
        moreText.style.display = "none";
        dots.style.display = "inline";
        btn.textContent = "Read More";
      }
    }
  });
});











// ====================================================================Message sent alert===========================



document.getElementById("contactform").addEventListener("submit", function(event) {
  event.preventDefault(); // form auto-submit ஆகாமல் தடுக்கிறது

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let mobile = document.getElementById("mobile").value.trim();
  let subject = document.getElementById("subject").value.trim();
  let message = document.getElementById("kmessage").value.trim();

  // Name check
  if (name === "") {
    alert("❌ Please enter your Full Name!");
    return;
  }

  // Email check (basic validation)
  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    alert("❌ Please enter a valid Email Address!");
    return;
  }

  // Mobile check (10 digits)
  let mobilePattern = /^[0-9]{10}$/;
  if (!mobile.match(mobilePattern)) {
    alert("❌ Please enter a valid 10-digit Mobile Number!");
    return;
  }

  // Subject check
  if (subject === "") {
    alert("❌ Please enter a Subject!");
    return;
  }

  // Message check
  if (message.length < 10) {
    alert("❌ Message must be at least 10 characters!");
    return;
  }

  // ✅ If all fields are valid
  alert("✅ Form submitted successfully!");
  document.getElementById("contactform").reset(); // clear form
});              









