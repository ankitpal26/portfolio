# Ankit Pal | Java Backend Developer

React 18, Vite, Tailwind CSS, Lucide React, React Icons and locally bundled Inter. Use Node.js 22.12+ and npm.

## Local preview

From the directory containing package.json, run

    npm ci
    npm run dev

Open the URL printed by Vite. Stop with Ctrl+C. To test the static build, run

    npm run build
    npm run preview

## Customization

- Edit src/data.js for profile, contact links, jobs, skills, projects and services. Project entries accept optional repoUrl and demoUrl fields. Use public URLs only. The project previews illustrate service architecture.
- Update index.html for SEO and sharing text. Replace public/ap.svg for the logo and favicon. Replace public/Ankit-Pal-Resume.pdf when the profile changes. Check the résumé, public contact details and project descriptions before publishing.
- src/App.jsx contains the page, navigation, sample Java and email form. The output button previews the sample's return value locally. It does not execute arbitrary Java. The form validates fields and opens a mailto draft. Visitors send it through their own mail app.
- src/style.css contains theme variables, breakpoints and reduced-motion styles. The default is dark. The browser saves the selected theme under ap-theme.
- src/Projects.jsx keeps additions in the current browser under ankit_portfolio_custom_projects_v1. To publish a project, add it to src/data.js.
- src/GithubPanel.jsx reads the account from the GitHub profile URL. It fetches public profile, repository and activity data on approach to the section, caches for 30 minutes and shows saved data if a refresh fails. Stars are summed across public owned repositories. Missing public events are omitted. No credentials are needed. Never put API secrets in frontend files.

## Deployment

The existing GitHub Pages workflow publishes dist on pushes to main or manual dispatch. Choose GitHub Actions as the Pages source in repository settings. Vite uses relative asset paths for project subdirectories. For Vercel or Netlify, use the repository root, Node 22.12 or newer, npm run build and output directory dist. No server functions or environment variables are required.
