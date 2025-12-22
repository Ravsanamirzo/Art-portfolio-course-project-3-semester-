import API from '../js/api';

global.fetch = jest.fn();

describe('API', () => {
  beforeEach(() => {
    fetch.mockClear();
  });

  test('fetchData returns data on success', async () => {
    const mockData = { id: 1 };
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockData,
    });

    const data = await API.fetchData('test-url');
    expect(data).toEqual(mockData);
    expect(fetch).toHaveBeenCalledWith('test-url');
  });

  test('fetchData returns null on failure', async () => {
    fetch.mockResolvedValueOnce({
      ok: false,
      status: 404,
    });
    
    // Mock console.error to keep output clean
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

    const data = await API.fetchData('test-url');
    expect(data).toBeNull();
    
    consoleSpy.mockRestore();
  });
});
