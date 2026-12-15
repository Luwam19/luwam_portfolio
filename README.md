# Luwam Asmelash — Angular 21 portfolio

## 1. Run on your Mac

Install Node.js 24 and VS Code. Unzip the archive, then open the folder containing package.json in VS Code. Use Terminal → New Terminal.

```sh
node -v
npm ci
npm start
```

Open http://localhost:4200. Keep the terminal running. Press Control+C to stop. No global Angular CLI is required.

## 2. Make your first edits

1. In src/app/home.html change the introduction beneath Senior Angular Developer. Save and check the page.
2. In src/styles.css change the .primary background. Try #a9f7df. Check the result on a narrow screen.
3. In src/app/projects.ts edit a project's lead. Both the homepage and project page use it. Keep the original slugs to preserve links.
4. In src/app/priority-demo.ts find the sample array. Try [1, 2, 3], then [1, 1, 23]. The signal recomputes messages using src/app/priority.ts.
5. In src/main.ts review the lazy-loaded routes. Follow the index input in src/app/project.ts to see how each case study is selected.
6. Review the public PDF, contact details, employment dates and project descriptions before sharing. The email form opens a draft in the visitor's mail app. It has no server. The projects describe work at Citi. The sample priorities are fictional.

## 3. Check and push

Run npm test and npm run build. In GitHub create an empty repository named luwam-portfolio. A private repository can keep your source private. Replace YOUR-USERNAME below.

```sh
git init
git add .
git commit -m "Build Angular portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/luwam-portfolio.git
git push -u origin main
```

## 4. Deploy

Open https://vercel.com/new and import the repository. Use the folder containing angular.json as the root. Select Angular and Node 24. The included vercel.json sets npm run build, dist/portfolio/browser and a rewrite for project links. Deploy and copy the production domain. In a private window check the homepage, resume download, menu, email draft and a direct refresh on /projects/financial-imports.

## 5. Add the verified link to your résumé

In Word add Portfolio next to LinkedIn. Select Portfolio, press Command+K, paste the full production URL and export a PDF. Test the link. To update the downloadable copy, save a phone-free PDF as public/Luwam-Asmelash.pdf. Commit and push changes.

```sh
git add .
git commit -m "Update portfolio and resume"
git push
```
