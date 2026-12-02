# `useInView`

A lightweight, zero-dependency React hook built on the native Intersection Observer API to track element viewport visibility.

## Overview

`useInView` abstracts the browser's `IntersectionObserver` lifecycle into a declarative React hook, eliminating manual observer setup and teardown across components. It provides real-time visibility state updates without relying on performance-heavy scroll event listeners.

### Key Benefits

* **Zero Dependencies:** Built directly on browser-native APIs with no external runtime overhead.
* **Performant:** Leverages asynchronous intersection callbacks rather than main-thread `scroll` listeners.
* **Automatic Cleanup:** Disconnects observers automatically upon component unmount or dependency updates.
* **Configurable:** Supports custom intersection thresholds to control visibility triggers.

---

## Common Use Cases

* **Viewport Animations:** Trigger CSS transitions or keyframe animations as elements scroll into view.
* **Deferred Media Loading:** Load images, iframes, or heavy components on demand.
* **Media Playback Control:** Automatically play or pause `<video>` elements based on viewport presence.
* **Infinite Scroll:** Observe sentinel elements at the end of lists to trigger pagination requests.
* **Navigation Spying:** Highlight active navigation links corresponding to the currently visible page section.
* **Engagement Telemetry:** Track impression metrics when specific content blocks enter the viewport.

---

## Installation

Add the `useInView` hook to your project's hooks directory:

```text
src/
└── hooks/
    └── useInView.js
```

---

## Usage

```jsx
"use client";

import useInView from "@/hooks/useInView";

export default function ViewportTracker() {
  const { ref, isInView } = useInView({
    threshold: 0.1,
  });

  return (
    <section
      ref={ref}
      className={isInView ? "opacity-100" : "opacity-0"}
    >
      <h2>Observed Section</h2>
      <p>Current status: {isInView ? "Visible" : "Hidden"}</p>
    </section>
  );
}
```

---

## API Reference

```js
const { ref, isInView } = useInView(options);
```

### Parameters

| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `options.threshold` | `number` | `0.1` | A value between `0.0` and `1.0` indicating the percentage of the target element that must be visible before triggering an intersection update. |

### Return Values

| Property | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `ref` | `React.RefObject` | `null` | Ref object to attach to the target DOM element. |
| `isInView` | `boolean` | `false` | `true` when the target element intersects the viewport according to the configured threshold; otherwise `false`. |

---

## Requirements & Compatibility

* **React:** Requires React 16.8+ (Hooks support).
* **Next.js (App Router):** Must be used within a Client Component (`"use client"`).
* **Browser Support:** Compatible with all modern browsers supporting the native [Intersection Observer API](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API). Older environments (e.g., Internet Explorer) require an `intersection-observer` polyfill.

---

## License

Distributed under the [MIT License](https://opensource.org/licenses/MIT).
