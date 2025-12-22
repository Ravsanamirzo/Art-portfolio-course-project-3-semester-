import Pagination from '../js/pagination';

describe('Pagination', () => {
  let container;
  let items;
  let renderCallback;

  beforeEach(() => {
    container = document.createElement('div');
    container.id = 'pagination';
    document.body.appendChild(container);
    items = Array.from({ length: 25 }, (_, i) => i + 1); // 25 items
    renderCallback = jest.fn();
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  test('initializes correctly', () => {
    const pagination = new Pagination(items, 10, '#pagination', renderCallback);
    pagination.init();
    
    // Should render first page (10 items)
    expect(renderCallback).toHaveBeenCalledWith(items.slice(0, 10));
    expect(pagination.currentPage).toBe(1);
    expect(pagination.totalPages).toBe(3);
  });

  test('navigates to next page', () => {
    const pagination = new Pagination(items, 10, '#pagination', renderCallback);
    pagination.init();
    
    // Find Next button (second button)
    const buttons = container.querySelectorAll('button');
    const nextBtn = buttons[1];
    
    nextBtn.click();
    
    expect(pagination.currentPage).toBe(2);
    expect(renderCallback).toHaveBeenCalledWith(items.slice(10, 20));
  });

  test('updates items correctly', () => {
    const pagination = new Pagination(items, 10, '#pagination', renderCallback);
    pagination.init();
    
    const newItems = [1, 2, 3];
    pagination.updateItems(newItems);
    
    expect(pagination.items).toEqual(newItems);
    expect(pagination.totalPages).toBe(1);
    expect(renderCallback).toHaveBeenCalledWith(newItems);
  });
});
