
## 2024-05-18 - [Intl.DateTimeFormat Optimization]
**Learning:** Calling `toLocaleDateString()` inside a React render loop (like `map`) is a significant CPU bottleneck because it instantiates a new `Intl.DateTimeFormat` object on every call.
**Action:** Always extract and memoize `Intl.DateTimeFormat` instances using `useMemo` when formatting dates across arrays in render functions.
