let currentSlide = 0;
const totalSlides = 3;
const track = document.getElementById('sliderTrack');

// Auto-play setup
let autoPlay = setInterval(nextSlide, 5000);

function updateUI() {
    // 1. Move the track
    track.style.transform = `translateX(-${(currentSlide * 100) / totalSlides}%)`;

    // 2. Update all dots in all slides to stay in sync
    const allDots = document.querySelectorAll('.dot');
    allDots.forEach((dot, index) => {
        // index % totalSlides ensures we target the right dot in each slide's group
        if (index % totalSlides === currentSlide) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateUI();
}

function moveSlide(direction) {
    resetTimer();
    currentSlide = (currentSlide + direction + totalSlides) % totalSlides;
    updateUI();
}

function setSlide(index) {
    resetTimer();
    currentSlide = index;
    updateUI();
}

function resetTimer() {
    clearInterval(autoPlay);
    autoPlay = setInterval(nextSlide, 5000);
}

let currentIndex = 0;
const totalSlide = 6; 
const tracks = document.getElementById('valueTrack');
const buttons = document.querySelectorAll('.btn-value');

function updateSlider() {
    // Slide move logic (translateX)
    tracks.style.transform = `translateX(-${(currentIndex * 100) / totalSlide}%)`;

    // Button active sync logic
    buttons.forEach((btn, index) => {
        btn.classList.toggle('active', index === currentIndex);
    });
}

function setSlide(index) {
    currentIndex = index;
    updateSlider();
    resetTimer();
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % totalSlide;
    updateSlider();
}

