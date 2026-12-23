# James R. Jobczynski · Professional portfolio

Personal React + Vite portfolio for healthcare strategy, applied AI, analytics, and innovation. The site prioritizes professional identity, experience, academic background and capabilities, with supporting technical projects further down the page.

## Local development

Use Node 22 or newer.

```bash
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

Content lives in `src/profile.js`; components and interaction logic live in `src/App.jsx`; styles are in `src/index.css` and `src/App.css`. Image files are in `public/images/`. The site is responsive, has saved dark/light theme preference, filterable project cards, and expandable project detail and earlier experience.

## Image sources and credits

All display assets are bundled locally. The project screenshots were captured from the publicly accessible course demos on December 23, 2026. Screenshots of educational prototypes are not representations of clinical use.

| Asset | Credit / source | Rights / treatment |
| --- | --- | --- |
| headshot.png | James Jobczynski, provided personal headshot | Included with permission; original image |
| stroke-project.jpg | [ER Bay 3: Stroke Risk Triage](https://jeremytmesser-cpu.github.io/Final_Project/) — Jeremy Messer and James Jobczynski | Project screenshot; educational demonstration |
| judge-model.jpg | [Judge the Model](https://jobczynski1295.github.io/judge-the-model/web/) | Project screenshot |
| explain-model.jpg | [Explain the Model](https://jobczynski1295.github.io/explain-the-model/) | Project screenshot |
| judge-sample.jpg | [Judge the Sample](https://jobczynski1295.github.io/judge-the-sample/) | Project screenshot |
| laboratory.jpg | [Working Inside the Medicinal Chemistry Lab](https://commons.wikimedia.org/wiki/File:Working_Inside_the_Medicinal_Chemistry_Lab_(40108011863).jpg), NIH–NCATS / Daniel Soñé Photography | Public-domain Wikimedia thumbnail, displayed as illustrative research context, unrelated to the AMR project |
| trial.jpg | [Clinical trial for malaria treatment](https://commons.wikimedia.org/wiki/File:Clinical_trial_for_malaria_treatment_(49450846413).jpg), NIAID / NIH | Public domain; illustrative clinical trial image, unrelated to Close to Home |
| uf-campus.jpg | [UF Auditorium2](https://commons.wikimedia.org/wiki/File:UF_Auditorium2.jpg), William M | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/); resized source thumbnail; displayed crop |
| cornell-campus.jpg | [Cornell West Campus from McGraw Tower](https://commons.wikimedia.org/wiki/File:Cornell_West_Campus_from_McGraw_Tower.jpg), Andrew Parmet | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/); resized source thumbnail; displayed crop |

Image credits appear on the relevant cards as well. Institutional and editorial photos are reference imagery, not evidence of attendance at the pictured location or direct participation in the photographed work.

## Deployment

The original GitHub Pages workflow is preserved in `.github/workflows/deploy.yml`. It builds and publishes on pushes to `main`.

The provided update is based on repository ZIP commit `22a14681ed7600cfdb74cc2dfdac2e6d8391c5bd`. Before making changes, clone/fetch your remote and confirm you are working from the current main branch. Do not initialize a new history from this archive or force-push. Copy the updated index.html, README.md, src/App.jsx, src/profile.js, src/index.css, src/App.css and public/images/ directory into your existing checkout. After reviewing and running lint/build, open a branch and pull request. Merge after approval and verify GitHub Actions completes successfully.

```bash
git clone https://github.com/Jobczynski1295/Jobczynski1295.github.io.git
cd Jobczynski1295.github.io
git switch -c portfolio-refresh
# Copy the updated files here (not the ZIP itself, and never node_modules or dist).
npm ci
npm run lint
npm run build
git status
git add index.html README.md src/App.jsx src/profile.js src/index.css src/App.css public/images/
git commit -m "Refresh professional portfolio and showcase applied AI work"
git push -u origin portfolio-refresh
```

The push creates a separate review branch. Open the pull request from portfolio-refresh into main, review the changes, then merge to initiate deployment. Your current live website will remain unchanged until that happens.

The LinkedIn URL and public project links are included. Close to Home is labeled as a supporting contribution and does not include an unverified demo or repository.
