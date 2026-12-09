# Stonewall

*Christopher Street, 1969* is a choose-your-own-path story about the Stonewall uprising. It is a static website with no build step.

## Run it locally

Open `index.html` in a browser, or serve the folder:

```
npx serve .
```

## Deploy to GitHub Pages

1. Push this repository to GitHub.
2. In the repository, go to **Settings > Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**, choose `main` and `/ (root)`, then save.
4. The site appears at `https://<your-username>.github.io/<repository-name>/`.

## Edit the story

All scenes, quotations and people are in `js/story.js`. After editing, check that every choice leads somewhere:

```
node tools/validate.js
```

## Accuracy

Quotations were checked against Wikipedia's "Stonewall riots" article, which cites the original books and reports. Cite the original sources in your presentation. The list is in the "Sources" section at the bottom of the page.
