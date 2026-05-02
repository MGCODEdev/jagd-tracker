## 2024-05-24 - Repeated Intl.DateTimeFormat Instantiation in Loops
**Learning:** `Intl.DateTimeFormat` instantiation and `toLocaleString` usage in React render loops can cause significant CPU overhead and trigger unnecessary recalculations. Passing 'default' to `toLocaleString` can also cause app crashes as it is an invalid locale.
**Action:** Use a pre-instantiated `Intl.DateTimeFormat(undefined, {...})` (with `undefined` to use the system locale) and `useMemo` the result when dealing with large arrays. Combine array traversals when possible to reduce constant factors.
