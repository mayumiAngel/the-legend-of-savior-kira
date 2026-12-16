<div align="center">

# 救世主キラ伝説 — The Legend of Savior Kira

**Interactive portal inspired by Gothic Baroque aesthetics and the atmosphere of the early 2000s Japanese web.**

[View Project](#) • [Screenshots](#screenshots) • [System Architecture and Logic](#system-architecture-and-logic) • [Technologies and Tools](#technologies-and-tools) • [Technical Learnings](#technical-learnings)

</div>

---

## Screenshots

<p align="center">
  <img src="screenshots/splash.png" alt="Splash Page - Home Screen" width="760" />
</p>

<p align="center">
  <img src="screenshots/home.png" alt="Main Menu" width="760" />
</p>

<p align="center">
  <img src="screenshots/forum.png" alt="Cbox Forum" width="760" />
</p>

<p align="center">
  <img src="screenshots/petition.png" alt="Cbox Forum" width="760" />
</p>

<p align="center">
  <img src="screenshots/commandments.png" alt="Cbox Forum" width="760" />
</p>

## About the Site and Inspiration

**The Legend of Savior Kira** (*救世主キラ伝説 — Portal of the New World Followers*) is a static web application conceived as a themed portal inspired by the aesthetics of the fictional website *"The Legend of Savior Kira"*, featured in the **Death Note** series.

### Style and Visual Direction

* **Web 2000 / Japanese BBS:** Structure inspired by independent forums and portals from the early 2000s, featuring Windows 2000-style beveled buttons (`.web2000-btn`), classic serif typography (Times New Roman and Shippori Mincho) combined with ornate headings (Irish Grover), and an inline SVG Gothic damask background pattern.

* **Gothic Baroque & Pearl:** Color palette built on abyssal black (`#121216`), baroque pearl (`#F0ECE1`), aged silver (`#C8C8CE`), retro blue (`#4A7EFF`), and crimson red accents (`#C9382B`).

* **Audiovisual Immersion:** Custom cursors tailored for every user action and an atmospheric soundtrack generated with Artificial Intelligence featuring a programmed acoustic fallback.

## Folder Structure

```
ambiente-teste/
├── index.html                  # Entry point (Splash Page, Directory, and SPA Forum)
├── README.md                   # Complete project documentation
├── screenshots/                # Screenshots for display in the README
│   ├── tela-inicial.png
│   ├── menu-principal.png
│   └── forum-cbox.png
├── css/
│   ├── global.css              # Theme variables, custom cursors, text selection, and buttons
│   ├── index.css               # Specific styles for the 3 screens in index.html
│   └── pages.css               # Styles for internal pages (Rules and Petitions)
├── img/
│   ├── a-lenda-de-kira.png     # Main emblem (winged heart with SVG fallback)
│   └── pointer-style/          # Transparent 64x64px PNG sprites for cursors
│       ├── pointer-default.png
│       ├── pointer-select.png
│       ├── pointer-text.png
│       └── pointer-loading.png
├── js/
│   ├── main.js                 # Screen control (SPA), Cbox channels, audio, and loading cursor
│   └── suplicas.js             # Petition scroll logic and form validation
├── music/
│   └── tema-kira.mp3           # Themed soundtrack (AI-generated)
└── pages/
    ├── regras.html             # Codes and commandments of the New World
    └── suplicas.html           # Interactive petition submission page

```

## System Architecture and Logic

### 1. Hybrid Navigation (SPA in `index.html` + Static Pages)

The `index.html` file operates as a Single Page Application (SPA) divided into three visual states (`#screen-1`, `#screen-2`, and `#screen-3`), switched via JavaScript (`switchScreenDirect`) without reloading the page:

1. **Splash Page (`#screen-1`):** Minimalist entry screen featuring the central emblem and the ENTER button, responsible for capturing the visitor's first interaction to unlock audio playback in the browser.

2. **Portal Directory (`#screen-2`):** Central hub with links to the forum channels and internal pages (`pages/regras.html` and `pages/suplicas.html`).

3. **Discussion Chamber (`#screen-3`):** Column layout containing a sidebar channel menu and a dynamic `<iframe>` connected to Cbox, switching in real time between Followers' Board and Court of Justice.

> **Query String Navigation:** The system parses URL parameters (`?menu=1` and `?agora=1`) so that return buttons on internal pages take the user directly to the directory or the forum without having to go through the Splash Page again.

### 2. Audio System with Web Audio API Fallback (`KiraSingleAudioPlayer`)

* Plays `music/tema-kira.mp3` once after the user's first gesture, respecting the autoplay blocking policies of modern browsers.

* If the `.mp3` file fails to load or is not found, the class automatically triggers the `playSingleBellFallback()` method, which synthesizes the deep toll of a cathedral bell using pure sine and triangle oscillators from the Web Audio API.

### 3. Baroque Cursor System and Loading States

Configured globally in `css/global.css` with 64×64 px `.png` images and calibrated click coordinates (hotspots):

* **Default (`pointer-default.png` — `4 3`):** Ornate baroque arrow with a white crystal.

* **Interaction (`pointer-select.png` — `32 3`):** Winged cross with a crystal heart for links and buttons.

* **Text (`pointer-text.png` — `4 60`):** Antique metallic quill for text inputs and forms.

* **Loading (`pointer-loading.png` — `32 18`):** Winged heart with gears dynamically activated via the `html.is-loading` class on page load, Cbox channel switching, and form submissions.

## Technologies and Tools

* **Front-end:** Semantic HTML5, CSS3 (Custom Properties, CSS Grid, Flexbox, `::selection`, `user-select`), and Vanilla JavaScript (ES6+, IIFE, DOM Manipulation, Web Audio API) with VS Code as the development environment + AI.

* **External Integration:** Real-time chat widget via Cbox.

* **Image Processing (Python):** Pillow (PIL) library executed in PyCharm for sprite cleanup and resizing.

* **Audio:** Original themed soundtrack generated with Artificial Intelligence.

## Technical Learnings

Throughout the creation and refactoring of this project, several web development and automation concepts were explored and applied in practice:

* **Image Automation and Processing with Python in PyCharm:** Created a script using the Pillow library to remove dark backgrounds with smooth transparency (alpha channel), automatically crop empty margins (`getbbox()`), resize with a high-precision filter (`LANCZOS`) to 64×64 px (respecting the maximum 128×128 px limit supported by browsers for CSS cursors), and apply sharpening (`ImageEnhance.Sharpness`).

## How to Run Locally

1. Clone this repository:

   ```
   git clone https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
   
   ```

2. Navigate to the project folder and open the `index.html` file directly in your browser (or use the Live Server extension in VS Code).