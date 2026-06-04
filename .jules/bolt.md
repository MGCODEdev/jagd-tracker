
## 2024-05-24 - [Avoid `toLocaleString` inside large React Render Loops]
**Learning:** `new Date(k.date).toLocaleString('default', ...)` inside a `.forEach` or `.map` during component render creates massive hidden CPU overhead. Passing the string `'default'` instead of `undefined` can also lead to standard JS runtime `RangeError` bugs.
**Action:** Always extract the date formatting instantiation to a single `Intl.DateTimeFormat(undefined, ...)` instance outside the loop or component body, and reuse its `.format()` method to dramatically speed up frontend data processing.
