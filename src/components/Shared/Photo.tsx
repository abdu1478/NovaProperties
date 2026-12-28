import { useState } from "react";
import { cn } from "@/lib/utils";

/** Has to match images.sizes in vercel.json. */
const WIDTHS = [256, 640, 1080, 1920];

/** Vercel resizes photos and keeps them on its network, so none are read from the sleeping API server. */
const resized = (src: string, width: number) => `/_vercel/image?url=${encodeURIComponent(src)}&w=${width}&q=75`;

interface PhotoProps extends React.ComponentProps<"img"> {
  /** How wide the photo is shown, as in the img attribute. */
  sizes: string;
  /** Show the small copy, which a card has already loaded, until the large one arrives. */
  preview?: boolean;
}

/** An image that fills its frame. Always loads straight away, never on scroll. */
const Photo = ({ src, alt, className, sizes, preview, style, ...props }: PhotoProps) => {
  const [failed, setFailed] = useState<{ src?: string; times: number }>({ times: 0 });
  // First failure: use the original file. Second: there is no photo.
  const failures = failed.src === src ? failed.times : 0;

  if (!src || failures > 1) {
    return (
      <div className={cn("flex size-full items-center justify-center bg-muted p-2 text-center text-sm text-muted-foreground", className)}>
        No photo
      </div>
    );
  }

  const resize = import.meta.env.PROD && failures === 0;
  return (
    <img
      key={failures}
      sizes={resize ? sizes : undefined}
      srcSet={resize ? WIDTHS.map((w) => `${resized(src, w)} ${w}w`).join(", ") : undefined}
      src={src}
      alt={alt}
      onError={() => setFailed({ src, times: failures + 1 })}
      className={cn("size-full bg-muted object-cover", className)}
      style={resize && preview ? { background: `url("${resized(src, 640)}") center / cover`, ...style } : style}
      {...props}
    />
  );
};

export default Photo;
