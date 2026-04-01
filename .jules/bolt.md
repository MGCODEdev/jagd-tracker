## 2024-04-01 - [Avoid CPU bottleneck and crashes with Intl.DateTimeFormat in loops]
**Learning:** Instantiating `Intl.DateTimeFormat` inside a render loop or large iteration causes significant CPU overhead, and passing `'default'` as the locale is an invalid BCP 47 language tag that causes application crashes.
**Action:** Always instantiate `Intl.DateTimeFormat` once outside of loops (or memoize it with `useMemo` in React components). Use `undefined` as the locale parameter (or omit it) to safely fall back to the system default locale.
