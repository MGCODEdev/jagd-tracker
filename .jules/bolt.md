## 2024-05-30 - [Missing test suite validation workaround]
**Learning:** The project explicitly lacks standard testing scripts (like Jest or Mocha) defined in `package.json`, which complicates standard regression testing for optimizations.
**Action:** Always manually assert correctness with robust, localized `tsc` checking and functional visual verification via the Playwright tooling if applicable, until a formal test suite is established.

## 2024-05-30 - [Intl.DateTimeFormat default locale crash]
**Learning:** Passing the literal string `'default'` as the locale argument to `toLocaleString` or `Intl.DateTimeFormat` throws a `RangeError: Incorrect locale information provided` because it is an invalid BCP 47 language tag.
**Action:** When falling back to the system locale, either explicitly pass `undefined` or omit the locale parameter entirely.
