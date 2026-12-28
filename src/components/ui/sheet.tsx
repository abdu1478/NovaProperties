import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { AnimatePresence, motion, useDragControls, type PanInfo } from "framer-motion";
import { Button } from "@/components/ui/button";

interface SheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const spring = { type: "spring", bounce: 0, duration: 0.4 } as const;

/** How far a flick would carry on, given its speed in px/s. */
const project = (velocity: number, rate = 0.998) => ((velocity / 1000) * rate) / (1 - rate);

const SheetPanel = ({ onClose, title, children }: Omit<SheetProps, "open">) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const drag = useDragControls();

  // A native modal dialog keeps focus inside. It is already off the page when it closes, so focus goes back by hand.
  useEffect(() => {
    const el = dialog.current!;
    const opener = document.activeElement as HTMLElement | null;
    if (!el.open) el.showModal();
    return () => {
      el.close();
      opener?.focus({ preventScroll: true });
    };
  }, []);

  const handleDragEnd = (_: unknown, { offset, velocity }: PanInfo) => {
    if (offset.y + project(velocity.y) > panel.current!.offsetHeight / 2) onClose();
  };

  return (
    <motion.dialog
      ref={dialog}
      aria-label={title}
      initial="closed"
      animate="open"
      exit="closed"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      className="fixed inset-0 m-0 flex size-full max-h-none max-w-none flex-col justify-end overflow-hidden bg-transparent text-foreground backdrop:bg-transparent sm:justify-center"
    >
      <motion.div
        variants={{ closed: { opacity: 0 }, open: { opacity: 1 } }}
        transition={spring}
        onClick={onClose}
        className="absolute inset-0 bg-black/45"
      />
      <motion.div
        ref={panel}
        variants={{ closed: { y: window.innerHeight }, open: { y: 0 } }}
        transition={spring}
        drag="y"
        dragListener={false}
        dragControls={drag}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0.06, bottom: 1 }}
        onDragEnd={handleDragEnd}
        className="relative mx-auto flex max-h-[88svh] w-full max-w-xl flex-col rounded-t-3xl bg-background shadow-2xl sm:rounded-3xl dark:bg-card"
      >
        <div
          onPointerDown={(e) => drag.start(e)}
          className="flex shrink-0 touch-none items-center justify-between gap-4 px-6 pt-5 pb-3 select-none"
        >
          <span aria-hidden="true" className="absolute inset-x-0 top-2 mx-auto h-1 w-9 rounded-full bg-input/60 sm:hidden" />
          <h2 className="text-2xl">{title}</h2>
          <Button
            variant="secondary"
            size="icon"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={onClose}
            aria-label="Close"
          >
            <X className="size-5" />
          </Button>
        </div>
        <div className="overflow-y-auto overscroll-contain px-6 pt-3 pb-[max(1.5rem,env(safe-area-inset-bottom))]">{children}</div>
      </motion.div>
    </motion.dialog>
  );
};

/** Slides up from the bottom. Drag its header down, press Escape or click outside to close it. */
export const Sheet = ({ open, ...props }: SheetProps) => (
  <AnimatePresence>{open && <SheetPanel {...props} />}</AnimatePresence>
);
