export default class Slider {
  constructor(selector, images) {
    this.container = document.querySelector(selector);
    this.images = images;
    this.currentSlide = 0;
    this.init();
  }

  init() {
    if (!this.container) return;
    
    this.container.innerHTML = `
      <div class="slider__track">
        ${this.images.map(img => `
          <div class="slider__slide">
            <img src="${img}" alt="Slide">
          </div>
        `).join('')}
      </div>
    `;
    
    this.track = this.container.querySelector('.slider__track');
    this.startAutoPlay();
  }

  startAutoPlay() {
    setInterval(() => {
      this.currentSlide = (this.currentSlide + 1) % this.images.length;
      this.updateSlide();
    }, 3000);
  }

  updateSlide() {
    if (this.track) {
        this.track.style.transform = `translateX(-${this.currentSlide * 100}%)`;
    }
  }
}
