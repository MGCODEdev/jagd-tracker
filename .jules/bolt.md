## 2025-02-27 - [Optimizing Date Formatting in Render Loops]
**Learning:** Calling `toLocaleString()` or instantiating `Intl.DateTimeFormat` inside a loop (especially for rendering or large data aggregations) is a significant CPU bottleneck in JS.
**Action:** Always instantiate `Intl.DateTimeFormat` outside of the loop and reuse its `.format()` method. Combine with `useMemo` in React to avoid unnecessary recalculations across re-renders.
