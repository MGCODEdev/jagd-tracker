## 2024-05-18 - [Invalid Locale Crash Prevention]
**Learning:** React `toLocaleString` will throw a RangeError and crash the entire application if the locale string `"default"` is passed as a string literal parameter. The standard browser specification uses `undefined` to fall back to the system locale.
**Action:** When doing bulk string formatting in components, strictly enforce passing `undefined` rather than the string literal `"default"` to `Intl.DateTimeFormat` or `toLocaleDateString`.
