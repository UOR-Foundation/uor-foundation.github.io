# Repository verification

| Obligation | Mechanism | Expected result |
| --- | --- | --- |
| Former project site addresses | `node --test tests/store-redirect.mjs tests/lifters-redirect.mjs tests/legacy-paths.mjs`; after publication `LIVE=1 node --test tests/deployed.mjs` | Every landing page and the fallback agree; installer copies match their pinned digests; published bytes equal the tested revision |
| Committed documents and changed whitespace | [Hosted workflow](.github/workflows/neutral-template.yml), on pull requests and pushes to `main` | Exit 0 on the exact tested revision |
| Inherited template seed | `python3 tests/neutral-template/test_baseline.py`, `python3 tests/neutral-template/test_seed.py`, `python3 tests/producer/test_root.py` | All pass; they qualify the copied `seed/`, not this site |

The redirect tests need Node.js. The template tests need Git, Bash and
Python 3. The hosted workflow does not run the redirect tests, so run them
before merging. A merge to `main` publishes the site: check the published bytes
afterwards with the `LIVE=1` command above.

Record what was actually run, on which revision, and what was not.
