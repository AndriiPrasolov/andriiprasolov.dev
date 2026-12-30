<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Token efficiency - mandatory development priority

Minimize context, tool output, code, and response length while preserving correctness, readability, and the full requested scope.

- Read applicable instructions and relevant files only. Reuse context within the turn unless files change, information is missing, or the workspace freshness check requires a new read.
- Use scoped `rg` and `rg --files` searches, batch independent reads, and bound tool output to relevant matches or snippets. Exclude dependencies, generated files, build output, and lockfiles unless relevant.
- Make the smallest complete change. Reuse existing code and avoid duplicate logic, speculative abstractions, unrelated refactors, and unrequested scaffolding.
- Keep updates and final responses concise. Show changed blocks or diffs when presenting code edits. Follow the Verification section for all post-task checks.
- Define each rule once and link to it from other guides when needed.

## Workspace freshness and edit safety

- At the start of each new user prompt, check the current Git status before making edits. Check staged and unstaged diffs for affected tracked files and read current contents for every file you plan to edit, including untracked files. Treat reads from prior turns as historical context.
- Compare the current contents with the last version you observed or wrote when that version is available. Git status or timestamps alone cannot show whether an already modified file changed again. When no prior version is available, use the current contents as the baseline.
- Preserve changes made since the previous execution. Check whether the new request is already satisfied and build any remaining edits on the latest contents. Before applying a patch based on an earlier read, confirm the target still matches that read. If it changed, reread and recompute the patch. Ask for clarification only when overlapping edits cannot be reconciled from the request.

## Repository workflow

- This is one Next.js App Router application. Run pnpm from the repository root using the version in `package.json`. Declare dependencies in that manifest and update `pnpm-lock.yaml` when dependencies change.
- Use basic ASCII in authored code, comments, documentation, and responses. Use straight quotes, hyphens, three periods for ellipses, and ASCII list and tree markers. Preserve non-ASCII text where the task requires exact content or localization.
- Preserve unrelated changes and follow nearby conventions. Check existing components, hooks, and utilities before introducing another implementation or an abstraction.
- Follow the repository's ESLint and Prettier configuration. Write readable TypeScript with guard clauses and inferred types where clear. Use `import type` for type-only imports and language features supported by the project's compiler and runtime.
- Keep setup and usage instructions in the README and development rules here. Summarize the changes and verification in the final handoff.

## Frontend boundaries and imports

- Keep route pages and layouts in `src/app` using Next.js file conventions. Colocate route-specific components, constants, and helpers with their route. Move UI used across routes to the appropriate atomic tier.
- Keep reusable hooks in `src/hooks`, providers and context in `src/context`, and shared helpers in `src/utils`. Keep global styles and theme tokens in `src/styles`. Use Tailwind utilities in components and pages, and prefer existing semantic tokens and variants for shared UI.
- Keep alias mappings in `tsconfig.json`. Next.js and Vitest read those mappings. Use the shortest existing public alias across features and relative imports within a component or feature. Use a direct aliased import if a barrel would introduce a cycle. Maintain tier and module exports when moving files.
- Keep pages and layouts as Server Components by default. Add `use client` to the smallest component that needs state, event handlers, context, or browser APIs. Keep server credentials and server-only modules outside client imports.

## Atomic component structure

- Put shared UI in `src/components/atoms`, `src/components/molecules`, or `src/components/organisms` according to its role. Atoms are UI primitives, molecules combine primitives into controls or small groups, and organisms compose larger sections.
- Put a component with one source file directly in its tier and name the file in PascalCase, for example `src/components/atoms/Button.tsx`. Keep small declarations that are part of the implementation in that file.
- When a component needs a separate source file, move it into a PascalCase folder named for the component. Use `index.tsx` for the main component and colocate its private constants, utilities, subcomponents, and other supporting files in that folder. Name constants and utility modules `constants.ts` and `utils.ts`. Use `.tsx` when a file contains JSX. Extract supporting files when they have a distinct responsibility.
- Define one component per file. Name child component files in PascalCase. Group a child under `components/ChildName/index.tsx` when it has supporting files of its own or the parent folder becomes hard to scan. Keep the child's supporting files with it.
- Re-export each public component from its tier's `index.ts`. Import it through `@atoms`, `@molecules`, or `@organisms` from elsewhere in the project. Use relative imports for files within a component folder. When converting `Button.tsx` to `Button/index.tsx`, keep the tier export pointed at `./Button` so callers keep the same import.
- Apply these rules to generated components too. When a registry generates a kebab-case source filename, rename or move it into the appropriate tier, update any generated imports to match, and add its public export to the tier's `index.ts`.
- Reuse local shadcn and Base UI components. Use native semantics and built-in keyboard and focus behavior. Supply accessible names for controls that need them, including icon-only actions.
- Render repeated controls and other repeated UI from a typed configuration when their structure is the same. Keep the configuration close to the component that renders it.

## Unit test structure

- Place Vitest unit suites under the repository-root `tests/` directory. Mirror the source file's directory relative to `src/`. Use a kebab-case filename ending in `.test.ts` or `.test.tsx`, with `.tsx` for tests that contain JSX.
- For example, `src/components/atoms/Button.tsx` maps to `tests/components/atoms/button.test.tsx`. If the component moves to `src/components/atoms/Button/index.tsx`, move its suite to `tests/components/atoms/Button/index.test.tsx`. Apply the same directory rule to hooks, utilities, and component support files.
- Import public components through their tier alias. Use the corresponding source alias for other modules when available. Test behavior through the module's public interface and keep shared Vitest initialization in `tests/setup.ts`.
- Vitest discovers `tests/**/*.test.{ts,tsx}` via `vitest.config.mts`. Run `pnpm test` for the full suite or `pnpm test tests/components/atoms/button.test.tsx` for the Button suite.

## Verification

- After completing the requested work and before replying, run only the applicable `pnpm` verification commands listed below, locally from the repository root. This is a strict allowlist. Do not run additional Git checks, ad hoc scripts, manual checks, browser checks, or remote verification. Workspace freshness and edit-safety checks still apply before edits.
- Run checks relevant to the change and repeat a passed check only when a later edit or unresolved issue affects it.
- Use `pnpm format:check` for formatting, `pnpm lint` for source or config changes, `pnpm typecheck` when types, routes, or import resolution change, `pnpm test` or `pnpm test <path>` for affected behavior or test discovery, and `pnpm build` when production bundling, rendering, or build configuration needs verification.
- Use `pnpm exec prettier --write <paths>` to fix formatting in changed files. Report blocked checks and their blockers.
