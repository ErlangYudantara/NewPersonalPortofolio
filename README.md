\<div align="center">

# Erlang Yudantara — Personal Portfolio

A bento-style portfolio website with dark and light themes, smooth scrolling, a live guestbook, and previews pulled straight from my deployed projects.

[![Live Demo](https://img.shields.io/badge/Live_Demo-erlangyudantara.vercel.app-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://erlangyudantara.vercel.app/)

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?style=flat-square&logo=supabase&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

</div>

<!-- Add a screenshot: save it as docs/preview.png, then remove the comment markers below.
![Portfolio preview](docs/preview.png)
-->

## Pages

| Route | What it shows |
| --- | --- |
| `/` | Hero, featured projects, contact call-to-action, social links, and a Spotify player |
| `/about` | Bio, skills with tech icons, GitHub contribution graph, and a swipeable experience and education carousel |
| `/projects` | All projects in a bento grid with pagination |
| `/certifications` | Certificates in a bento grid with pagination and stats |
| `/contact` | A public conversation where visitors can post, reply, edit, and delete their own messages |

## Features

- **Dark and light mode** with a circular reveal transition that grows from the toggle button.
- **Smooth scrolling** with Lenis, kept in sync with GSAP ScrollTrigger.
- **Word-by-word headings** that animate in on scroll.
- **Card animations** for entrance and hover, built with Motion.
- **Auto-generated previews:** project images come from each deployed link, and certificate images come from Google Drive links. No image files to maintain.
- **Pagination** stored in the URL (`/projects?page=2`), so pages can be shared and the back button works.
- **Flip cards** in a looping drag carousel (Embla) for experience and education.
- **GitHub contribution graph** loaded live for my account.
- **Spotify player** that stays off until a visitor presses play, and keeps playing while navigating between pages.
- **Live conversation** powered by Supabase: anonymous visitors, edit and delete for your own messages, one-level replies, and owner moderation.
- **Responsive layout** with a bottom tab bar on mobile.
- **Accessibility:** keyboard focus styles, labelled controls, and `prefers-reduced-motion` support.

## Tech Stack

**Front end**

[![React](https://skillicons.dev/icons?i=react)](https://react.dev/)
[![Vite](https://skillicons.dev/icons?i=vite)](https://vite.dev/)
[![Tailwind CSS](https://skillicons.dev/icons?i=tailwind)](https://tailwindcss.com/)
[![JavaScript](https://skillicons.dev/icons?i=js)](https://developer.mozilla.org/docs/Web/JavaScript)
[![HTML](https://skillicons.dev/icons?i=html)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS](https://skillicons.dev/icons?i=css)](https://developer.mozilla.org/docs/Web/CSS)

**Libraries**

![React Router](https://img.shields.io/badge/React_Router-CA4245?style=flat-square&logo=reactrouter&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP_+_ScrollTrigger-88CE02?style=flat-square&logo=greensock&logoColor=black)
![Motion](https://img.shields.io/badge/Motion-0055FF?style=flat-square&logoColor=white)
![Lenis](https://img.shields.io/badge/Lenis-111111?style=flat-square&logoColor=white)
![Embla Carousel](https://img.shields.io/badge/Embla_Carousel-6C47FF?style=flat-square&logoColor=white)
![Lucide](https://img.shields.io/badge/Lucide_React-F56565?style=flat-square&logo=lucide&logoColor=white)
![React Icons](https://img.shields.io/badge/React_Icons-E91E63?style=flat-square&logo=react&logoColor=white)

**Back end and services**

[![Supabase](https://skillicons.dev/icons?i=supabase)](https://supabase.com/)
[![PostgreSQL](https://skillicons.dev/icons?i=postgres)](https://www.postgresql.org/)
![Spotify](https://img.shields.io/badge/Spotify_Embed-1DB954?style=flat-square&logo=spotify&logoColor=white)
![Google Drive](https://img.shields.io/badge/Google_Drive-4285F4?style=flat-square&logo=googledrive&logoColor=white)
![Microlink](https://img.shields.io/badge/Microlink_Screenshots-000000?style=flat-square&logoColor=white)

**Tools and hosting**

[![Git](https://skillicons.dev/icons?i=git)](https://git-scm.com/)
[![GitHub](https://skillicons.dev/icons?i=github)](https://github.com/)
[![VS Code](https://skillicons.dev/icons?i=vscode)](https://code.visualstudio.com/)
[![Vercel](https://skillicons.dev/icons?i=vercel)](https://vercel.com/)
[![Figma](https://skillicons.dev/icons?i=figma)](https://www.figma.com/)

## Project Structure

```
src/
├── components/
│   ├── about/            Skills, GitHub graph, journey carousel
│   ├── animation/        SmoothScroll, AnimatedHeading, shared Motion variants
│   ├── certifications/   Certificate cards, grid, hero stats
│   ├── contact/          Conversation, message form, owner login
│   ├── home/             Hero, project cards, social links, music player
│   ├── layout/           Navbar, bottom tab bar, footer, background
│   ├── projects/         Projects hero and grid
│   └── ui/               Button, badges, pagination, theme toggle
├── context/              Music provider (Spotify player lives here)
├── data/                 Editable content: projects, certificates, skills, profile
├── hooks/                useTheme, useMessages, useGithubContributions
├── lib/                  GSAP setup, Supabase client, preview helpers
└── pages/                Home, About, Projects, Certifications, Contact
supabase/
└── schema.sql            Table, policies, and triggers for the conversation
```

## Getting Started

**Requirements:** Node.js 18 or newer.

```bash
# 1. Clone the repository
git clone https://github.com/ErlangYudantara/NewPersonalPortofolio.git
cd NewPersonalPortofolio

# 2. Install dependencies
npm install

# 3. Create the environment file (see below)

# 4. Start the dev server
npm run dev
```

The site runs at `http://localhost:5173`.

### Environment variables

Create a `.env.local` file in the project root:

```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

Without these, the Contact page runs in **demo mode** and keeps messages in your own browser only. The anon key is meant to be public. Row Level Security in `supabase/schema.sql` is what protects the data.

### Supabase setup

1. Create a project at [supabase.com](https://supabase.com/).
2. Go to **Authentication → Sign In / Providers** and enable **Allow anonymous sign-ins**.
3. Go to **Authentication → Users**, add your own account (email and password), and copy its UUID.
4. Open `supabase/schema.sql`, replace the placeholder UUID in the `is_owner()` function with yours, then run the file in the **SQL Editor**.
5. Copy the project URL and anon key from **Project Settings → API** into `.env.local`.

## Editing Content

Most content lives in `src/data/`, so no component changes are needed:

| File | Controls |
| --- | --- |
| `projects.js` | Project list, deploy links, tech badges, and which ones are featured |
| `certificates.js` | Certificates and their Google Drive links |
| `skills.js` | Skill icons in About |
| `journey.js` | Experience and education cards, including the flip side |
| `profile.js` | Bio, email, and GitHub username |
| `socials.js` | Social links |
| `spotify.js` | Spotify playlist link |

**Project images** are generated from each project's `url`. To use your own image instead, add an `image` field, for example `image: "/projects/silfak.jpg"`.

**Certificate images** come from Google Drive. Share each file as **Anyone with the link → Viewer**, then paste the link into `certificates.js`.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Deployment

The site is deployed on [Vercel](https://vercel.com/).

1. Import the repository in Vercel.
2. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` under **Settings → Environment Variables**.
3. Deploy. Every push to `main` redeploys automatically.

`vercel.json` rewrites all routes to `index.html`, so direct links such as `/about` work after a refresh.

## Notes

- Spotify plays 30-second previews for visitors who are not logged in to Spotify in their browser.
- Project and certificate previews are generated by third-party services (Microlink and Google Drive). If one fails to load, the card falls back to a gradient.
- Contribution data comes from a public API for GitHub contributions, so it needs no token.

## Author

**Erlang Yudantara**, web developer.

[![GitHub](https://img.shields.io/badge/GitHub-ErlangYudantara-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/ErlangYudantara)
[![Email](https://img.shields.io/badge/Email-erlangyudantara7@gmail.com-EA4335?style=flat-square&logo=gmail&logoColor=white)](mailto:erlangyudantara7@gmail.com)