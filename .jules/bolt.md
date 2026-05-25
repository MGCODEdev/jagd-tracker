## 2026-05-25 - React Component Render Optimization
**Learning:** `new Date(k.date).toLocaleString('default', ...)` inside a React render loop component over large data sets introduces substantial CPU bottlenecking and may crash due to 'default' not being a recognized BCP 47 language tag in some Node environments.
**Action:** Replace looped `toLocaleString` calls with a memoized `new Intl.DateTimeFormat(undefined, ...)` initialized before the loop and combined iteration passes within `useMemo` hooks to minimize computational overhead.
