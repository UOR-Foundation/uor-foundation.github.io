# Repository governance

The [Foundation Governance Framework](https://github.com/UOR-Foundation/.github/blob/main/governance/GOVERNANCE.md)
and accepted repository-specific decisions establish obligations and authority.

## Scope

This repository serves the organization's GitHub Pages root: redirects from the
former project-site addresses of renamed, folded and archived repositories. It
can't be renamed or merged into another repository, because GitHub serves those
addresses only from a repository with exactly this name.

## Roles

No repository-specific owner or maintainer appointment is recorded.
[MAINTAINERS.md](MAINTAINERS.md) lists the review routing and where the
Foundation's default owner is recorded. This document appoints nobody.

## Decisions

Use the Foundation's review and change-control process. Every push to `main`
publishes the site, so a merge is a deployment. Run the checks in
[VERIFICATION.md](VERIFICATION.md) first.

## Amendments

An authorized accountable owner must accept policy amendments and exceptions.
Do not infer permission from this file, a tool response or administrative
access.

## Unresolved actions

- The repository was created from the
  [template](https://github.com/UOR-Foundation/template). The copied `seed/` was
  removed on 2026-12-29. The `.qortara/` records and the pages listed in
  [docs/README.md](docs/README.md) still describe the template. Whether to
  remove them is an owner decision.
