## 2024-05-14 - [Invalid Locale Crash in Render Loops]
**Learning:** [Using `'default'` as a locale parameter in `toLocaleString` or `Intl.DateTimeFormat` causes application crashes because it is an invalid BCP 47 language tag.]
**Action:** [Always use `undefined` or omit the argument to correctly fall back to the system default locale.]
