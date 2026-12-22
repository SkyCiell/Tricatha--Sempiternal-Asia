import React, { useState, useEffect } from "react";
import { IMAGE_MANIFEST } from "../data/imageManifest";

/**
 * Responsive <picture> image wrapper backed by IMAGE_MANIFEST.
 * Serves compact WebP srcSet variants on mobile/desktop while keeping
 * the original high-res asset as fallback and preserving intrinsic dimensions.
 */
export default function OptimizedImage({
  src,
  alt = "",
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
  className = "",
  pictureClassName = "contents",
  style,
  loading = "lazy",
  decoding = "async",
  fetchPriority,
  fallbackSrc,
  onError,
  width,
  height,
  ...rest
}) {
  const [activeSrc, setActiveSrc] = useState(src);

  useEffect(() => {
    setActiveSrc(src);
  }, [src]);

  const meta = activeSrc ? IMAGE_MANIFEST[activeSrc] : null;
  const webpSrcSet = meta?.webp
    ? Object.entries(meta.webp)
        .sort((a, b) => Number(a[0]) - Number(b[0]))
        .map(([w, url]) => `${encodeURI(url)} ${w}w`)
        .join(", ")
    : null;

  const resolvedWidth = width || meta?.w;
  const resolvedHeight = height || meta?.h;

  const handleError = (e) => {
    if (fallbackSrc && activeSrc !== fallbackSrc) {
      setActiveSrc(fallbackSrc);
    }
    if (onError) {
      onError(e);
    }
  };

  return (
    <picture className={pictureClassName}>
      {webpSrcSet && (
        <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
      )}
      <img
        src={activeSrc ? encodeURI(activeSrc) : undefined}
        alt={alt}
        width={resolvedWidth}
        height={resolvedHeight}
        loading={loading}
        decoding={decoding}
        fetchPriority={fetchPriority}
        onError={handleError}
        className={className}
        style={style}
        {...rest}
      />
    </picture>
  );
}
