var slideIndex = 0;

function showSlides(n) {
  var slides = document.querySelectorAll(".slide");

  slides.forEach((slide) => {
    slide.style.display = "none";
  });

  if(n >= slides.length) {
    slideIndex = 0;
  }

  if(n < 0) {
    slideIndex = slides.length - 1;
  }

  slides[slideIndex].style.display = "block";
}

showSlides(0);

function plusSlides(n) {
  slideIndex += n;
  showSlides(slideIndex);
}

setInterval(plusSlides, 3000, 1);