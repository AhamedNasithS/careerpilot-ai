"use client";

import { useEffect, useRef } from "react";
import { AlertTriangle } from "lucide-react";

interface DeleteConfirmationProps {
  open: boolean;
  title: string;
  description: string;
  onCancel: () => void;
  onConfirm: () => void;
}

export default function DeleteConfirmation({
  open,
  title,
  description,
  onCancel,
  onConfirm,
}: DeleteConfirmationProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="delete-dialog-title"
      aria-describedby="delete-dialog-description"
      onCancel={(event) => {
        event.preventDefault();
        onCancel();
      }}
      className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-md rounded-xl bg-white p-6 shadow-xl backdrop:bg-slate-900/40"
    >
      <div className="mb-4 w-fit rounded-full bg-red-50 p-3 text-red-600">
        <AlertTriangle size={24} />
      </div>

      <h2
        id="delete-dialog-title"
        className="text-lg font-semibold text-slate-900"
      >
        {title}
      </h2>

      <p
        id="delete-dialog-description"
        className="mt-2 text-sm leading-relaxed text-slate-500"
      >
        {description}
      </p>

      <div className="mt-6 flex justify-end gap-3">
        <button
          autoFocus
          onClick={onCancel}
          className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
        >
          Cancel
        </button>

        <button
          onClick={onConfirm}
          className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
        >
          Delete
        </button>
      </div>
    </dialog>
  );
}