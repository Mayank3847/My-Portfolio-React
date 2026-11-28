# Mayank Shekhar — Portfolio

Personal portfolio of **Mayank Shekhar**, Software Engineer at Ethara AI and Full Stack (MERN) developer.

## Sections
Home · About · Experience · Skills · Projects · Education · Achievements · Contact

## Tech stack
- React 19 + Vite 7
- Plain CSS design system in `src/styles/global.css` (mobile-first, 320px → 1440px+)
- react-typed, react-icons, lucide-react, Font Awesome
- EmailJS (`@emailjs/browser`) for the contact form
- Deployed on Netlify (`netlify.toml`)

## Run locally
```bash
npm install
npm run dev      # start dev server
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Updating content
- **Resume:** replace `public/Mayank_Shekhar_Resume.pdf` (keep the same filename).
- **All personal details, experience, skills, education, achievements:** `src/data/profile.js`
- **Projects:** `src/data/projects.js` (category: fullstack | frontend | mini, `featured: true` to pin)
