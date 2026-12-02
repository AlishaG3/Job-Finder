function toggleMenu() {
  const nav = document.querySelector(".nav-links");
  nav.classList.toggle("active");
}

const roleCards = document.querySelectorAll('.role-card');
const getStartedButton = document.getElementById('get-started');

roleCards.forEach(card => {
  card.addEventListener('click', function() {
    roleCards.forEach(card => card.classList.remove('selected'));

    this.classList.add('selected');

    getStartedButton.disabled = false;
  });
});

getStartedButton.addEventListener('click', function() {
  const selectedCard = document.querySelector('.role-card.selected');

  if (selectedCard) {
    if (selectedCard.innerHTML.includes("Student")) {
      window.location.href = 'jobs.html';
    } else if (selectedCard.innerHTML.includes("Employer")) {
      window.location.href = 'submit.html';
    } else if (selectedCard.innerHTML.includes("Admin")) {
      window.location.href = 'admin.html';
    }
  }
});

const button = document.getElementById("hdrbutton");

const targetDiv = document.getElementById("gettingstarted");

button.addEventListener("click", function() {
  targetDiv.scrollIntoView({
    behavior: "smooth"
  });
});

const scrollRevealOption = {
  distance: "30px",
  origin: "bottom",
  duration: 1000,
};

ScrollReveal().reveal(".hdrbuttonclass", {
  ...scrollRevealOption,
  delay: 0,
});

ScrollReveal().reveal(".role-card", {
  ...scrollRevealOption,
  interval: 350,
});

ScrollReveal().reveal(".card", {
  ...scrollRevealOption,
  interval: 500,
});