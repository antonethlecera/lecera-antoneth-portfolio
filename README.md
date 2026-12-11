# Antoneth C. Lecera - JSON-Driven Personal Portfolio

**Author:** Antoneth C. Lecera (BSIT, Caraga State University)
**Course:** IT 110 - Final Project (Section CSFV1)

- **GitHub repository:** https://github.com/antonethlecera/lecera-antoneth-portfolio
- **Live site (GitHub Pages):** https://antonethlecera.github.io/lecera-antoneth-portfolio/

## Description

A personal portfolio website with a flat dark slate and soft rose design (solid colors only, no gradients or shadows) (a light theme is available with the toggle). It presents my profile, skills, projects, education, and contact links. All of the content is stored in one JSON file (`data/portfolio.json`). JavaScript loads the file with `fetch()` and builds the page, so changing the JSON file changes the website without editing the HTML or the rendering code.

## Technologies

- HTML5 (semantic elements: `header`, `nav`, `main`, `section`, `article`, `figure`, `footer`)
- CSS3 (Flexbox, Grid, CSS variables, media queries)
- Fonts: Plus Jakarta Sans and JetBrains Mono, loaded from Google Fonts (the site falls back to system fonts if they cannot load)
- Vanilla JavaScript (Fetch API, DOM manipulation)
- JSON (static data source)
- GitHub and GitHub Pages (version control and hosting)

No frameworks or libraries are used.

## Features

- Content loaded from `data/portfolio.json` with `fetch()`, with a response check and `try/catch` error handling
- Loading message while the data is retrieved, and a visible error message with a "Try again" button if loading fails
- Sections rendered from JSON: Home, About, Skills, Projects, Education, Contact, and Footer
- More than three arrays rendered with loops (skills, projects, education, social links, interests, highlight numbers)
- Interactive features:
  1. Dark / light theme toggle (dark is the default; the visitor's choice is remembered)
  2. Mobile navigation menu
  3. Project filter by technology (buttons are created from the JSON data)
  4. Live project search box with a project count
  5. Back-to-top button
  6. Navigation link highlights the section being read
  7. "Copy email" button in the Contact section
- Responsive layout for desktop, tablet, and mobile, with no horizontal scrolling
- Keyboard-friendly (skip link, visible focus outlines) and image alt text


## Folder Structure

```
Lecera_Antoneth_CSFV1/
├── index.html
├── README.md
├── data/
│   └── portfolio.json
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── profile.jpg
    ├── project1.jpg
    ├── project2.jpg
    └── project3.jpg
```

## Run Locally

The page loads a JSON file, so open it through a web server instead of double-clicking `index.html`.

- **VS Code:** install the "Live Server" extension, then right-click `index.html` and choose "Open with Live Server".
- **Python:** run `python -m http.server 8000` in this folder, then open http://localhost:8000/

## How the Data Works (JSON -> fetch -> DOM)

1. `index.html` contains only the page structure and empty containers.
2. `js/script.js` calls `fetch('data/portfolio.json')` and checks that the response is OK.
3. The response is parsed with `response.json()`.
4. Functions loop over each list (`skills`, `projects`, `education`, `socialLinks`) and create the elements with the DOM.

## Add a New Project (Data-Driven Test)

Open `data/portfolio.json`, add an object like this inside the `"projects"` list (remember the comma between items), save, and refresh the page:

```json
{
  "title": "My New Project",
  "type": "Class Exercise",
  "description": "A short description of the project.",
  "image": "images/project1.jpg",
  "imageAlt": "Describe the image here",
  "technologies": ["HTML", "CSS"],
  "link": "[https://github.com/antonethlecera](https://github.com/antonethlecera)",
  "linkLabel": "View project"
}