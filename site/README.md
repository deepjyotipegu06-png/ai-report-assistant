# AI Research and Report Writing Assistant

A clean, responsive, four-page website that lets users enter research details and
generate structured, AI-written reports — built with plain HTML, CSS, and JavaScript.
No frameworks, no dependencies, no build step required.

---

## 📁 Project Structure

```
ai-report-assistant/
├── index.html        ← Home page — introduction and feature overview
├── research.html     ← Research form — enter topic and generate a report
├── report.html       ← Sample report — static example of a full AI report
├── contact.html      ← Contact page — form to send a message
├── css/
│   └── style.css     ← All styles (navigation, forms, cards, report layout)
├── js/
│   └── script.js     ← Navigation toggle, form validation, report generator
└── README.md         ← This file
```

---

## 🚀 Getting Started

### Option 1 — Open Locally (No Server Needed)

1. Download or clone the repository.
2. Open `index.html` in any modern web browser (Chrome, Firefox, Edge, Safari).
3. Navigate between pages using the top navigation bar.

```bash
git clone https://github.com/your-username/ai-report-assistant.git
cd ai-report-assistant
# Then open index.html in your browser
```

### Option 2 — GitHub Pages (Free Hosting)

1. Push the project to a GitHub repository.
2. Go to **Settings → Pages** in your repository.
3. Under **Branch**, select `main` and `/ (root)`, then click **Save**.
4. Your site will be live at `https://your-username.github.io/ai-report-assistant/`.

---

## 📄 Pages

| Page | File | Description |
|------|------|-------------|
| Home | `index.html` | Title, description, feature cards, and how-it-works steps |
| Research | `research.html` | Form to input topic, subject, word count, and report type |
| Sample Report | `report.html` | Pre-written example report with all standard sections |
| Contact | `contact.html` | Contact information and message form |

---

## ✨ Features

- **Responsive Design** — Works on mobile, tablet, and desktop
- **Mobile Navigation** — Collapsible hamburger menu on small screens
- **Report Generation** — JavaScript simulates AI report output based on form inputs
- **Form Validation** — Inline error messages guide the user before submission
- **Clean Blue-and-White Theme** — Professional, accessible colour palette
- **Accessible Markup** — Semantic HTML5, ARIA attributes, skip-friendly structure
- **Beginner-Friendly Code** — Every file is heavily commented for learning

---

## 🛠️ Technologies Used

| Technology | Purpose |
|------------|---------|
| HTML5 | Page structure and semantic markup |
| CSS3 | Styling, layout (Flexbox, Grid), animations |
| JavaScript (ES6) | Navigation toggle, form validation, report generation |

No external libraries, frameworks, or build tools are required.

---

## 📝 How Report Generation Works

1. The user fills in the Research Form (`research.html`).
2. JavaScript validates all four fields (topic, subject, word count, report type).
3. On success, a 1.5-second simulated AI delay is shown with a spinner.
4. The `displaySampleReport()` function in `js/script.js` builds a formatted HTML
   report dynamically and injects it below the form.
5. The page smoothly scrolls down to show the report.

> **Note:** The report content is a template-based sample for demonstration purposes.
> To connect a real AI model (e.g. OpenAI GPT), replace the `displaySampleReport()`
> function with a `fetch()` call to your chosen API.

---

## 🔧 Customisation

| What to change | Where |
|----------------|-------|
| Colour scheme | `css/style.css` — update `#1a73e8` and `#0d47a1` |
| Site name / brand | All HTML files — update the `.nav-brand` text and `<title>` |
| Report template | `js/script.js` — edit the `displaySampleReport()` function |
| Contact email | `contact.html` — update the `href="mailto:…"` link |
| Footer text | All HTML files — update the `<footer>` section |

---

## 📜 Licence

This project is released under the [MIT Licence](https://opensource.org/licenses/MIT).
You are free to use, modify, and distribute it for personal or commercial projects.

---

## 🤝 Contributing

Pull requests and suggestions are welcome!

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-improvement`
3. Commit your changes: `git commit -m "Add my improvement"`
4. Push to the branch: `git push origin feature/my-improvement`
5. Open a Pull Request

---

*Built with ❤️ using plain HTML, CSS, and JavaScript — no frameworks needed.*
