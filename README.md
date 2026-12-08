# Gianfranco's Portfolio

A static personal portfolio built with HTML, CSS, and small vanilla JavaScript interactions—no frameworks, dependencies, or backend required. Interface clicks and portrait greetings use local MP3 files played in the browser. It is ready to deploy with GitHub Pages and uses a glossy retro window design with the `longhorn.jpg` wallpaper.

## About the content

The portfolio presents Gianfranco's Computer Engineering studies at Universidad Nacional Arturo Jauretche (UNAJ), freelance web development and technical support experience, social media business Impulsar Media, skills, projects, education, certifications, and language proficiency. Sections appear in this order: About Me, Selected Projects, Experience, Technical Skills, Education & Certifications, Languages, and Contact.

The project descriptions come from the supplied profile. Specific repository URLs for Autoclicker, SubastaYa, and Tenis Ahora, as well as LinkedIn, email, and certificate URLs, were not provided, so the page uses clearly marked placeholders instead of inventing those links. The header and contact section link to the real GitHub profile.

The image `Sin título.png` appears centered in the hero at 280 px, inside its retro frame, with a subtle floating animation. Clicking or keyboard-activating the portrait cycles through short greetings and local sound effects, with a brief cooldown and a 20% chance of a surprise on each accepted click. Replace the image or update the `.portrait-image` `src` in `index.html` to use another picture.

Edit `style.css` to change the colors and appearance. The main palette is grouped in `:root` at the top of the file.

## CSS overview

The styles live in `style.css`, linked from the `<head>` of `index.html`. Numbered sections make it easier to find each part:

1. **Palette and typography (`:root`)**: reusable color and font variables.
2. **Background**: full-screen `longhorn.jpg` with a subtle dark overlay for contrast.
3. **Main window**: rounded dark glass panel, highlights, and metallic reflection.
4. **Header**: embossed welcome title, with no monogram icon.
5. **Navigation**: continuous segmented bar inspired by classic website headers.
6. **Hero**: introduction, focus areas, calls to action, and portrait.
7. **Portfolio sections**: profile, experience, skills, education, and languages.
8. **Projects**: project cards with distinct CSS-made preview panels.
9. **Contact and footer**: GitHub links and page footer.
10. **Responsive layout**: adjustments for tablets and phones.
11. **Accessibility**: respects reduced-motion preferences.

## Deploy with GitHub Pages

1. Push `index.html`, `style.css`, `script.js`, `longhorn.jpg`, `Sin título.png`, `click.mp3`, `hi.MP3`, `woof.MP3`, and `oops.MP3` to the repository.
2. Open **Settings → Pages** in GitHub.
3. Under **Build and deployment**, choose **Deploy from a branch**, select the main branch and `/ (root)`, then save.
4. The project site is published at `https://GianfrancoN.github.io/Portfolio-/`. The account root URL without `/Portfolio-/` is a different site and currently returns 404.

No packages or build step are required. Keep the HTML, stylesheet, script, and image assets together in the repository root.
