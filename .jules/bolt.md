## 2024-05-18 - [Date Format Optimization]
**Learning:** Calling `new Date().toLocaleString()` or similar inside a tight rendering loop creates significant overhead due to repeatedly instantiating formatting objects. In the benchmark, optimizing this reduced total formatting time from ~2.6s to ~45ms for 10k items. Additionally, using 'default' as a locale string is invalid in V8.
**Action:** Always extract and memoize/cache `Intl.DateTimeFormat` instances outside of iterative logic. Use `undefined` instead of `'default'` as the locale argument to fall back to the system locale correctly.
