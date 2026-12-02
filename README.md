# `react-use-in-view`

A lightweight, zero-dependency React hook built on the native Intersection Observer API to track when an element enters or leaves the browser viewport.

## Overview

`react-use-in-view` abstracts the browser's `IntersectionObserver` lifecycle into a declarative React hook, eliminating manual observer setup and teardown across components. It provides real-time visibility state updates without relying on main-thread `scroll` event listeners.

### Key Benefits

* **Zero Runtime Dependencies:** Built directly on native browser APIs with only React as a peer dependency.
* **Performant:** Leverages asynchronous intersection callbacks rather than continuous scroll listeners.
* **Automatic Cleanup:** Disconnects observers automatically upon component unmount or dependency updates.
* **Configurable:** Supports custom visibility thresholds to fine-tune intersection triggers.
* **Framework Ready:** Seamless integration with standard React applications and Next.js.

---

## Installation

Install the package via npm (or your preferred package manager):

```bash
npm install react-use-in-view
```

---

## Common Use Cases

* **Viewport Animations:** Trigger CSS transitions, fade-ins, or slide-up effects as elements scroll into view.
* **Deferred Media Loading:** Lazy-load images, iframes, or heavy components on demand.
* **Animated Counters:** Initiate statistical counters when metrics become visible to the user.
* **Media Playback Control:** Automatically play or pause `<video>` elements based on viewport presence.
* **Infinite Scroll:** Observe sentinel elements at the bottom of lists to trigger pagination requests.
* **Navigation Spying:** Highlight active navigation links corresponding to the currently visible page section.
* **Engagement Telemetry:** Track impression metrics when specific content blocks enter the viewport.

---

## Usage

### React

```jsx
import useInView from "react-use-in-view";

export default function ViewportTracker() {
  const { ref, isInView } = useInView({
    threshold: 0.1,
  });

  return (
    <div ref={ref}>
      {isInView ? "Element is visible" : "Element is not visible"}
    </div>
  );
}
```

### Next.js (App Router)

When using the Next.js App Router, invoke the hook within a Client Component using the `"use client"` directive:

```jsx
"use client";

import useInView from "react-use-in-view";

export default function ViewportTracker() {
  const { ref, isInView } = useInView({
    threshold: 0.1,
  });

  return (
    <div ref={ref}>
      {isInView ? "Visible" : "Not Visible"}
    </div>
  );
}
```

---

## API Reference

```js
const { ref, isInView } = useInView(options);
```

### Parameters

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `threshold` | `number` | `0.1` | A value between `0.0` and `1.0` indicating the percentage of the target element that must be visible before triggering an intersection update. |

### Return Values

| Property | Type | Description |
| :--- | :--- | :--- |
| `ref` | `React.RefObject` | Ref object to attach to the target DOM element you want to observe. |
| `isInView` | `boolean` | `true` when the target element intersects the viewport according to the configured threshold; otherwise `false`. |

---

## Threshold Configuration

Customize the `threshold` option to control how much of the element must enter the viewport before `isInView` evaluates to `true`:

```jsx
// Trigger when 10% of the element is visible (default)
useInView({ threshold: 0.1 });

// Trigger when 50% of the element is visible
useInView({ threshold: 0.5 });

// Trigger only when 100% of the element is visible
useInView({ threshold: 1 });
```

> **Note:** While the underlying native Intersection Observer API accepts an array of numeric thresholds, this implementation currently documents a single numeric value between `0` and `1`.

---

## Requirements & Compatibility

* **React:** Requires React 18.0 or later.
* **Next.js:** Must be used inside a Client Component (`"use client"`) when using the App Router.
* **Browser Support:** Compatible with all modern browsers supporting the native [Intersection Observer API](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API). Legacy browsers require an `intersection-observer` polyfill.

---

## License

MIT License

Copyright (c) 2026 Al Siam Programmer

See the [LICENSE](LICENSE) file for full details.