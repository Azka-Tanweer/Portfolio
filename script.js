const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
let counter = 0;

slides.forEach((slide, index) => {
  slide.style.left = `${index * 100}%`;
});

const slideImage = () => {
  slides.forEach((slide) => {
    slide.style.transform = `translateX(-${counter * 100}%)`;
  });

  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === counter);
  });
};

const goPrev = () => {
  counter--;
  if (counter < 0) {
    counter = slides.length - 1;
  }
  slideImage();
};

const goNext = () => {
  counter++;
  if (counter >= slides.length) {
    counter = 0;
  }
  slideImage();
};

const currentSlide = (n) => {
  counter = n;
  slideImage();
};

slideImage();
const hamburger = document.querySelector('.mobile-nav .hamburger');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-menu li a');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('show');
});

mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('show');
  });
});
