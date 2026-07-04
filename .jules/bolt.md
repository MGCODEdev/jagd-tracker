
## 2024-05-18 - [Optimized Dashboard Date Formatting and Aggregation]
**Learning:** Using `new Date().toLocaleString('default', ...)` inside an aggregation loop in React creates a new `Intl.DateTimeFormat` instance per iteration, which is extremely CPU-intensive for large datasets. Also, 'default' is an invalid BCP-47 language tag and should be replaced with `undefined`.
**Action:** Always pre-instantiate `new Intl.DateTimeFormat(undefined, ...)` outside loops for date formatting, and wrap aggregate derivations of props/state in `useMemo` to skip recalculation on unrelated re-renders. Combine identical-domain iterations where possible.
