## 2024-06-05 - Invalid Locale String in toLocaleDateString
**Learning:** In standard JavaScript, using `'default'` as the first parameter (locale) to `Date.prototype.toLocaleString` or `Intl.DateTimeFormat` is strictly invalid as it doesn't conform to the BCP 47 language tag specification. Some browser JS engines might loosely handle or silently ignore this, but it can easily lead to crashes in stricter environments (like Node.js servers handling SSR).
**Action:** Always use `undefined` instead of `'default'` when you want to fall back to the system's default locale string, or omit the argument entirely.

## 2024-06-05 - Truncated File Reading and Syntax Errors
**Learning:** `cat` or `read_file` outputs in this environment are occasionally truncated, causing silent loss of trailing code blocks (e.g., closing braces `); \n}`). In this run, the `Dashboard.tsx` file was read with missing closing tags which caused syntax errors later during TS checks.
**Action:** When inspecting files for patching, ensure you read the end of the file explicitly using `tail` or `cat -n | tail -n` to verify the exact structural bounds before applying `replace_with_git_merge_diff`.
