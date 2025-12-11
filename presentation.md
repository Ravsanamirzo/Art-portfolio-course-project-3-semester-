# Project Presentation: ArtPortfolio Web Application

**Student Name:** Ravsana Mirzo
**Course:** JavaScript Front-End Development

---

## 1. Introduction

**Task Description:**
The objective was to build a comprehensive portfolio web application for an artist, designer, or photographer. The application serves as a platform to showcase work, sell products, and allow clients to book private appointments.

**Key Goals:**
- Develop a responsive, multi-page website using semantic HTML and Sass.
- Implement dynamic functionality using vanilla JavaScript (ES6+).
- Simulate backend interactions using Fetch API and JSON data.
- Ensure high code quality through linting and unit testing.

---

## 2. Body

### Architecture & Technology Stack

The project follows a component-based architecture:

-   **HTML:** Semantic tags (`<header>`, `<nav>`, `<main>`, `<article>`) ensure accessibility and SEO structure.
-   **CSS (Sass):** The BEM (Block Element Modifier) methodology is strictly followed for maintainable styles.
    -   `_variables.scss`: Stores colors, fonts, and breakpoints.
    -   `_mixins.scss`: Reusable patterns for media queries and flexbox layouts.
    -   `_layout.scss`: Global structures like header, footer, and grid.
    -   `_components.scss`: Modular styles for buttons, cards, and forms.
-   **JavaScript:** Modular ES6 classes separate concerns:
    -   `api.js`: Handles data fetching and error propagation.
    -   `gallery.js` & `filters.js`: Manage data display and manipulation.
    -   `booking.js`: Logic for the appointment system.

### Key Features & Implementation

#### 1. Responsive Design
The layout adapts seamlessly from mobile to desktop using Flexbox and CSS Grid. A "Burger Menu" appears on mobile devices, while a full navigation bar is shown on desktops.

#### 2. Dynamic Gallery & Shop
Data is loaded asynchronously from `products.json` and `gallery.json`.
-   **Gallery:** Displays images in a uniform 300x300px grid using `object-fit: cover` to handle varying aspect ratios without distortion.
-   **Pagination:** Custom logic splits content into pages of 10 items.
-   **Filtering & Sorting:** Users can filter by category/size and sort by price/name in real-time.

#### 3. Booking System
A dedicated booking page allows users to view available slots.
-   **Logic:** Javascript checks `appointments.json` for availability and prevents double-booking (simulated via LocalStorage validation).

#### 4. Error Handling
A centralized `ErrorHandler` class catches failures (e.g., API errors, validation issues) and displays user-friendly notifications at the top of the screen.

### Testing & Quality Assurance

-   **Jest:** Unit tests cover core logic classes (`Slider`, `Pagination`, `Filters`, `API`).
-   **Linting:** `ESLint` ensures code consistency (Airbnb style), and `Stylelint` enforces CSS best practices.

---

## 3. Conclusion

**Summary:**
The ArtPortfolio application successfully meets all technical requirements, delivering a robust, performant, and user-friendly experience. It demonstrates proficiency in modern front-end workflows, including build tools, testing, and modular architecture.

**Challenges Solved:**
-   **State Management:** Coordinating filters, sorting, and pagination required careful state management within the `Gallery` class.
-   **Asynchronous Testing:** Configuring Jest to handle ES Modules and async/await required specific Babel setup.

**Technologies Used:**
-   HTML5, Sass (SCSS)
-   JavaScript (ES6 Modules)
-   Jest, ESLint, Stylelint
-   NPM, Git

---
*Note: This markdown content can be exported to PDF for the final submission.*
