import Slider from '../js/slider';

describe('Slider', () => {
  let container;
  
  beforeEach(() => {
    jest.useFakeTimers();
    container = document.createElement('div');
    container.id = 'slider';
    document.body.appendChild(container);
  });

  afterEach(() => {
    document.body.innerHTML = '';
    jest.useRealTimers();
  });

  test('initializes with images', () => {
    const images = ['img1.jpg', 'img2.jpg'];
    const slider = new Slider('#slider', images);
    
    expect(container.querySelectorAll('.slider__slide').length).toBe(2);
    expect(slider.currentSlide).toBe(0);
  });

  test('advances slide automatically', () => {
    const images = ['img1.jpg', 'img2.jpg'];
    const slider = new Slider('#slider', images);
    
    jest.advanceTimersByTime(3000);
    
    expect(slider.currentSlide).toBe(1);
    
    jest.advanceTimersByTime(3000);
    
    expect(slider.currentSlide).toBe(0); // Loops back
  });
});
