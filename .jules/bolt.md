## 2024-05-24 - [Intl.DateTimeFormat and Invalid BCP 47 'default' tag]
**Learning:** `toLocaleString('default')` works but `new Intl.DateTimeFormat('default')` crashes because 'default' is an invalid BCP 47 tag.
**Action:** Always use `undefined` as the locale parameter to gracefully fall back to the system default format when swapping `toLocaleString` for `Intl.DateTimeFormat`.
