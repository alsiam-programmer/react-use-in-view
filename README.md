# react-use-in-view

A lightweight, zero-dependency React hook built on the browser's `IntersectionObserver` API to track when an element enters or leaves the viewport (or a custom scroll container).

- **GitHub:** [alsiam-programmer/react-use-in-view](https://www.google.com/search?q=https%3A%2F%2Fgithub.com%2Falsiam-programmer%2Freact-use-in-view)

---

## Installation

```bash
npm i react-use-in-view
```

Or using Yarn / pnpm:

```bash
yarn add react-use-in-view
pnpm add react-use-in-view
```

---

## Quick Start

Import `useInView` as the default export, attach `ref` to the DOM element you want to observe, and read `isInView` to react to visibility changes.

```jsx
import useInView from "react-use-in-view";

export default function FadeInSection() {
  const { ref, isInView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  return (
    <section
      ref={ref}
      style={{
        opacity: isInView ? 1 : 0,
        transform: isInView ? "translateY(0)" : "translateY(20px)",
        transition: "opacity 0.5s ease, transform 0.5s ease",
      }}
    >
      <h2>Hello from the viewport!</h2>
    </section>
  );
}
```

---

## API Reference

```js
const { ref, isInView } = useInView(options);
```

All options are optional. Calling `useInView()` with no arguments uses the default configuration.

### Options

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `threshold` | `number \| number[]` | `0.1` | Percentage of the target element visible before triggering (`0` to `1`), or an array of thresholds. |
| `rootMargin` | `string` | `"0px"` | CSS margin around the `root` element to grow or shrink the detection area. |
| `root` | `Element \| Document \| null` | `null` | Scrollable ancestor element used as the viewport. `null` uses the browser viewport. |
| `trackVisibility` | `boolean` | `false` | Enables IntersectionObserver v2 actual visibility tracking (checks occlusion/opacity). |
| `delay` | `number` | `0` | Minimum delay (in ms) between notifications when `trackVisibility` is `true` (enforced minimum `100` ms). |
| `triggerOnce` | `boolean` | `false` | Stops observing after the element enters the view for the first time. |
| `initialInView` | `boolean` | `false` | Initial value of `isInView` before the observer runs. |
| `skip` | `boolean` | `false` | Skips attaching the `IntersectionObserver` when `true`. |
| `onChange` | `(inView, entry) => void` | `() => {}` | Callback fired whenever intersection state changes. |

### Return Value

| Property | Type | Description |
| :--- | :--- | :--- |
| `ref` | `React.MutableRefObject<Element \| null>` | Attach this ref to the DOM element you want to observe (`<div ref={ref} />`). |
| `isInView` | `boolean` | `true` when the element intersects the root according to your options, otherwise `false`. |

---

## Detailed Option Guide

### `threshold` (default: `0.1`)

Controls how much of the element must be visible before `isInView` becomes `true`.

- `0`: Triggers as soon as a single pixel enters the viewport.
- `0.1` (default): Triggers when at least 10% of the element is visible.
- `1`: Triggers only when 100% of the element is visible.
- `[0, 0.5, 1]`: Fires `onChange` at 0%, 50%, and 100% visibility.

```jsx
const { ref, isInView } = useInView({ threshold: 0.5 });
```

### `rootMargin` (default: `"0px"`)

Expands or shrinks the root's bounding box before calculating intersections. Accepts standard CSS margin syntax (`"top right bottom left"`).

- **Positive margin** (e.g., `"200px 0px"`): Triggers *before* the element actually enters the screen—ideal for preloading images or infinite scrolling.
- **Negative margin** (e.g., `"-100px 0px"`): Requires the element to scroll further into the viewport before triggering.

```jsx
// Trigger 200px before the element reaches the bottom of the viewport
const { ref, isInView } = useInView({ rootMargin: "0px 0px 200px 0px" });
```

### `root` (default: `null`)

Specifies the scrollable container to observe intersections against. By default (`null`), the browser viewport is used.

If your element lives inside a scrollable `<div>` (such as a modal, drawer, or horizontal carousel), pass that container's DOM element to `root`.

```jsx
import { useState } from "react";
import useInView from "react-use-in-view";

function ScrollBox() {
  const [container, setContainer] = useState(null);
  const { ref, isInView } = useInView({
    root: container,
    threshold: 0.5,
  });

  return (
    <div ref={setContainer} style={{ height: 300, overflowY: "auto" }}>
      <div style={{ height: 500 }} />
      <div ref={ref}>{isInView ? "Visible in box!" : "Scroll down"}</div>
    </div>
  );
}
```

### `trackVisibility` (default: `false`) and `delay` (default: `0`)

Enables **IntersectionObserver v2** visibility tracking. Standard intersection only checks geometry (whether the element's box overlaps the viewport). When `trackVisibility: true`, the browser also checks whether the element is visually obscured by another element or hidden via opacity/transforms.

- When `trackVisibility` is `true`, `delay` is automatically clamped to at least `100` ms (`Math.max(100, delay)`), as required by the IntersectionObserver v2 specification.
- When `trackVisibility` is `false`, `delay` is ignored.

> **Browser Note:** `trackVisibility` is supported in Chromium-based browsers. Browsers that do not support IntersectionObserver v2 may ignore this option or throw if unsupported—test across target browsers before relying on it in production.

```jsx
const { ref, isInView } = useInView({
  trackVisibility: true,
  delay: 150,
});
```

### `triggerOnce` (default: `false`)

When `true`, the hook automatically calls `observer.unobserve(element)` the first time `entry.isIntersecting` is `true`. `isInView` remains `true` afterward, saving observer resources for one-time animations or lazy-loaded content.

```jsx
const { ref, isInView } = useInView({ triggerOnce: true });
```

### `initialInView` (default: `false`)

Sets the initial `isInView` state before the `IntersectionObserver` runs on mount. Useful for server-side rendering (SSR) or above-the-fold hero content that should render as visible immediately without waiting for the first observer callback.

```jsx
const { ref, isInView } = useInView({ initialInView: true });
```

### `skip` (default: `false`)

When `true`, the `IntersectionObserver` is not created and the element is not observed. Useful when waiting for data to finish loading or conditionally disabling observation.

```jsx
const { ref, isInView } = useInView({
  skip: isLoading,
});
```

### `onChange` (default: `() => {}`)

Callback function invoked every time the intersection state updates. Receives two arguments:

1. `inView` (`boolean`): Whether the element is currently intersecting.
2. `entry` (`IntersectionObserverEntry`): The raw browser observer entry containing `intersectionRatio`, `boundingClientRect`, `time`, etc.

```jsx
import { useCallback } from "react";
import useInView from "react-use-in-view";

function AnalyticsBanner() {
  const handleChange = useCallback((inView, entry) => {
    if (inView) {
      console.log("Banner visible! Ratio:", entry.intersectionRatio);
    }
  }, []);

  const { ref } = useInView({
    threshold: 0.5,
    triggerOnce: true,
    onChange: handleChange,
  });

  return <div ref={ref}>Promotional Banner</div>;
}
```

---

## Best Practices & Tips

1. **Memoize `onChange` with `useCallback`:** Because `onChange` is listed in the hook's internal `useEffect` dependency array, passing a new inline arrow function on every render will disconnect and recreate the `IntersectionObserver` on each re-render. Wrap `onChange` in `useCallback` whenever possible.
2. **Memoize array `threshold` values:** If you pass an array like `threshold: [0, 0.5, 1]`, define it outside the component or wrap it in `useMemo` so its reference stays stable across renders.
3. **Always attach `ref` to a real DOM element:** If you pass `ref` to a custom React component, make sure that component forwards the `ref` (using `React.forwardRef` or React 19 `ref` prop) to an underlying DOM node.
4. **Use callback ref state for `root`:** Because `useRef` changes don't trigger re-renders, store a custom scroll `root` element in `useState` (via `ref={setContainer}`) so `useInView` receives the mounted element.

---

## Contributing & Issues

Found a bug or want to suggest an improvement? Open an issue or pull request on [GitHub](https://www.google.com/search?q=https%3A%2F%2Fgithub.com%2Falsiam-programmer%2Freact-use-in-view).
