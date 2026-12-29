# Luwam Asmelash | Angular 21

Use Node 24. Run npm ci, npm test, npm run build and npm start. Visit http://localhost:4200/dashboard.

## Engineering decisions

The four Citi case studies describe professional experience. The dashboard is an independent illustration using fictional data. It does not contain internal code or connect to a financial system.

- src/app/projects.ts supplies both the cards and case study routes.
- src/app/dashboard.ts holds immutable row updates in a signal. Filtered rows determine totals, chart scaling and the report. A row can leave the below-forecast view when it meets its target. Invalid rows remain visible for correction.
- src/app/finance.ts validates imports before replacing the table. Excel files are parsed locally on demand. Use the public/sample.xlsx template with up to 100 fictional projects and whole dollar amounts. CSV exports are reports with an extra variance column.
- npm test runs the finance and priority rules. Check phone and desktop layouts, workbook import, negative inputs, reset and CSV download before release.
- The contact form opens the visitor's email app. No server keys are needed.

## Update your existing repository

Back up local edits first. If using the patch, put it in Downloads and run git apply --check ~/Downloads/Portfolio-Review.patch from the repository root. If successful run git apply ~/Downloads/Portfolio-Review.patch. Alternatively copy the extracted project contents into your existing repository, preserving .git. Use only one method.

Verify dates in src/app/home.html and public/Luwam-Asmelash.pdf. Run the commands above, then review git status. Commit and push the changes to your connected branch. Vercel uses dist/portfolio/browser. Check /dashboard and a direct project link after deployment.
