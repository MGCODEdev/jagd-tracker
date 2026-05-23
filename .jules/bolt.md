
## 2024-05-23 - Handle Date Extraction
**Learning:** `new Date(string).toLocaleDateString()` fails safely on invalid dates (returning `"Invalid Date"`), but when extracting `Intl.DateTimeFormat` for performance, `Intl.DateTimeFormat.format(new Date(invalid_string))` throws a `RangeError: Invalid time value` that crashes the React component tree.
**Action:** When extracting `Intl.DateTimeFormat` into a constant to avoid loop instantiation overhead, explicitly wrap the format call in a `try/catch` and `!isNaN(date.getTime())` check to handle unparseable dates safely in React render functions.
