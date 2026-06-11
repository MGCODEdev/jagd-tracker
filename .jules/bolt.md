## 2024-05-18 - [Optimized Dashboard Aggregations]
**Learning:** React render functions that initialize complex locale formatters like `Intl.DateTimeFormat` or `Date.prototype.toLocaleString` inside large loops can cause severe CPU overhead.
**Action:** Always instantiate `Intl.DateTimeFormat` once outside of loops and use `.format()` inside the loop, and wrap the resulting aggregations in `useMemo` to prevent recalculation on every render.
