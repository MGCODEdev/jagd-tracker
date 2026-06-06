## 2025-06-06 - [TS5107 and TS5101 Compiler Options in temp_check]
**Learning:** When generating temporary `tsconfig.json` files for standalone type checking to work around the broken root `package.json`, using explicit paths and mapping Next.js imports might still trigger TS5107 and TS5101 errors regarding deprecated `moduleResolution` and `baseUrl` compiler options.
**Action:** Use `"target": "es2022"`, `"moduleResolution": "node"`, and explicitly set `"ignoreDeprecations": "6.0"` in the temporary `tsconfig.json` to safely suppress these warnings and successfully verify the file.
