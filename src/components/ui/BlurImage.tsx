import { useMemo, useState } from "react";

type NativeImgProps = Omit<
  React.ImgHTMLAttributes<HTMLImageElement>,
  "src" | "alt" | "onLoad"
>;

export interface BlurImageProps extends NativeImgProps {
  src: string;
  alt: string;
  /**
   * Optional small thumbnail URL. If omitted, we try to derive a smaller
   * Google Drive thumbnail URL. If we still can't, we fall back to using `src`
   * as the placeholder (blurred).
   */
  thumbSrc?: string;
  /**
   * Wrapper className (applies to the outer div).
   * Use this to control sizing/aspect-ratio/rounding/overflow.
   */
  wrapperClassName?: string;
  /**
   * Image className (applies to the actual <img>).
   */
  imgClassName?: string;
  /**
   * Width in pixels for derived Google Drive thumbnails.
   */
  driveThumbWidth?: number;
}

function deriveGoogleDriveThumbUrl(src: string, width: number): string | null {
  const w = Math.max(16, Math.min(2000, Math.floor(width)));

  // If it's already using the drive thumbnail endpoint, just rewrite sz=w...
  if (src.includes("drive.google.com/thumbnail")) {
    if (src.includes("sz=w")) {
      return src.replace(/sz=w\d+/g, `sz=w${w}`);
    }
    const joiner = src.includes("?") ? "&" : "?";
    return `${src}${joiner}sz=w${w}`;
  }

  // If it’s a Drive file URL, convert to thumbnail endpoint.
  const match = src.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (match) {
    return `https://drive.google.com/thumbnail?id=${match[1]}&sz=w${w}`;
  }

  return null;
}

export default function BlurImage({
  src,
  alt,
  thumbSrc,
  wrapperClassName,
  imgClassName,
  driveThumbWidth = 96,
  loading,
  decoding,
  fetchPriority,
  style,
  ...imgProps
}: BlurImageProps) {
  const [loaded, setLoaded] = useState(false);

  const placeholderSrc = useMemo(() => {
    if (thumbSrc && thumbSrc.trim()) return thumbSrc.trim();
    const derived = deriveGoogleDriveThumbUrl(src, driveThumbWidth);
    return derived ?? src;
  }, [thumbSrc, src, driveThumbWidth]);

  return (
    <div className={wrapperClassName} style={{ position: "relative", ...style }}>
      {/* Blurred thumbnail layer */}
      <div
        aria-hidden="true"
        className={[
          "absolute inset-0",
          "bg-center bg-cover",
          "scale-110 blur-2xl",
          "transition-opacity duration-300",
          loaded ? "opacity-0" : "opacity-100",
        ].join(" ")}
        style={{ backgroundImage: `url("${placeholderSrc}")` }}
      />

      {/* Optional shimmer to hide compression artifacts */}
      <div
        aria-hidden="true"
        className={[
          "absolute inset-0",
          "bg-gradient-to-tr from-transparent via-white/10 to-transparent",
          "transition-opacity duration-300",
          loaded ? "opacity-0" : "opacity-100",
        ].join(" ")}
      />

      <img
        {...({
          ...imgProps,
          src,
          alt,
          loading,
          decoding: decoding ?? "async",
          fetchpriority: fetchPriority,
          onLoad: () => setLoaded(true),
          className: [
            "relative z-[1]",
            "transition-opacity duration-300",
            loaded ? "opacity-100" : "opacity-0",
            imgClassName ?? "",
          ].join(" "),
        } as React.ImgHTMLAttributes<HTMLImageElement>)}
      />
    </div>
  );
}

