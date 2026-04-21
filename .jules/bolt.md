## 2026-04-21 - [Intl.DateTimeFormat Optimization]
**Learning:** Repeatedly calling `toLocaleDateString()` or `toLocaleString()` inside a React render loop or array iteration creates significant overhead by instantiating a new formatter on every call.
**Action:** Use a memoized `Intl.DateTimeFormat` instance instead. Also, avoid passing 'default' as the locale as it causes crashes; use `undefined` to correctly fall back to the system default.
