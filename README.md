# Web Development Laboratory — Unit-Wise Practicals

This repository contains the complete source code for all five unit-wise practicals (**Set C**) completed as part of the **Web Development: HTML, CSS, and JavaScript** laboratory course.

---

## Course & Submission Details

| Field | Details |
| :--- | :--- |
| **University** | Rungta International Skills University, Bhilai |
| **School** | School of Computer Science and Engineering |
| **Course Name** | Web Development: HTML, CSS, and JavaScript |
| **Course Code** | `RU-100-01-00002-V2` |
| **Practical Set** | Set C (Unit 1 to Unit 5) |
| **Student Name** | Aryan Raj |
| **EEP no** | RU-26-02977 |
| **Faculty** | Mrunmay Ukey |
| **Live Portfolio (Unit 5)** | [https://web-development-practicals.vercel.app](https://web-development-practicals.vercel.app) |

---

## Repository Folder Structure

```text
web-development-practicals/
│
├── README.md                              # Project documentation and practicals overview
│
├── unit-1-practical/                      # Unit 1: HTML Fundamentals
│   └── index.html                         # Personal Profile Webpage
│
├── unit-2-practical/                      # Unit 2: HTML5 Web Page Development
│   └── index.html                         # College Fest Information Page (Rungta Utsav 2026)
│
├── unit-3-practical/                      # Unit 3: CSS Styling & Responsive Design
│   ├── index.html                         # TechStore Product Showcase Webpage
│   └── style.css                          # External stylesheet (Grid, hover effects, media queries)
│
├── unit-4-practical/                      # Unit 4: JavaScript Fundamentals
│   ├── index.html                         # Interactive Student Marks Calculator UI
│   └── script.js                          # Input validation, calculation, grading & DOM logic
│
└── unit-5-practical/                      # Unit 5: Web Hosting & Deployment
    ├── index.html                         # Personal Portfolio Website
    ├── css/
    │   └── style.css                      # Portfolio styles, dark/light theme & responsive layout
    ├── js/
    │   └── script.js                      # Mobile menu, theme toggle & contact form handler
    └── images/
        └── IMG_20261017_055829_116.jpg    # Profile photograph
```

---

## Practicals Overview

| Unit | Folder Location | Project Title | Technologies Used | Purpose |
| :---: | :--- | :--- | :--- | :--- |
| **Unit 1** | [`unit-1-practical/`](./unit-1-practical/) | Personal Profile Webpage | HTML5 | Semantic profile page with bio, education table, image, and contact links |
| **Unit 2** | [`unit-2-practical/`](./unit-2-practical/) | College Fest Information Page | HTML5, Multimedia | Event webpage with internal navigation, image gallery, audio/video, and schedule |
| **Unit 3** | [`unit-3-practical/`](./unit-3-practical/) | Product Showcase Webpage | HTML5, External CSS3 | Responsive 4-card product grid with sale badges and hover transitions |
| **Unit 4** | [`unit-4-practical/`](./unit-4-practical/) | Student Marks Calculator | HTML5, CSS3, JavaScript | Validates 5 subject marks and dynamically computes total, percentage, and grade |
| **Unit 5** | [`unit-5-practical/`](./unit-5-practical/) | Personal Portfolio Website | HTML5, CSS3, JS, Vercel | Structured multi-folder portfolio website deployed live on Vercel |

---

## Detailed Practical Breakdown

### 1. Unit 1 — Personal Profile Webpage
* **Location:** [`unit-1-practical/index.html`](./unit-1-practical/index.html)
* **What it does:** Displays a structured personal profile webpage built purely with semantic HTML5 elements.
* **Key Features:**
  * Uses proper HTML5 document structure with semantic tags (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`).
  * Dedicated sections for Introduction, Educational Qualifications, Interests & Skills, and Useful Links.
  * Includes a profile image with `alt` text and fixed dimensions (`width` and `height`).
  * Displays academic records in a structured HTML `<table>` with `<thead>` and `<tbody>`.
  * Contains external links (GitHub, LinkedIn) with `target="_blank"` and a `mailto:` email link.

### 2. Unit 2 — College Fest Information Page
* **Location:** [`unit-2-practical/index.html`](./unit-2-practical/index.html)
* **What it does:** Presents complete details for **Rungta Utsav 2026** (Annual Technical & Cultural Fest), allowing visitors to jump smoothly between sections and view fest media.
* **Key Features:**
  * In-page navigation menu linking directly to About, Image Gallery, Promo Media, Event Schedule, and Contact sections (plus a Back to Top link).
  * Three-image highlight gallery using `<figure>`, `<figcaption>`, and descriptive `alt` attributes.
  * Embedded HTML5 multimedia using both `<video controls>` and `<audio controls>` elements.
  * Complete event schedule table listing event names, categories, dates, and timings.

### 3. Unit 3 — Product Showcase Webpage Using CSS
* **Location:** [`unit-3-practical/index.html`](./unit-3-practical/index.html) & [`unit-3-practical/style.css`](./unit-3-practical/style.css)
* **What it does:** Showcases four tech gadgets (**TechStore Showcase**) in a clean, e-commerce-style responsive card layout styled with an external CSS file.
* **Key Features:**
  * Styled completely through an external stylesheet (`style.css`) applying typography, colour palette, and CSS box-model properties.
  * Uses **CSS Grid** for uniform card spacing and alignment across four product cards.
  * Smooth hover lift and button transitions using `:hover` pseudo-classes and CSS `transition`.
  * Positioned **Sale / Hot Deal badges** placed over cards using `position: relative` and `position: absolute`.
  * Responsive `@media` queries adapting the layout from 4 columns (desktop) to 2 columns (tablet) and 1 column (mobile).

### 4. Unit 4 — Interactive Student Marks Calculator
* **Location:** [`unit-4-practical/index.html`](./unit-4-practical/index.html) & [`unit-4-practical/script.js`](./unit-4-practical/script.js)
* **What it does:** Takes a student's name and marks for five subjects, validates the entries, and dynamically calculates and displays the result summary on the page.
* **Key Features:**
  * Input fields for Student Name and five subjects (HTML & CSS, JavaScript, Python Programming, Digital Logic, Mathematics).
  * Strict input validation ensuring no blank fields and that all marks fall strictly between `0` and `100`.
  * Event handling via `addEventListener()` for both **Calculate** and **Reset** buttons.
  * Dedicated JavaScript functions for total/percentage calculation and conditional `if / else if` grading (`A+`, `A`, `B`, `C`, `D`, `F`).
  * Dynamic DOM updates showing the student's name, total marks out of 500, percentage, grade badge, and Pass/Fail status.

### 5. Unit 5 — Personal Portfolio Website (Web Hosting & Deployment)
* **Location:** [`unit-5-practical/`](./unit-5-practical/) (`index.html`, `css/style.css`, `js/script.js`, `images/IMG_20261017_055829_116.jpg`)
* **Live Website URL:** [https://web-development-practicals.vercel.app](https://web-development-practicals.vercel.app)
* **What it does:** Serves as a live, interactive personal portfolio website showcasing introduction, technical skills, featured projects, and contact options.
* **Key Features:**
  * Cleanly organized directory structure separating stylesheets (`css/`), scripts (`js/`), and media assets (`images/`).
  * Interactive **Dark / Light theme switcher** and mobile hamburger navigation menu powered by JavaScript.
  * Working contact form with live confirmation feedback on submission.
  * Connected directly to GitHub and deployed live on **Vercel** with `unit-5-practical` configured as the root directory.

---

## How to Run Locally

1. Clone or download this repository:
   ```bash
   git clone [https://github.com/aryanrajsah/web-development-practicals.git](https://github.com/aryanrajsah/web-development-practicals.git)
   ```
2. Open any practical folder (`unit-1-practical` through `unit-5-practical`).
3. Double-click `index.html` inside that folder to view it in any modern web browser.

