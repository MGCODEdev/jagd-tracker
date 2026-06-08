## 2024-06-08 - [Invalid 'default' locale in Date formatting]
**Learning:** Using `toLocaleString('default', ...)` or `new Intl.DateTimeFormat('default', ...)` is invalid and can throw `RangeError: Incorrect locale information provided` in many JavaScript environments because 'default' is not a valid BCP 47 language tag. This issue was present in the Dashboard component.
**Action:** Always use `undefined` (or omit the locale parameter entirely) to fall back to the system's default locale when formatting dates.

## 2024-06-08 - [Date string instantiation inside Render loops]
**Learning:** Instantiating `new Date(k.date).toLocaleString()` inside a React render array map or `forEach` loop is extremely computationally expensive. The constant creation and destruction of date formatters causes measurable lag on large datasets.
**Action:** When mapping over large datasets to format dates in React, hoist the instantiation of `Intl.DateTimeFormat` outside of the loop and use `formatter.format()` inside the loop.
