## 2024-05-26 - [Truncated Tool Outputs Hide Context]
**Learning:** Tool outputs for file reading commands (like `read_file` or `cat`) can occasionally be silently truncated, leading to an incomplete view of the codebase and hiding critical formatting or variable names (e.g. `monthLabels`).
**Action:** When a file appears to end abruptly or you need to verify exact code structure before patching, use commands like `grep -A <lines> <pattern>` or specifically extract precise line ranges using `sed` or `tail` to confirm the exact content.

## 2024-05-26 - [Handling React Chart.js Types in Isolated Checking]
**Learning:** When performing standalone TypeScript verification in a temporary directory for files importing `react-chartjs-2`, the `tsconfig.json` must map both the underlying `chart.js` types (e.g. `"chart.js/auto": ["./node_modules/chart.js/auto/auto.d.ts"]`) and the `react-chartjs-2` types (e.g. `"react-chartjs-2": ["./node_modules/react-chartjs-2/dist/index.d.ts"]`) to avoid TS2307 errors.
**Action:** Always install both the primary library and its related wrapper packages locally, and map them explicitly in the `paths` object of the temporary `tsconfig.json`. Also, use `"ignoreDeprecations": "6.0"` to silence TS5107 errors.
