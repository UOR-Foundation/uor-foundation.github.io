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

- The copied Template instruction-lock action is preserved verbatim in
  [historical records](docs/history/template-external-instruction-lock-8931c560d6673f1b327e.json).
  The current repository has no `template.lock`; its actual AGENTS.md does not
  match either of the copied record's file digests. Foundation Framework
  §6.3 supersedes legacy universal Template contracts and Template-only
  locks. This copied action is historical Template evidence, not an active
  repository-specific lock or a verified reseal. Preserve the prior record
  without claiming its acceptance or altering a real product lock.
- Template-derived empty footprint journals are maintained as empty
  repository genesis; they do not establish historical events. Retain real
  redirect, installer integrity, review and deployment verification.
