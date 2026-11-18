# Usage Lens: download page

Static site (no build step, no third-party requests, no analytics) for [Usage Lens](https://github.com/ahmedhussainmv/usage-lens-mac). Served with GitHub Pages from the `main` branch.

- `index.html`: landing page with downloads, screenshots, privacy summary and changelog.
- `latest.json`: the update feed read by the app's *Check for updates* button. Keep `version` equal to the newest published release; `url` must point at the app repository or this site.
- `img/`: screenshots made with the app's `--demo` mode (generated data only).

## Releasing a new version

1. Publish the release in the app repository (see its `RELEASING.md`).
2. Update `latest.json` and the *What's new* section in `index.html`.
3. Commit and push to `main`.
