# debounce-kit

A lightweight, zero-dependency utility library for debouncing, throttling, and rate-limiting functions in JavaScript. Supports leading/trailing edge control, `cancel()`, `flush()`, and more.
[![npm version](https://img.shields.io/npm/v/@aryams/debounce-kit.svg)](https://www.npmjs.com/package/@aryams/debounce-kit)
---

## Installation

```bash
npm install @aryams/debounce-kit
```

---

## Functions

| Function | What it does |
|---|---|
| `debounce` | Delays execution until after `wait` ms of inactivity |
| `throttle` | Ensures fn is called at most once per `wait` ms |
| `once` | Ensures fn is called only once ever |
| `rateLimit` | Allows fn to be called at most N times per interval |

---

## Usage

### `debounce(fn, wait, options?)`

Delays invoking `fn` until after `wait` milliseconds have passed since the last call. Great for search inputs, resize handlers, and form validation.

```js
import { debounce } from '@aryams/debounce-kit';

const handleSearch = debounce((query) => {
  fetch(`/api/search?q=${query}`);
}, 300);

input.addEventListener('input', (e) => handleSearch(e.target.value));
```

**Options:**

| Option | Type | Default | Description |
|---|---|---|---|
| `leading` | boolean | `false` | Fire on the leading edge |
| `trailing` | boolean | `true` | Fire on the trailing edge |
| `maxWait` | number | `undefined` | Max ms to wait before a forced call |

```js
// Leading edge — fires immediately, then waits
const debounced = debounce(fn, 300, { leading: true, trailing: false });

// maxWait — useful for scroll/resize, forces call every 1s even if still active
const debounced = debounce(fn, 300, { maxWait: 1000 });
```

**Methods on the returned function:**

```js
const debounced = debounce(fn, 300);

debounced.cancel(); // Cancel any pending invocation
debounced.flush();  // Immediately invoke any pending call
```

---

### `throttle(fn, wait, options?)`

Ensures `fn` is called at most once per `wait` ms. Unlike debounce, throttle guarantees regular execution even during continuous input — ideal for scroll, mousemove, and resize events.

```js
import { throttle } from '@aryams/debounce-kit';

const handleScroll = throttle(() => {
  console.log('scroll position:', window.scrollY);
}, 100);

window.addEventListener('scroll', handleScroll);
```

**Options:**

| Option | Type | Default | Description |
|---|---|---|---|
| `leading` | boolean | `true` | Fire on the leading edge |
| `trailing` | boolean | `true` | Fire on the trailing edge |

```js
// Only fire on leading edge — immediate, no trailing call
const throttled = throttle(fn, 200, { leading: true, trailing: false });

throttled.cancel(); // Cancel any pending trailing call
```

---

### `once(fn)`

Wraps a function so it can only ever be called once. Subsequent calls return the result of the first call.

```js
import { once } from '@aryams/debounce-kit';

const initApp = once(() => {
  console.log('App initialized');
  return true;
});

initApp(); // → logs 'App initialized', returns true
initApp(); // → silent, returns true (cached)
initApp(); // → silent, returns true (cached)
```

---

### `rateLimit(fn, limit, interval?)`

Allows `fn` to be called at most `limit` times per `interval` ms. Calls beyond the limit are silently dropped with a console warning.

```js
import { rateLimit } from '@aryams/debounce-kit';

// Max 3 API calls per second
const limitedFetch = rateLimit((id) => {
  fetch(`/api/item/${id}`);
}, 3, 1000);

// Only first 3 calls within 1s will execute
limitedFetch(1);
limitedFetch(2);
limitedFetch(3);
limitedFetch(4); // ⚠️ Dropped — logs warning
```

---

## Debounce vs Throttle — When to Use Which

| Scenario | Use |
|---|---|
| Search input — wait for user to stop typing | `debounce` |
| Form validation on every keystroke | `debounce` |
| Window resize — recalculate layout | `debounce` |
| Scroll event — update UI while scrolling | `throttle` |
| Mousemove — track cursor position | `throttle` |
| Button click — prevent double submit | `debounce` with `leading: true` |
| API rate limiting — respect server limits | `rateLimit` |
| Initialize SDK / analytics once | `once` |

---

## React Example

```jsx
import { useCallback } from 'react';
import { debounce, throttle } from '@aryams/debounce-kit';

function SearchBox() {
  const handleSearch = useCallback(
    debounce((value) => {
      fetchResults(value);
    }, 400),
    []
  );

  return <input onChange={(e) => handleSearch(e.target.value)} />;
}
```

---

## Tree Shaking

All functions are individually exported — import only what you need:

```js
import { debounce } from '@aryams/debounce-kit'; // only debounce bundled
import { throttle } from '@aryams/debounce-kit'; // only throttle bundled
```

---

## License

MIT © [Arya M S](https://github.com/ssevi)
