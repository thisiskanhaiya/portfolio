# Kanhaiya Gawade — Portfolio

A responsive personal portfolio built with Vue 3, Vite, TypeScript, and plain CSS.

## Run locally

```sh
npm install
npm run dev
```

## Add a project

Edit `src/data/projects.ts` and add an object to the `projects` array:

```ts
{
  title: 'A project name',
  summary: 'A short, accurate description.',
  tech: ['TypeScript', 'Playwright'],
  status: 'Personal', // Professional, Personal, or Exploring
  githubUrl: 'https://github.com/your-name/your-project',
  demoUrl: '',
}
```

Use an empty string for a link you do not want to publish; its button stays hidden. Only add
links and project details that are safe to share publicly. The professional work cards intentionally
have no code or demo links.

## Personal assets and contact links

- Put your portrait at `public/profile.jpg`.
- The hero's download button serves `public/resume.pdf`; replace it when you have an updated copy.
- Fill in `email`, `linkedIn`, and `github` in `src/data/profile.ts`. Empty values are not shown.

## Deploy to GitHub Pages

The GitHub Actions workflow builds the site with the `/portfolio/` Vite base path and deploys
the `dist` output to GitHub Pages. Enable GitHub Actions as the Pages build and deployment source
in the repository settings.