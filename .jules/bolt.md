## 2024-05-24 - [Intl.DateTimeFormat vs toLocaleString in React renders]
**Learning:** Initializing new Intl objects like `Intl.DateTimeFormat` inside rendering loops or iterations is highly computationally expensive. Replacing repeated `new Date(k.date).toLocaleString('default', ...)` inside loop iterations with a single `new Intl.DateTimeFormat(undefined, ...)` created outside the loop prevents massive overhead and avoids a BCP 47 locale invalidation bug with the string 'default'.
**Action:** When formatting multiple dates within array mappings or loops, hoist `Intl.DateTimeFormat` instantiation outside the iteration and call `.format(date)` on the pre-created instance.

## 2024-05-24 - [Merging multiple loops for identical data aggregation]
**Learning:** Dashboard components sometimes aggregate identical data sets into multiple distinct structures using successive `.forEach` calls, which runs O(2n). Consolidating these aggregations into a single `for` loop halves execution overhead, significantly boosting performance on large data arrays.
**Action:** Identify overlapping iteration targets during performance audits, particularly inside un-memoized React components, and consolidate them into single-pass loops.
