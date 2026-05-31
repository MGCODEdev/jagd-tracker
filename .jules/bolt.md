## 2026-05-31 - React/JSX-Runtime Type Resolution with Missing Types
**Learning:** When performing standalone TypeScript checks for Next.js components in a simulated environment using `npm install --no-save`, omitting the explicit installation of `@types/react/jsx-runtime` results in TS2875 and TS7026 JSX intrinsic element errors, even if `@types/react` is installed, and the paths must be correctly mapped in the local `tsconfig.json`. Furthermore, when using `tsc -p tsconfig.json` to verify files outside the current directory, the `include` array in `tsconfig.json` must explicitly list those files to avoid TS18003 'No inputs found' errors.
**Action:** Always install `@types/react/jsx-runtime` alongside `@types/react` for React 18+ component verification, explicitly define its path alias in `tsconfig.json`, and ensure the `include` field correctly points to the source files being verified.

## 2026-05-31 - Intl.DateTimeFormat 'default' Locale Crash
**Learning:** Using `'default'` as the locale argument in `Intl.DateTimeFormat('default', ...)` or `toLocaleString('default', ...)` throws a RangeError because it is not a valid BCP 47 language tag, unlike its behavior in some older environments.
**Action:** Use `undefined` instead of `'default'` when instantiating `Intl.DateTimeFormat` or calling `toLocaleString` to correctly fallback to the system default locale.
