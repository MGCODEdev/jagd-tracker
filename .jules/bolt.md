## 2024-05-17 - Optimize React Rendering Bottlenecks
**Learning:** Using `toLocaleString('default', ...)` or repeatedly creating `Intl.DateTimeFormat` inside a large list render loop (e.g. Dashboard aggregations) causes massive CPU overhead and can crash engines due to 'default' not being a valid BCP-47 string. Also, separating iterations for different data aggregations doubles the O(n) cost.
**Action:** Always instantiate `Intl.DateTimeFormat(undefined, ...)` outside of loops and combine multiple array aggregations into a single `O(n)` pass using `useMemo` in React components.
