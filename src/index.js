import { useEffect, useRef, useState } from "react";

/**
 * A custom React hook that detects whether an element is visible
 * within the viewport using the Intersection Observer API.
 *
 * @param {Object} [options={}] - Configuration options.
 * @param {number|number[]} [options.threshold=0.1] - Visibility threshold (0 to 1).
 * @param {string} [options.rootMargin="0px"] - Margin around the root element.
 * @param {Element|null} [options.root=null] - Root element used for intersection detection.
 * @param {boolean} [options.trackVisibility=false] - Enables visibility tracking when supported.
 * @param {number} [options.delay=0] - Minimum notification delay for visibility tracking.
 * @param {boolean} [options.triggerOnce=false] - Stop observing after the element becomes visible once.
 * @param {boolean} [options.initialInView=false] - Initial visibility state.
 * @param {boolean} [options.skip=false] - Skip intersection observation.
 * @param {(inView: boolean, entry: IntersectionObserverEntry) => void} [options.onChange=()=>{}] - Callback triggered when intersection changes.
 *
 * @returns {{ ref: React.RefObject, isInView: boolean }}
 * Returns a ref to attach to an element and its current visibility state.
 */

export default function useInView({
    threshold = 0.1,
    rootMargin = "0px",
    root = null,
    trackVisibility = false,
    delay = 0,
    triggerOnce = false,
    initialInView = false,
    skip = false,
    onChange = () => {},
} = {}) {
    const ref = useRef(null);

    const [isInView, setIsInView] = useState(initialInView);

    useEffect(() => {
        const element = ref.current;

        if (!element || skip) return;

        let observer;

        const callback = ([entry]) => {
            const inView = entry.isIntersecting;

            setIsInView(inView);
            onChange(inView, entry);

            if (inView && triggerOnce) {
                observer?.unobserve(element);
            }
        };

        const options = {
            threshold,
            rootMargin,
            root,
        };

        if (trackVisibility) {
            options.trackVisibility = true;
            options.delay = Math.max(100, delay);
        }

        observer = new IntersectionObserver(callback, options);

        observer.observe(element);

        return () => observer.disconnect();
    }, [
        threshold,
        rootMargin,
        root,
        trackVisibility,
        delay,
        triggerOnce,
        skip,
        onChange,
    ]);

    return { ref, isInView };
}