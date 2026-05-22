## 2025-05-22 - [Optimizing Date Formatting in Render Loops]
**Learning:** `new Date(...).toLocaleString('default', ...)` is not only computationally expensive when called inside an aggregation loop, but the string literal `'default'` is an invalid BCP 47 language tag that can cause runtime crashes on modern browsers.
**Action:** When formatting dates in loops, always memoize the formatter outside the loop using `new Intl.DateTimeFormat` and use `undefined` as the locale to fallback to the system default safely.
