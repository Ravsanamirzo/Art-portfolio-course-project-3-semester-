export default class Filters {
  constructor(items, updateCallback) {
    this.items = items;
    this.updateCallback = updateCallback;
    this.searchInput = document.getElementById('search');
    this.sortSelect = document.getElementById('sort');
    this.filterSelect = document.getElementById('filter');
    this.init();
  }

  init() {
    if (this.searchInput) {
      this.searchInput.addEventListener('input', () => this.applyFilters());
    }
    if (this.sortSelect) {
      this.sortSelect.addEventListener('change', () => this.applyFilters());
    }
    if (this.filterSelect) {
      this.filterSelect.addEventListener('change', () => this.applyFilters());
    }
  }

  applyFilters() {
    let result = [...this.items];

    // Search
    if (this.searchInput && this.searchInput.value) {
      const term = this.searchInput.value.toLowerCase();
      result = result.filter(item => 
        (item.name && item.name.toLowerCase().includes(term)) || 
        (item.title && item.title.toLowerCase().includes(term))
      );
    }

    // Filter by Category/Size
    if (this.filterSelect && this.filterSelect.value !== 'all') {
        const filterVal = this.filterSelect.value;
        result = result.filter(item => 
            item.category === filterVal || item.size === filterVal
        );
    }

    // Sort
    if (this.sortSelect) {
        const sortVal = this.sortSelect.value;
        if (sortVal === 'price-asc') {
            result.sort((a, b) => a.price - b.price);
        } else if (sortVal === 'price-desc') {
            result.sort((a, b) => b.price - a.price);
        } else if (sortVal === 'name-asc') {
            result.sort((a, b) => (a.name || a.title).localeCompare(b.name || b.title));
        }
    }

    this.updateCallback(result);
  }
}
