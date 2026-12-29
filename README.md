# uor-foundation.github.io

![UOR Foundation Prism of Refraction banner](docs/assets/prism-of-refraction.webp)

**Keeps old `https://uor-foundation.github.io/<name>/` addresses working after a
repository is renamed, folded into another repository or archived.**

GitHub does not redirect a project site when its repository is renamed or
transferred. Any address under `uor-foundation.github.io` that no project
site claims is served from this repository, and only from a repository with
exactly this name. That is why it exists, and why it cannot be merged into
another repository or renamed.

## What it serves

| Address | Result |
| --- | --- |
| `/` | Opens the [Foundation website](https://uor.foundation/). |
| `/<former-site>/` | A landing page that opens the site's new home. One directory per former site, each holding an `index.html`. |
| `/<former-site>/<anything>` | [`404.html`](404.html) opens the same path in the last published build where the archive still serves one, otherwise the new home. |
| `/UORust/install.sh`, `/UORust/install.ps1`, `/UORust/LICENSE-MIT` | Exact copies of the Lifters installers and their license, for commands that still fetch the old address. |
| `/<Live-Site>/…` spelled with other capitalisation | `404.html` opens the same page under the site's exact name. Project site paths are case sensitive. |

A live project site always wins over a directory here with exactly the same
name. Pages here are static: a landing page answers with status 200 and a
meta refresh, and anything `404.html` handles answers with status 404 and
redirects in the browser. A program that fetches a file gets only what is
committed here, which is why the installers are copies.

## Add a former site

1. Add `<name>/index.html`, copying an existing landing page.
2. Add the lower-case name to `moved` in `404.html`. Add it to `kept` too if
   `https://the-uor-foundation-archive.github.io/<name>/` still serves it.
3. Add its row to `former` in [`tests/legacy-paths.mjs`](tests/legacy-paths.mjs).
4. When a live project site is added, renamed or retired, update `sites` in
   `404.html` and the same list in the tests.

Refresh the `UORust/` copies and their digests in
[`tests/lifters-redirect.mjs`](tests/lifters-redirect.mjs) together.

## Verify

```sh
node --test tests/store-redirect.mjs tests/lifters-redirect.mjs tests/legacy-paths.mjs
LIVE=1 node --test tests/deployed.mjs   # after publication: published bytes equal HEAD
```

GitHub Pages publishes the `main` branch root on every push to `main`. To
undo a change, revert its commit on `main`; the previous pages are published
again by the next build.

## Other contents

The repository was created from the Foundation
[template](https://github.com/UOR-Foundation/template). Its governance files,
`seed/` and the tests under `tests/neutral-template/` and `tests/producer/`
come from there; see [VERIFICATION.md](VERIFICATION.md).

## License

MIT or Apache-2.0, at your option. See [LICENSE](LICENSE).
