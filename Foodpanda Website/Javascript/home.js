const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('show');
});

const locationBtn = document.getElementById('locationBtn');
const dropdownMenu = document.getElementById('dropdownMenu');

/* Toggle dropdown */
locationBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  dropdownMenu.classList.toggle('show');
});

/* Close when clicking outside */
document.addEventListener('click', () => {
  dropdownMenu.classList.remove('show');
});

 const track = document.getElementById('carouselTrack');
  const cards = document.querySelectorAll('.carousel-card');
  const cardWidth = cards[0].offsetWidth + 20; // include margin
  let index = 0;

  function moveCarousel() {
    index++;
    track.style.transition = 'transform 0.5s ease-in-out';
    track.style.transform = `translateX(${-cardWidth * index}px)`;

    if (index >= cards.length - 1) {
      setTimeout(() => {
        track.style.transition = 'none';
        index = 0;
        track.style.transform = `translateX(0)`;
      }, 500); // match transition duration
    }
  }

  setInterval(moveCarousel, 3000);


/* Duplicate cards for infinite scroll */
track.innerHTML += track.innerHTML;