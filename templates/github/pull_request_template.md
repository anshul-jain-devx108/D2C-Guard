## Summary

<!-- Briefly describe what this PR changes -->

## Linked Issue (REQUIRED — No Issue, No PR)

<!-- Replace <number> with your self-contained Issue number (e.g. Closes #12) or paste a Jira/Linear ticket URL. CI blocks PRs without a linked issue and adds 'needs-issue'. -->

Closes #<number>

## PR Scope & Type (Select EXACTLY ONE)

> Mixing **Design System** changes with **Feature Screen** changes in one PR is blocked by CI (`pr-scope-check`). Open separate PRs targeting `dev`.

- [ ] **Design · New (`ds/feat-<name>` | `feat(ds): ...`)** — new component, variant, or token in `src/components/ui/**`, `src/components/shared/**`, `src/styles/**`, `globals.css`, or `/design-system`
- [ ] **Design · Fix (`ds/fix-<name>` | `fix(ds): ...`)** — bugfix or Figma alignment fix in existing design-system files only
- [ ] **Screen · New (`feat/<screen>` | `feat(<screen>): ...`)** — new screen/feature in `src/features/<module>/**`, `src/pages/**`, or route `page.tsx`
- [ ] **Screen · Fix (`fix/<screen>` | `fix(<screen>): ...`)** — bugfix or alignment fix in existing screen files only
- [ ] **Infra / Docs (`chore/<topic>` | `chore(<topic>): ...`)** — only `.github/**`, configs, `src/store/**`, `src/lib/**`, docs

## Figma Source of Truth

- Frame URL(s): <!-- paste exact https://www.figma.com/design/... URL(s) -->

## Verification

- [ ] Typecheck passed
- [ ] Lint passed
- [ ] Production build passed
- [ ] Zero console errors on localhost
- [ ] Screenshots attached below (**Light** + **Dark** + key interactive states)

### Light Mode

<!-- Attach screenshot -->

### Dark Mode

<!-- Attach screenshot -->
