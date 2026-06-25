
## 2024-06-25 - React Component Formatting Overhead
**Learning:** `new Intl.DateTimeFormat()` and `toLocaleString()` inside a React render loop or `.forEach` loop over large data can cause severe CPU overhead. Also, using `'default'` as the locale in `Intl.DateTimeFormat` causes an application crash because it is not a valid BCP 47 language tag; instead `undefined` must be used to get the system default.
**Action:** When finding loops rendering or parsing dates, extract `Intl.DateTimeFormat(undefined, ...)` to a `useMemo` block or module-level variable to prevent redundant instantiation and avoid the `'default'` locale string.
