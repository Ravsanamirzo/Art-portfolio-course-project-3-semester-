export default class Pagination {
  constructor(items, itemsPerPage, containerSelector, renderCallback) {
    this.items = items;
    this.itemsPerPage = itemsPerPage;
    this.container = document.querySelector(containerSelector);
    this.renderCallback = renderCallback;
    this.currentPage = 1;
    this.totalPages = Math.ceil(items.length / itemsPerPage);
  }

  init() {
    this.renderPage(1);
    this.renderControls();
  }

  updateItems(newItems) {
      this.items = newItems;
      this.currentPage = 1;
      this.totalPages = Math.ceil(this.items.length / this.itemsPerPage);
      this.renderPage(1);
      this.renderControls();
  }

  renderPage(page) {
    this.currentPage = page;
    const start = (page - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    const pageItems = this.items.slice(start, end);
    this.renderCallback(pageItems);
    this.updateControls();
  }

  renderControls() {
    if (!this.container) return;
    this.container.innerHTML = '';

    const prevBtn = document.createElement('button');
    prevBtn.className = 'pagination__btn';
    prevBtn.innerText = 'Prev';
    prevBtn.onclick = () => {
        if (this.currentPage > 1) this.renderPage(this.currentPage - 1);
    };
    this.container.appendChild(prevBtn);

    this.pageInfo = document.createElement('span');
    this.container.appendChild(this.pageInfo);

    const nextBtn = document.createElement('button');
    nextBtn.className = 'pagination__btn';
    nextBtn.innerText = 'Next';
    nextBtn.onclick = () => {
        if (this.currentPage < this.totalPages) this.renderPage(this.currentPage + 1);
    };
    this.container.appendChild(nextBtn);
    
    this.updateControls();
  }

  updateControls() {
      if(this.pageInfo) {
          this.pageInfo.innerText = ` Page ${this.currentPage} of ${this.totalPages} `;
      }
  }
}
