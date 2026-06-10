
## 2026-06-10 - Optimize Dashboard Date Formatting
**Learning:** Instantiating `Intl.DateTimeFormat` or calling `toLocaleString` repeatedly inside a render loop over a large dataset is highly CPU intensive. Also, passing 'default' as a locale string throws errors in some strict environments; use `undefined` instead to fallback to the system default safely.
**Action:** Always instantiate `Intl.DateTimeFormat` once outside of loops and reuse the  method when iterating over datasets.
## 2026-06-10 - Optimize Dashboard Date Formatting
**Learning:** Instantiating Intl.DateTimeFormat repeatedly inside a render loop over a large dataset is highly CPU intensive. Also, passing 'default' as a locale string throws errors in some strict environments; use undefined instead to fallback to the system default safely.
**Action:** Always instantiate Intl.DateTimeFormat once outside of loops and reuse the .format() method when iterating over datasets.
