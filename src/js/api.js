import ErrorHandler from './errors.js';

export default class API {
  static async fetchData(url) {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('API Error:', error);
      ErrorHandler.displayError(`Failed to load data: ${error.message}`);
      return null;
    }
  }
}
