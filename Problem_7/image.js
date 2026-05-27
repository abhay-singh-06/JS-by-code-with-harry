let index = 0;
let slides = document.querySelectorAll(".carousel img");

function showSlide(i) {
  slides.forEach((img) => img.classList.remove("active"));
  slides[i].classList.add("active");
}

function nextSlide() {
  index = (index + 1) % slides.length;
  showSlide(index);
  function prevSlide() {
    index = (index - 1 + slides.length) % slides.length;
    showSlide(index);
  }

  // Auto slide every 3 seconds
  setInterval(nextSlide, 3000);
}
