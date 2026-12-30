# Legacy site redirect and artifact boundaries

Status: implemented

Source inventory observed at `2370936107bef7117dcfd74eb39ea8eded540f35`. This status describes existing source boundaries, not a new design approval, claim of correctness or qualification.

Static redirect pages and fallback route legacy paths. Installer artifacts are distinct from redirect logic; deployed checks depend on actual publication. No new publishing operation is authorized here.

| Boundary | Existing owning source |
| --- | --- |
| Fallback routing | [404.html](../../404.html) |
| Legacy Lifters installers and redirects | [UORust](../../UORust) |
| Redirect fixtures | [tests/legacy-paths.mjs](../../tests/legacy-paths.mjs), [tests/store-redirect.mjs](../../tests/store-redirect.mjs), [tests/lifters-redirect.mjs](../../tests/lifters-redirect.mjs) |
| Post-publication checks | [tests/deployed.mjs](../../tests/deployed.mjs) |

Follow the existing [verification map](../../VERIFICATION.md) and [repository governance](../../GOVERNANCE.md). Record exact-revision tests separately; this page does not change product gates.
