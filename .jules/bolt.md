
## 2026-06-03 - Optimized Dashboard render loop and Date formatting
**Learning:** Using `new Date().toLocaleString('default', ...)` inside a large render loop is exceptionally expensive in React/JS applications and passes an invalid BCP-47 tag in strict environments.
**Action:** Always instantiate a single `new Intl.DateTimeFormat(undefined, ...)` instance outside loops or memoize it, rather than repeating expensive Date-formatting operations for lists of data.
