## 2026-05-07 - [Intl.DateTimeFormat Invalid Locale Crash]
**Learning:** Using 'default' as a locale parameter in `toLocaleString` or `Intl.DateTimeFormat` (e.g. `new Date().toLocaleString('default', ...)`) throws a `RangeError` in modern V8 engines because 'default' is an invalid BCP 47 language tag. This can cause the app to crash silently or error out.
**Action:** Always use `undefined` or omit the locale argument entirely when trying to fall back to the system's default locale to ensure cross-engine compatibility.
