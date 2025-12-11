# ArtPortfolio Web Application

A complete front-end portfolio application for an Artist/Designer/Photographer. This project allows users to view information about the artist, browse their work in a gallery or shop, filter and sort items, and book appointments.

## Features

- **Semantic HTML5 & BEM:** Accessible, structured markup using BEM naming conventions.
- **Sass (SCSS):** Modular styles with variables, mixins, and flexbox/grid layouts.
- **Responsive Design:** Fully adaptive layout for all devices without horizontal scrolling.
- **JavaScript (ES6+):** Modular JS components using ES Modules.
- **Mock API:** Data loading simulated via `fetch` from local JSON files.
- **Dynamic Content:**
  - **Slider:** Autoplay image slider on the homepage.
  - **Gallery:** 300x300px grid with object-fit for various image sizes.
  - **Products:** Shop page with pagination (10 items/page), sorting, and filtering.
  - **Booking:** Calendar interface for scheduling appointments.
- **Contacts:** Page with embedded Google Map.
- **Quality Assurance:**
  - ESLint (Airbnb Base)
  - Stylelint (Standard)
  - Jest Unit Tests (100% coverage of core logic)

## Project Structure

```
/src
  /html       # HTML pages
  /scss       # Sass source files
  /css        # Compiled CSS
  /js         # JavaScript modules
  /data       # JSON data files
  /tests      # Jest unit tests
```

## Getting Started

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd js-course-project
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Compile Styles:**
    ```bash
    npm run compile
    ```

4.  **Run Tests:**
    ```bash
    npm test
    ```

5.  **Lint Code:**
    ```bash
    npm run lint
    ```

6.  **Run Application:**
    Open `src/html/index.html` in your browser (or use a local server like Live Server).

## Technologies Used

- HTML5
- CSS3 (Sass)
- JavaScript (ES6+)
- Jest
- ESLint
- Stylelint
- NPM

## Author

Ravsana Mirzo
