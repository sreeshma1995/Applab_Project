// Get all slides and slider progress segments
const slides = document.querySelectorAll(".slide");
const segments = document.querySelectorAll(".slider-segment");

// Navigation buttons
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

// Hamburger navigation menu
const navLinks = document.getElementById("navlinks");

// "Why Qatar" section items
const items = document.querySelectorAll(".info-item");

// Images that change based on active item
const imgA = document.querySelector(".imgA");
const imgB = document.querySelector(".imgB");

// Card slider track and cards
const track = document.getElementById("cardTrack");
const cards = document.querySelectorAll(".news-card");

// Current index for "Why Qatar" auto slider
let index = 0;


// Show mobile navigation menu
function showMenu() {
  navLinks.style.right = "0";
}

// Hide mobile navigation menu
function hideMenu() {
  navLinks.style.right = "-200px";
}

// Add shadow or background when user scrolls down
const nav = document.querySelector(".nav");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }
});


// Function to change active text item and update images
function changeSlide() {
  // Remove active class from all items and reset line animation
  items.forEach(item => {
    item.classList.remove("active");

    const line = item.querySelector(".line");
    line.style.animation = "none"; // reset animation
    line.offsetHeight; 
  });

  // Set current item as active
  const current = items[index];
  current.classList.add("active");

  // Update images based on data attributes
  imgA.src = current.dataset.imga;
  imgB.src = current.dataset.imgb;

  // Animate the progress line
  const line = current.querySelector(".line");
  line.style.animation = "growLine 3s linear forwards";

  // Move to next item
  index = (index + 1) % items.length;
}

// Run once on page load
changeSlide();

// Auto-slide every 3.2 seconds
setInterval(changeSlide, 3200);


let currentIndex = 0;

// Decide how many cards to show per slide based on screen size
function getCardsPerSlide() {
  if (window.innerWidth <= 600) return 1;
  if (window.innerWidth <= 900) return 2;
  return 3;
}

// Update slider position
function updateSlider() {
  const cardsPerSlide = getCardsPerSlide();
  const cardWidth = cards[0].offsetWidth;

  // Move the track left by card width times currentIndex
  track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
}

// Next button functionality
document.getElementById("nextBtn").onclick = () => {
  const cardsPerSlide = getCardsPerSlide();

  if (currentIndex + cardsPerSlide < cards.length) {
    currentIndex += cardsPerSlide;
    updateSlider();
  }
};

// Previous button functionality
document.getElementById("prevBtn").onclick = () => {
  const cardsPerSlide = getCardsPerSlide();

  if (currentIndex - cardsPerSlide >= 0) {
    currentIndex -= cardsPerSlide;
    updateSlider();
  }
};

// Reset slider on window resize
window.addEventListener("resize", () => {
  currentIndex = 0;
  updateSlider();
});

