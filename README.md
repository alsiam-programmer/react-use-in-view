
# React Use In View

A lightweight custom React Hook built with the Intersection Observer API to detect when an element enters or leaves the browser viewport.

## Why Use This Hook?

The `useInView` hook helps you detect whether a specific HTML element is currently visible in the viewport.

Instead of manually writing Intersection Observer logic in every React component, you can reuse this hook wherever visibility detection is needed.

### Why Should You Use It?

- **Reusable:** Write the observer logic once and use it in multiple components.
- **Performance Friendly:** Uses the native Intersection Observer API instead of continuous scroll event listeners.
- **Clean Code:** Keeps your React components simple and readable.
- **Configurable:** Supports a custom threshold value.
- **Dynamic:** Automatically updates when an element enters or leaves the viewport.

## Where Can You Use It?

You can use this hook in many real-world React applications.

### 1. Scroll Animations
Trigger animations when elements enter the viewport.

### 2. Lazy Loading
Load images, videos, or other resources only when they become visible.

### 3. Scroll Reveal Effects
Show content with fade-in, slide-up, or other animations while scrolling.

### 4. Counter Animations
Start animated statistics when the counter section becomes visible.

### 5. Navbar Active Sections
Detect visible sections to update active navigation links.

### 6. Video Playback
Play or pause videos based on their visibility.

### 7. Infinite Scrolling
Detect when a user reaches the bottom of a list to load more content.

### 8. Analytics Tracking
Detect when a particular section becomes visible to track user engagement.

## Features

- Custom React Hook
- Intersection Observer API
- Configurable threshold
- Real-time visibility detection
- Automatic observer cleanup
- Reusable across components

## Installation

Copy the `useInView` hook into your project's hooks directory.

Example:

```text
src/
└── hooks/
    └── useInView.js
```

## Usage

```jsx
"use client";

import useInView from "@/hooks/useInView";

export default function Example() {
    const { ref, isInView } = useInView({
        threshold: 0.1,
    });

    return (
        <div
            ref={ref}
            className={isInView ? "visible" : "hidden"}
        >
            <h2>Hello, React!</h2>
            <p>This element is being observed.</p>
        </div>
    );
}
```

## Hook API

```js
useInView({ threshold: 0.1 })
```

| Property | Type | Default | Description |
|---|---|---|---|
| threshold | Number | 0.1 | Percentage of the element that must be visible to trigger the observer. |
| ref | RefObject | null | Attach this ref to the element you want to observe. |
| isInView | Boolean | false | Indicates whether the element is intersecting the viewport. |

## Browser Support

This hook uses the native `IntersectionObserver` API.

Modern browsers support this API. Older browsers may require a polyfill.

## Requirements

- React
- React DOM
- Client Component (for Next.js App Router)
- Browser support for Intersection Observer API

## License

MIT License
