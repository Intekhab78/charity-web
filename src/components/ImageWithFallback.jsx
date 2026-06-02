import React, { useState } from "react";

const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='600' height='400'><rect fill='#f3f4f6' width='100%' height='100%'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='#9ca3af' font-size='20'>No image</text></svg>`;
const PLACEHOLDER = `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;

export default function ImageWithFallback({ src, alt = "", className = "" }) {
    const [currentSrc, setCurrentSrc] = useState(src || PLACEHOLDER);

    const handleError = () => {
        if (currentSrc !== PLACEHOLDER) setCurrentSrc(PLACEHOLDER);
    };

    return (
        <img
            src={currentSrc}
            alt={alt}
            className={className}
            onError={handleError}
        />
    );
}
