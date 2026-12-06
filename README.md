# Sahil Sayyed | Developer Portfolio

A personal portfolio website for **Sahil Sayyed**, a Software Development student based in Pune, Maharashtra, India. The site introduces Sahil, shares his background and tech stack, showcases selected projects, and makes it easy to get in touch.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-8-CA4245?logo=reactrouter&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green.svg)

## Features

- **Home** — bold hero section with an introduction, portrait, and calls to action
- **About** — background, education, goals, and a list of explored technologies
- **Projects** — project page with a placeholder that is ready to be populated
- **Contact** — contact details and a message form powered by [FormSubmit](https://formsubmit.co/)
- **Shared layout** — reusable header, footer, and social links across pages
- **Responsive design** — layouts adapt to tablet and mobile screen sizes
- **Dark theme** — high-contrast design with custom display typography
- **SEO metadata** — page title, description, author, theme color, and favicon set in `index.html`

## Tech Stack

| Category | Technologies |
| --- | --- |
| UI | React 19, CSS3, Font Awesome |
| Routing | React Router |
| Build tooling | Vite 8, ESLint |
| Form handling | FormSubmit (no backend required) |
| Typography | BBH Bogle, Roboto Condensed via Google Fonts |

## Pages

| Path | Page | Description |
| --- | --- | --- |
| `/` | Home | Hero introduction with links to projects and contact |
| `/About` | About | Who Sahil is, education, goals, and tech stack |
| `/Project` | Projects | Selected projects (currently a "coming soon" placeholder) |
| `/Contact` | Contact | Contact information and message form |

> Route names are capitalized in `src/App.jsx`, so the URLs are `/About`, `/Project`, and `/Contact`.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 20.19+ or 22.12+ (recommended LTS)
- npm

### Installation

```bash
git clone https://github.com/byteSize-del/My-Portfolio.git
cd My-Portfolio
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`) in your browser.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server with hot reload |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |

## Project Structure

```text
my-portfolio/
├── public/                 Static files served as-is
│   ├── favicon.svg
│   ├── icons.svg
│   └── letter-s.png
├── src/
│   ├── assets/             Images imported by components
│   ├── Components/
│   │   ├── About.jsx       About page content
│   │   ├── Contact.jsx     Contact details and form
│   │   ├── Display.jsx     Project card grid (ready to enable)
│   │   ├── Footer.jsx      Site footer
│   │   ├── Header.jsx      Navigation bar
│   │   ├── Hero.jsx        Home page hero section
│   │   ├── Project.jsx     Projects page
│   │   └── Social.jsx      GitHub, Instagram, and YouTube links
│   ├── Pages/
│   │   └── Home.jsx        Home page composition
│   ├── styles/             Component-specific stylesheets
│   ├── App.jsx             Route definitions
│   ├── index.css           Global styles and design tokens
│   └── main.jsx            Application entry point
├── index.html              HTML shell and SEO metadata
├── eslint.config.js        ESLint configuration
├── package.json
└── vite.config.js          Vite configuration
```

## Customization

- **Personal content** — update the copy in `src/Components/Hero.jsx`, `src/Components/About.jsx`, and `src/Components/Contact.jsx`.
- **Projects** — edit the `projects` array in `src/Components/Display.jsx`, then uncomment `<Display />` in `src/Components/Project.jsx` to render the project grid.
- **Social links** — change the URLs in `src/Components/Social.jsx`.
- **Contact email** — update the address in the `mailto:` link and the FormSubmit `action` in `src/Components/Contact.jsx`.
- **Styling** — colors, spacing, and typography live in the files under `src/styles/`; global tokens are in `src/index.css`.
- **SEO and favicon** — adjust the metadata and icon links in `index.html`.

## Contact Form

The contact form posts directly to FormSubmit, so no server is needed:

```html
<form action="https://formsubmit.co/sahil.dev.me@gmail.com" method="POST">
```

FormSubmit requires the recipient to confirm activation via a one-time email before submissions are delivered. The form also sets `_subject` and `_captcha` hidden fields. If you change the email address, submit the form once and confirm the new activation email.

## Deployment

Create a production build with:

```bash
npm run build
```

Deploy the generated `dist/` folder to any static host (Vercel, Netlify, Cloudflare Pages, GitHub Pages, etc.).

Because routing is handled client-side by React Router, configure a fallback to `index.html` so pages like `/About` load correctly on refresh:

- **Netlify** — add a `public/_redirects` file containing `/* /index.html 200`
- **Vercel** — add a rewrite from `/(.*)` to `/index.html` in `vercel.json`
- **GitHub Pages** — a SPA fallback or hash-based routing is required because GitHub Pages does not support server-side rewrites

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.

## Connect

- **GitHub** — [@byteSize-del](https://github.com/byteSize-del)
- **Instagram** — [@urs.sahill_](https://www.instagram.com/urs.sahill_)
- **YouTube** — [@APEX_BLITZ](https://www.youtube.com/@APEX_BLITZ)
- **Email** — [sahil.dev.me@gmail.com](mailto:sahil.dev.me@gmail.com)

---

© 2026 Sahil Sayyed. All rights reserved.
