import API from './api.js';
import Pagination from './pagination.js';
import Filters from './filters.js';

export default class Gallery {
  constructor(containerId, isProduct = false) {
    this.container = document.getElementById(containerId);
    this.isProduct = isProduct;
    this.init();
  }

  async init() {
    if (!this.container) return;

    const url = this.isProduct ? '../data/products.json' : '../data/gallery.json';
    const data = await API.fetchData(url);

    if (data) {
      this.allItems = data;

      // Initialize Pagination
      this.pagination = new Pagination(
        data,
        10,
        '#pagination-controls',
        (items) => this.render(items),
      );
      this.pagination.init();

      // Initialize Filters
      // eslint-disable-next-line no-new
      new Filters(data, (filteredItems) => {
        this.pagination.updateItems(filteredItems);
      });
    }
  }

  render(items) {
    this.container.innerHTML = '';
    items.forEach((item) => {
      const el = document.createElement('div');
      el.className = this.isProduct ? 'card' : 'gallery__item';

      if (this.isProduct) {
        el.innerHTML = `
          <div class="card__image-wrapper">
              <img src="${item.image}" alt="${item.name}" class="card__image">
          </div>
          <div class="card__content">
            <h3 class="card__title">${item.name}</h3>
            <p class="card__price">$${item.price}</p>
            <p>${item.category}</p>
          </div>
        `;
      } else {
        el.innerHTML = `
          <img src="${item.image}" alt="${item.title}">
          <div class="gallery__overlay">
            <h3>${item.title}</h3>
            <p>${item.size}</p>
          </div>
        `;
      }

      this.container.appendChild(el);
    });
  }
}
