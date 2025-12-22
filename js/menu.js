export default class Menu {
  constructor() {
    this.mobileToggle = document.querySelector('.header__mobile-toggle');
    this.nav = document.querySelector('.header__nav');
    this.init();
  }

  init() {
    if (this.mobileToggle && this.nav) {
      this.mobileToggle.addEventListener('click', () => {
        this.nav.style.display = this.nav.style.display === 'block' ? 'none' : 'block';
      });
    }
  }
}
