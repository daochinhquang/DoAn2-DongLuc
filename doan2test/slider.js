let currentBanner = 0;
let banners;

window.addEventListener('DOMContentLoaded', () => {
  banners = document.querySelectorAll('.banner-slide');
  showBanner(currentBanner);
});

function slideBanner(direction) {
  banners[currentBanner].style.display = 'none';
  currentBanner = (currentBanner + direction + banners.length) % banners.length;
  banners[currentBanner].style.display = 'block';
}

function showBanner(index) {
  banners.forEach(banner => banner.style.display = 'none');
  banners[index].style.display = 'block';
}
