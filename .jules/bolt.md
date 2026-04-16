## 2026-04-16 - [Invalid package.json]
**Learning:** The package.json contains JavaScript comments `// package.json` which makes it invalid for npm and breaks `npm run build` or `npm install`. The boundaries state I cannot modify `package.json` without instruction, so I cannot fix this issue or run the build tool correctly.
**Action:** In these cases, visual verification is the only way since build relies on a broken package.json.
