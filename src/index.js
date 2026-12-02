import { useEffect, useRef, useState } from "react";

/**
 * Detect whether an element is visible in the viewport.
 *
 * @param {Object} options
 * @param {number} options.threshold - Visibility threshold (0 to 1).
 * @returns {{ ref: React.RefObject, isInView: boolean }}
 */
export default function useInView({ threshold = 0.1 } = {}) {
    const ref = useRef(null);
    const [isInView, setIsInView] = useState(false);

    useEffect(() => {
        const element = ref.current;

        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsInView(entry.isIntersecting);
            },
            { threshold }
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, [threshold]);

    return { ref, isInView };
}