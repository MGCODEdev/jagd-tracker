## 2024-05-01 - [Avoid Intl.DateTimeFormat 'default' in Next.js/V8]
**Learning:** Passing 'default' as the locale string to `Intl.DateTimeFormat` is not a strictly valid BCP 47 language tag and causes runtime crashes in some environments (like the V8 engine used in Node.js/Next.js).
**Action:** Use `undefined` instead of 'default' to safely fall back to the system's default locale when formatting dates.
