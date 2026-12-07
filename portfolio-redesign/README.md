# Tesnim Abdi — Portfolio

A responsive, multi-page portfolio for Tesnim Abdi, a Software Engineering student at Addis Ababa Science and Technology University.

## Live demo

**[View the portfolio](https://tesnimabdi16-netizen.github.io/Portfolio/)**

The site is published to GitHub Pages from this folder using the workflow in `.github/workflows/deploy-portfolio.yml`. For the first deployment, open **Settings → Pages** and set the build and deployment source to **GitHub Actions**. Then open **Actions → Deploy portfolio to GitHub Pages** and choose **Run workflow**.

## Pages

- `index.html` — introduction and featured projects
- `about.html` — background and milestones
- `Skills.html` — education and technical skills
- `project.html` — project summaries
- `media.html` — interests and learning resources
- `contactme.html` — contact links and email form

## Run locally

From the repository root, start a local static web server:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000/portfolio-redesign/`.

The contact form prepares a message in the visitor’s default email application; it does not send or store messages on a server. Fonts are loaded from Google Fonts.

## Project structure

```text
portfolio-redesign/
├── images/
├── about.html
├── contactme.html
├── index.html
├── media.html
├── project.html
├── script.js
├── Skills.html
└── styles.css
```
