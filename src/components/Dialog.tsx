import { useEffect, useRef, type ReactNode, type Ref } from 'react';

type Props = {
  open: boolean;
  /** Called after the dialog has closed (×, Esc, backdrop click, or `open` turning false). */
  onClose: () => void;
  id?: string;
  className?: string;
  labelledBy?: string;
  children: ReactNode;
  dialogRef?: Ref<HTMLDialogElement>;
};

/** A native modal <dialog>: focus trapping, Esc and the backdrop come from the browser. */
export default function Dialog({ open, onClose, id, className, labelledBy, children, dialogRef }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={node => {
        ref.current = node;
        if (typeof dialogRef === 'function') dialogRef(node);
        else if (dialogRef) dialogRef.current = node;
      }}
      id={id}
      className={className}
      aria-labelledby={labelledBy}
      onClose={onClose}
      onClick={event => {
        // A click on the backdrop lands on the <dialog> itself, outside its box.
        const dialog = ref.current;
        if (!dialog || event.target !== dialog) return;
        const r = dialog.getBoundingClientRect();
        if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
      }}
    >
      {children}
    </dialog>
  );
}
