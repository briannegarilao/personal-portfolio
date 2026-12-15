"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

type ModalProps = {
  labelledBy: string;
  children: React.ReactNode;
};

export function Modal({ labelledBy, children }: ModalProps) {
  const router = useRouter();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal();
  }, []);

  // Play the exit transition before the dialog actually closes.
  const dismiss = () => {
    const dialog = ref.current;
    if (!dialog || "closing" in dialog.dataset) return;
    dialog.dataset.closing = "";
    window.setTimeout(() => dialog.close(), 280);
  };

  return (
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      onClose={() => router.back()}
      onCancel={(event) => {
        event.preventDefault();
        dismiss();
      }}
      // A click that lands on the dialog itself is a click on the backdrop.
      onClick={(event) => {
        if (event.target === event.currentTarget) dismiss();
      }}
      className="m-auto max-h-[90svh] w-[min(72rem,calc(100%-2rem))] overflow-y-auto overscroll-contain border border-foreground bg-background p-0 text-foreground backdrop:bg-black/60"
    >
      <div>
        <div className="sticky top-0 flex justify-end border-b border-line bg-background px-6 py-3">
          <button
            type="button"
            onClick={dismiss}
            className="cursor-pointer underline underline-offset-4 hover:text-accent"
          >
            Close
          </button>
        </div>
        <div className="mx-auto max-w-4xl px-6 py-10 sm:px-10">{children}</div>
      </div>
    </dialog>
  );
}
