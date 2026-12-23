# Ankit Pal | Portfolio

Use Node.js 22.12+ and Git. Open CMD in the folder containing package.json.

    npm install
    npm run dev

Open the local URL shown in CMD. Stop with Ctrl+C. Review PROFILE in src/App.jsx before publishing. Remove unwanted contact details from the source and the associated contact links. The form opens the visitor's email app.

## Publish

Create an empty public portfolio repository on GitHub. Under Settings → Pages choose GitHub Actions as the source. If Pages requires a first commit, set it after pushing and rerun Publish portfolio under Actions.

    npm run build
    git init -b main
    git add .
    git commit -m "Launch portfolio"
    git remote add origin https://github.com/ankitpal26/portfolio.git
    git push -u origin main

Check Actions for the deployment URL. Sign in to GitHub if prompted.

## Updates

Edit DEFAULT_ARCHIVE_PROJECTS in src/App.jsx to share projects with everyone. Projects added in the browser stay in that browser's local storage.

    npm run build
    git add src
    git commit -m "Update portfolio projects"
    git push

Each push to main triggers a new deployment.
