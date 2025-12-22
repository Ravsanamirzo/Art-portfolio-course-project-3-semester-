import Filters from '../js/filters';

describe('Filters', () => {
  let items;
  let updateCallback;

  beforeEach(() => {
    document.body.innerHTML = `
      <input id="search" type="text">
      <select id="filter">
        <option value="all">All</option>
        <option value="A">A</option>
      </select>
      <select id="sort">
        <option value="default">Default</option>
        <option value="price-asc">Price Asc</option>
      </select>
    `;
    items = [
      { name: 'Apple', category: 'A', price: 10 },
      { name: 'Banana', category: 'B', price: 5 },
      { name: 'Cherry', category: 'A', price: 20 },
    ];
    updateCallback = jest.fn();
  });

  test('filters by search term', () => {
    new Filters(items, updateCallback);
    const searchInput = document.getElementById('search');
    
    searchInput.value = 'app';
    searchInput.dispatchEvent(new Event('input'));
    
    expect(updateCallback).toHaveBeenCalledWith([items[0]]);
  });

  test('filters by category', () => {
    new Filters(items, updateCallback);
    const filterSelect = document.getElementById('filter');
    
    filterSelect.value = 'A';
    filterSelect.dispatchEvent(new Event('change'));
    
    expect(updateCallback).toHaveBeenCalledWith([items[0], items[2]]);
  });

  test('sorts by price', () => {
    new Filters(items, updateCallback);
    const sortSelect = document.getElementById('sort');
    
    sortSelect.value = 'price-asc';
    sortSelect.dispatchEvent(new Event('change'));
    
    expect(updateCallback).toHaveBeenCalledWith([items[1], items[0], items[2]]);
  });
});
