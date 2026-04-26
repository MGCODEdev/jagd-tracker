## 2026-04-26 - Optimize Date Formatting in Render Loops
**Learning:** Instantiating `Intl.DateTimeFormat` or calling `toLocaleString()` inside loops is a massive CPU overhead in JavaScript. Additionally, when aggregating multiple data metrics for charts, separating the aggregations into different loops doubles the O(N) traversal cost.
**Action:** Always instantiate `Intl.DateTimeFormat` at the module scope if possible, or memoize it. Merge multiple data aggregations into a single `useMemo` pass to significantly improve React rendering performance.
