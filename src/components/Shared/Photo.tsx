import { useState } from "react";
import { cn } from "@/lib/utils";

interface PhotoProps extends React.ComponentProps<"img"> {
  /** Load straight away, for photos visible when the page opens. */
  eager?: boolean;
}

/** An image that fills its frame, with a plain placeholder when the file is missing. */
const Photo = ({ src, alt, className, eager = false, ...props }: PhotoProps) => {
  const [failedSrc, setFailedSrc] = useState<string>();

  if (!src || failedSrc === src) {
    return (
      <div className={cn("flex size-full items-center justify-center bg-muted p-4 text-center text-sm text-muted-foreground", className)}>
        Photo not available
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailedSrc(src)}
      className={cn("size-full bg-muted object-cover", className)}
      {...props}
    />
  );
};

export default Photo;
