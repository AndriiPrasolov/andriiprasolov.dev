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
- After moving or deleting files, check the affected source folders, including their hidden contents. Remove directories emptied by the change and repeat the check for their parents. Preserve directories that back global import aliases and retain their `index.ts` barrel where applicable.

## Repository workflow

- This is one Next.js App Router application. Run pnpm from the repository root using the version in `package.json`. Declare dependencies in that manifest and update `pnpm-lock.yaml` when dependencies change.
- Use basic ASCII in authored code, comments, documentation, and responses. Use straight quotes, hyphens, three periods for ellipses, and ASCII list and tree markers. Preserve non-ASCII text where the task requires exact content or localization.
- Preserve unrelated changes and follow nearby conventions. Check existing components, hooks, and utilities before introducing another implementation or an abstraction.
- Follow the repository's ESLint and Prettier configuration. Write readable TypeScript with guard clauses and inferred types where clear. Use `import type` for type-only imports and language features supported by the project's compiler and runtime.
- Keep setup and usage instructions in the README and development rules here. Summarize the changes and verification in the final handoff.
- Treat "Add a rule" or "Adjust a rule" as an instruction to review related rules first. Replace an outdated rule, extend a partial rule, or add a rule for an uncovered requirement. Restate the request as concise, explicit instructions that work across AI models and providers. Apply the resulting rule to existing code in scope and run the applicable checks.
- Use arrow functions wherever they preserve behavior and performance. Keep regular functions where required by an API or by language behavior such as dynamic `this`, generators, or hoisting.
- Treat "Document something" as a request for concise JSDoc on the relevant declaration or module. Explain purpose, usage, or a non-obvious contract in a few lines. Omit details already clear from the name or type.

## Releases

- Treat `Release x.x.x` as a request to release that exact version. Fetch `origin` branches and tags, check that the version tag is unused, and preserve unrelated local work.
- Set `package.json` to the requested version, run the checks in Verification, commit the bump on `main`, and merge `main` into `prod`.
- Create an annotated tag named `x.x.x` on the resulting `prod` commit. Title the annotation `Release x.x.x` and summarize changes since the previous release tag from the commits included in `prod`.
- When the developer explicitly requests publishing, push `main`, `prod`, and the new tag to the approved remote, then verify the remote refs.

## Frontend boundaries and imports

- Keep route pages and layouts in `src/app` using Next.js file conventions. Put route-specific components and their supporting files in the route segment's private `_components` folder, and re-export the components used by the route from `_components/index.ts`. For the home page, use `src/app/_components`. Colocate other route-specific constants and helpers with their route. Move UI used across routes to the appropriate atomic tier. See the [Next.js private folder convention](https://nextjs.org/docs/app/getting-started/project-structure#private-folders).
- Keep general-purpose hooks in `src/hooks` and shared helpers in `src/utils`. Put Web Workers and their startup code in `src/workers` and export their public APIs through `@workers`. Keep global styles and theme tokens in `src/styles`. Use Tailwind utilities in components and pages, and prefer existing semantic tokens and variants for shared UI.
- Give each context a PascalCase folder under `src/context` named for its domain, such as `Theme` or `PerformanceStats`. Keep the provider in `provider.ts` and the context consumer hook in `hook.ts`. Export public providers and hooks through `@context`.
- Keep alias mappings in `tsconfig.json`. Next.js and Vitest read those mappings. Import shared project modules by name from their public barrels. Use relative imports for private files within an entity. Use a direct aliased import only when required to avoid a cycle or preserve a runtime boundary. Maintain public exports when moving files.
- Put project-wide constants in `src/constants` and export them through `@constants`. Put project-defined types used outside the entity they describe in `src/constants/types`. Group them by entity in separate files, re-export them through the types barrel, and use `import type` from `@constants/types`. Keep implementation-only types with their entity.
- Keep pages and layouts as Server Components by default. Add `use client` to the smallest component that needs state, event handlers, context, or browser APIs. Keep server credentials and server-only modules outside client imports.
- Use `useHydrated` from `@hooks` when a prerendered Client Component needs a browser-only value, such as a stored theme, to determine what it renders. Render the same fallback on the server and during the first client render, then show the browser-dependent state. Read browser values in event handlers or effects when they do not determine the initial render.

## Shared module structure

- Apply the same entry point pattern to shared components, general-purpose hooks, utilities, and workers. Keep a single-file entity directly in its parent directory. When it needs supporting files, give it a folder named for the entity with `index.ts` or `index.tsx` as its entry point. Colocate private configuration and constant tables in `constants.ts`, pure helpers in `utils.ts`, and React lifecycle or subscription logic in named `use*.ts` hooks. Use `.tsx` for files containing JSX and `.worker.ts` for worker scripts.
- Re-export each public entity from its parent barrel. For example, a move from `Button.tsx` to `Button/index.tsx` keeps the barrel export pointed at `./Button`.

## Component structure

- Put shared UI in `src/components/atoms`, `src/components/molecules`, or `src/components/organisms` according to its role. Atoms are UI primitives, molecules combine primitives into controls or small groups, and organisms compose larger sections.
- Name component files and folders in PascalCase, for example `src/components/atoms/Button.tsx`.
- Define one component per file. Place a sole child next to its parent entry point as `Child.tsx` or `Child/index.tsx` if it has supporting files. Import it from `./Child`. For two or more children, put them in a `components` folder and export them by name from `components/index.ts`. Import siblings through that barrel with `./` or the relative path from a nested child, and import children from the parent with `./components`.
- Apply these rules to generated components too. When a registry generates a kebab-case source filename, rename or move it into the appropriate tier, update any generated imports to match, and add its public export to the tier's `index.ts`.
- Reuse local shadcn and Base UI components. Use native semantics and built-in keyboard and focus behavior. Supply accessible names for controls that need them, including icon-only actions.
- Render repeated controls and other repeated UI from a typed configuration when their structure is the same. Keep component files focused on rendering, state wiring, and short UI handlers. Extract supporting code with a distinct responsibility according to Shared module structure.

## Unit test structure

- Add, edit, move, or remove unit tests only when a developer explicitly requests changes to unit tests.
- Place Vitest unit suites under the repository-root `tests/` directory. Mirror the source file's directory relative to `src/`. Use a kebab-case filename ending in `.test.ts` or `.test.tsx`, with `.tsx` for tests that contain JSX.
- For example, `src/components/atoms/Button.tsx` maps to `tests/components/atoms/button.test.tsx`, and `src/components/atoms/Button/index.tsx` maps to `tests/components/atoms/Button/index.test.tsx`. Apply the same directory rule to hooks, utilities, and component support files.
- Import public components through their tier alias. Use the corresponding source alias for other modules when available. Test behavior through the module's public interface and keep shared Vitest initialization in `tests/setup.ts`.
- Vitest discovers `tests/**/*.test.{ts,tsx}` via `vitest.config.mts`.

## Verification

- After completing the requested work and before replying, run only `pnpm format:check` and `pnpm lint` from the repository root. Workspace freshness and edit-safety checks still apply before edits.
- Repeat a passed check only when a later edit or unresolved issue affects it.
- Use `pnpm exec prettier --write <paths>` to fix formatting in changed files. Report blocked checks and their blockers.
