let currentIndex = 0;
const productSlider = document.getElementById("productSlider");
const totalItems = productSlider.children.length;
const itemsPerSlide = 4;

function slideRight() {
  if (currentIndex < totalItems - itemsPerSlide) {
    currentIndex++;
    updateSlider();
  }
}

function slideLeft() {
  if (currentIndex > 0) {
    currentIndex--;
    updateSlider();
  }
}

function updateSlider() {
  const itemWidth = productSlider.children[0].offsetWidth + 20; // 20 = khoảng cách
  const offset = itemWidth * currentIndex * -1;
  productSlider.style.transform = `translateX(${offset}px)`;
}
