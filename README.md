# Mind Melt – React + Vite + Tailwind CSS

A simplified React rebuild of the supplied Mind Melt USERDES prototype.

## Live demo

https://kaiokenthousan-ship-it.github.io/RoworkedUserdes/

The site is deployed to GitHub Pages on each push to `main`.

## Run
1. Install Node.js LTS.
2. Open this folder in VS Code.
3. In the terminal, run:

```bash
npm install
npm run dev
```

4. Open the local URL shown by Vite (usually http://localhost:5173).

## Included requirements
- React + Vite + Tailwind CSS
- Reusable components: Navbar, Hero, ProjectCard, Footer
- Props pass project data and click handlers from App to child components
- Project objects are stored in an array and displayed with `.map()` and unique `key` values
- `useState` controls search, category filter, likes, add-project form, and theme toggle
- Responsive layout and controlled form validation

## GitHub: three meaningful commits
Create a **public** repository on GitHub first. In the VS Code terminal, run:

```bash
git init
git add package.json index.html vite.config.js tailwind.config.js postcss.config.js .gitignore
git add src/main.jsx src/components
git commit -m "Set up Vite React project and reusable components"

git add src/App.jsx
git commit -m "Add dynamic projects search filters and interactions"

git add src/index.css README.md
git commit -m "Style responsive Mind Melt app and add setup guide"

git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/mind-melt-react.git
git push -u origin main
```

Replace the remote URL with your own public repository URL. Do not upload `node_modules` or `dist`.
