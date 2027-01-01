# Grasdouble — Sites & projets

A React project gallery configured from a local JSON file.

## Run locally

Install the pinned tool versions with asdf, then install dependencies and start the development server:

```sh
asdf install
pnpm install
pnpm dev
```

The development and preview servers listen on localhost only. Add `--host` (`pnpm dev --host`) to reach them from another device on a trusted network.

Run `pnpm test` to execute the project-filter tests. `.github/workflows/ci.yml` runs tests and a production build on pull requests and pushes to `main`; it validates workflow files with the shared `Lufa-CICD` actions.

## GitHub Pages deployment

`.github/workflows/deploy.yml` is separate from CI. It runs only after a successful push-triggered CI run on the default branch, then rebuilds that exact tested revision and deploys it to GitHub Pages.

In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions** and configure the custom domain under **Pages → Custom domain**. Point the domain's DNS records to GitHub Pages as instructed by GitHub. Vite uses its default root base path, so assets work at the custom domain root.

## Google Analytics

The site initializes GA4 with its Measurement ID in `src/main.jsx`. The ID is public and can be committed to the application.

The site sends the default `page_view` event and a `link_click` event for clicked links. Each click includes `link_id`, `link_text`, `link_url`, `link_domain`, and `link_location`; project links have stable IDs such as `<project-id>_website` and `<project-id>_repository`. Links in the highlight section use `<project-id>_highlight_website` and `<project-id>_highlight_repository`.


## Data and site links

The displayed projects are maintained in `src/projects.json`; the application does not query GitHub at runtime. Each entry contains a string `id`, a numeric `index`, a display `name`, bilingual `description` text, and `tags`. Search uses project names, descriptions, and tags; it ignores case and accents and matches every word in any order. Press ⌘K (Ctrl+K outside Apple platforms) to focus the search field. Filters use tags.

Projects are displayed by `index`, highest first. The position of an entry in the file has no effect. Indexes run from 1 to the number of entries, with no gap or duplicate, hidden projects included; `pnpm test` checks this.

- A new project takes the highest index + 1, so it appears first.
- To put a project at a specific place, count that place among the visible cards from the top ("second" means the second card, not `index: 2`), then renumber the other entries so the sequence stays complete.
- After removing a project, renumber the entries to close the gap.

`src/highlights.json` lists the `id` of the projects to show in the highlight section above the full list. The section shows one project at a time, in list order, starting with the first entry. It advances every 6 seconds and visitors can pick a project by name. Autoplay pauses on hover, keyboard focus or the pause button, and is disabled when the system asks for reduced motion. It holds at most three distinct, visible projects; `pnpm test` checks this. Highlighted projects also stay in the full list, and search and filters do not affect the section. An empty list (`[]`) removes it.

Set the optional `"hidden": true` field to keep a project in the file without showing it in the gallery, search results, project count, or tag filters. Omit the field or set it to `false` to show the project. Hidden projects are still included in the site's client-side data.

Add each project's preview image as `public/images/projects/<id>.webp`, using the string `id` from the JSON. For example, `Lufa-Design-System` uses `public/images/projects/Lufa-Design-System.webp`. Cards show their styled fallback when an image is not present.

Provide at least one public link. For a private repository with a public site, set `siteUrl` and omit `repositoryUrl`; the card links only to the website. For a project without a published site, omit `siteUrl` or leave it empty; the card links to `repositoryUrl` instead.
