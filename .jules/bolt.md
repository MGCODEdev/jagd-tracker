## 2024-06-02 - Hidden Trailing Characters in Source Files
**Learning:** When using `replace_with_git_merge_diff` at the end of files (like `components/Dashboard.tsx`), there can be hidden tab characters (`\t`) or irregular line endings that cause exact string matches to fail.
**Action:** Use `tail -c [N] [file] | od -c` to inspect exact byte structures of lines that consistently fail to match in patch tools.
