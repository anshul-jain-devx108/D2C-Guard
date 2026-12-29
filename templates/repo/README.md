# <Project Name>

Frontend repository governed by **ShipGuard** (Figma-First, Issue-First, Design System vs. Feature Screen separation).

## Getting Started

```bash
npm install
npm run dev
```

## Branching Strategy
- **`dev`** — integration branch (all PRs target `dev`)
- **`test`** — QA / staging verification
- **`main`** — production releases only

## Contributing & Guardrails
See [CONTRIBUTING.md](CONTRIBUTING.md) and `.github/` for:
- Issue templates (`Design / Shared Component`, `Feature / Screen`, `Infra / Config / Docs`)
- PR scope & Figma link checks (`.github/workflows/pr-scope-check.yml`)
- Code ownership (`.github/CODEOWNERS`)
