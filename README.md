# AIML Deemed to be University - AIML Department Website

A modern, responsive, and professional multi-page academic website built for **AIML Deemed to be University** (AIML Deemed to be University), highlighting the **Department of Artificial Intelligence & Machine Learning (AIML)**.

---

## 🚀 Key Features

*   **⚡ Premium Loading Screen**: A futuristic spinning AI loader that disappears automatically once the page is fully ready.
*   **🌓 Adaptive Dark Mode**: System-aware and togglable dark theme utilizing HSL CSS variables, saving preferences securely in `localStorage`.
*   **🖼 Image Slider**: Autoplay hero image slider with custom controls, slide indicators, and overlays detailing key AI research labs.
*   **⏰ Live Events Countdown**: Real-time ticker counting down days, hours, and seconds for upcoming student hackathons.
*   **📈 Intersecting Stats Counter**: Smooth counting animation from zero to final statistics (e.g. *98% Placement*) when scrolled into view.
*   **🔍 Live Search & Filter**: Real-time filtering of faculty profiles by name or department dropdowns without reloading.
*   **📂 Local Storage Form Drafts**: Automatically saves form inputs as drafts, preserving user inputs on page reloads.
*   **💡 Last-Viewed Analytics Alert**: Displays specialized content on returning visits based on the user's previously viewed department program.
*   **✉ Toast Notifications**: Clean sliding toast messages providing interactive success/warning feedback upon form validations or downloads.
*   **✨ Scroll animations**: Smooth CSS slide-ups, fades, and zooms triggered dynamically via standard `IntersectionObserver`.

---

## 📂 Project Structure

```
College-Website/
│
├── index.html                  # Main homepage
├── style.css                   # Global styles, layout, and keyframes
├── script.js                  # Global scripts & responsive interactions
│
├── assets/
│   ├── images/
│   │   ├── campus/            # Campus vector SVG illustrations
│   │   ├── faculty/           # HOD & faculty avatars
│   │   ├── departments/       # Department network nodes illustration
│   │   ├── events/            # Hackathon event trophy banner
│   │   └── gallery/           # Gallery visual blocks
│   └── icons/
│       └── aiml_logo.svg      # College shield logo
│
└── pages/
    ├── about.html             # History, messages, and accreditations
    ├── admissions.html        # Intake statistics & validated apply form
    ├── departments.html       # Grid listing 9 university departments
    ├── placements.html        # Placement statistics & alumni success reports
    ├── faculty.html           # Profiles & filterable faculty list
    ├── gallery.html           # Interactive gallery grid with lightbox modal
    ├── events.html            # Event list & registration triggers
    └── contact.html           # Contact details & dynamic inquiry desk
```

---

## 🛠 Tech Stack

*   **HTML5**: Clean, SEO-optimized, semantic structural tags.
*   **CSS3**: Custom HSL color variables, responsive flex/grids, backdrop glassmorphism, animations.
*   **Vanilla JavaScript (ES6)**: Real-time UI filters, countdown modules, Intersection Observers, and localStorage states.

---

## 💻 Running the Project Locally

Since the project is built using purely standard front-end technologies, you do not need to install any external build frameworks or run local servers.

1. Clone or download the directory to your system.
2. Double-click the root `index.html` file to launch it directly in your browser.
3. You can also run it using VS Code extensions like **Live Server** to preview real-time edits.
