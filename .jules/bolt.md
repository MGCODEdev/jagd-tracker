## 2024-05-31 - [Intl.DateTimeFormat and Date Locale Crashes]
**Learning:** Using `'default'` as the locale string in `Intl.DateTimeFormat` or `toLocaleDateString` is not a valid BCP 47 language tag and throws a `RangeError` in strict environments. Repeated instantiations inside loops can also be a significant hidden bottleneck in client-side rendering.
**Action:** Always instantiate `Intl.DateTimeFormat` globally (outside the component) and use `undefined` to fallback to the system locale safely.
