# Architecture owner register

This is the repository architecture register referenced by
[ARCHITECTURE_INDEX.md](../ARCHITECTURE_INDEX.md). An entry is not an accepted
design or authority grant. No accountable owner is recorded; see
[MAINTAINERS.md](../MAINTAINERS.md).

| Scope | Source | Checked by |
| --- | --- | --- |
| Landing pages for former project sites | `<name>/index.html`, one directory each | [`tests/legacy-paths.mjs`](../tests/legacy-paths.mjs), [`tests/store-redirect.mjs`](../tests/store-redirect.mjs) |
| Fallback for deeper links and other capitalisation | [`404.html`](../404.html) | [`tests/legacy-paths.mjs`](../tests/legacy-paths.mjs) |
| Copies of the Lifters installers | [`UORust/`](../UORust) | [`tests/lifters-redirect.mjs`](../tests/lifters-redirect.mjs) |
| Published bytes | GitHub Pages, from the root of `main` | [`tests/deployed.mjs`](../tests/deployed.mjs), after publication |

## Pages that came with the template

These describe [UOR-Foundation/template](https://github.com/UOR-Foundation/template),
not this site: [architecture/neutral-template.md](architecture/neutral-template.md),
[neutral-root-transition.md](neutral-root-transition.md),
[neutral-template-qualification.md](neutral-template-qualification.md) and
[legacy-starter-transfer.md](legacy-starter-transfer.md).

## Repository implementation boundaries

- [Repository architecture and source boundaries](architecture/repository-boundaries.md).
