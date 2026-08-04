# My Portfolio

A personal portfolio website — built with plain HTML, CSS and JavaScript (no frameworks, no build step), so it's easy to edit and free to host on GitHub Pages.

## ✨ Features
- Sections for About, Education, Certificates, Skills, Projects, Hobbies and Contact
- Live date, time and a session-uptime readout in the hero panel
- Dark mode / light mode toggle — remembers your choice (and respects your system preference on first visit)
- Scroll-triggered animations, hover micro-interactions, smooth scrolling
- Fully responsive (mobile, tablet, desktop)
- All content pulled from **one file** (`js/data.js`) so updates are simple

## 📁 File structure
```
portfolio/
├── index.html          → page structure (you shouldn't need to edit this)
├── css/
│   └── style.css        → all styling, colors, animations
├── js/
│   ├── data.js           → ⭐ EDIT THIS to update your content
│   └── script.js         → renders content + handles theme/clock/animations
├── assets/
│   ├── images/            → profile photo, project screenshots
│   ├── certificates/       → certificate images
│   └── resume/              → your resume PDF
└── README.md
```

## ✏️ How to edit your content
Open **`js/data.js`**. It's a single JavaScript object with clearly labeled sections:

1. `personal` — your name, role, bio, contact info, social links, resume/photo paths
2. `education` — one entry per degree/school (newest first or oldest first, your call)
3. `certificates` — title, issuer, date, credential link, image
4. `skills` — grouped lists of languages, tools, concepts
5. `projects` — title, description, tech stack, GitHub/live links
6. `hobbies` — name, icon keyword, short description

Just edit the text inside the quotes. Keep the commas. Save the file and refresh the page — no rebuild needed.

**Available hobby icons:** `code`, `gamepad`, `music`, `book`, `pen`, `activity`
**Available social keys:** `github`, `linkedin`, `instagram`, `twitter`, `leetcode`, `mail`

## 🖼️ Adding your photo, resume & certificates
1. Drop your photo in `assets/images/profile.jpg` (or update the path in `data.js`)
2. Drop your resume PDF in `assets/resume/resume.pdf`
3. Drop certificate images in `assets/certificates/`
4. Update the matching paths in `js/data.js`

If an image is missing, the page gracefully shows a placeholder label instead of breaking.

## 🎨 Changing colors / fonts
Open `css/style.css` and edit the CSS variables at the top of the file, inside `:root { }` (light mode) and `[data-theme="dark"] { }` (dark mode). Every color on the site is derived from these variables.

## 🚀 Deploying to GitHub Pages
1. Create a new repository on GitHub (e.g. `my-portfolio`)
2. Upload all these files, keeping the folder structure intact
3. In the repository, go to **Settings → Pages**
4. Under "Build and deployment", set **Source** to `Deploy from a branch`, branch `main`, folder `/ (root)`
5. Save — your site will be live in a minute or two at:
   `https://yourusername.github.io/my-portfolio/`

### Or with Git from your computer
```bash
git init
git add .
git commit -m "My portfolio"
git branch -M main
git remote add origin https://github.com/yourusername/my-portfolio.git
git push -u origin main
```
Then enable GitHub Pages as described above.

## 🧩 Notes
- No external accounts, APIs, or build tools required — it's plain static HTML/CSS/JS.
- The contact form opens the visitor's email client with a pre-filled message (no backend needed).
- Works offline once downloaded; only Google Fonts are loaded from the internet.
