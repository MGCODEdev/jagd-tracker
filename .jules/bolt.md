## 2024-04-17 - [Date Formatting Crash with 'default' Locale]
**Learning:** Using 'default' as the locale parameter in `Intl.DateTimeFormat` is an invalid BCP 47 language tag and will cause application crashes in this environment. Additionally, instantiating `Intl.DateTimeFormat` inside a loop in React render cycles incurs significant CPU overhead.
**Action:** Always use `undefined` (or omit the argument entirely) instead of 'default' to fall back to the system locale. For optimized date formatting in loops, pre-instantiate and memoize the `Intl.DateTimeFormat` instance outside the loop.
