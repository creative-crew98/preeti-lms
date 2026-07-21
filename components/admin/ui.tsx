"use client";

import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import Modal from "./Modal";

export function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="mb-4 block">
      <span className="mb-1.5 block text-[0.8rem] font-medium text-ink-soft">{label}</span>
      {children}
    </label>
  );
}

const fieldClass =
  "w-full rounded-lg border border-ink/15 bg-cream/40 px-3.5 py-2.5 text-sm text-ink outline-none transition focus:border-gold focus:bg-white";

export function TextInput(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`${fieldClass} ${props.className ?? ""}`} />;
}

export function TextArea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={`${fieldClass} min-h-24 ${props.className ?? ""}`} />;
}

export function Select(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select {...props} className={`${fieldClass} ${props.className ?? ""}`} />;
}

export function PrimaryButton(
  props: React.ButtonHTMLAttributes<HTMLButtonElement>
) {
  return (
    <button
      {...props}
      className={`inline-flex items-center justify-center gap-2 rounded-lg bg-ink px-5 py-2.5 text-sm font-medium text-cream transition hover:bg-ink-2 disabled:opacity-50 ${props.className ?? ""}`}
    />
  );
}

export function GhostButton(props: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={`inline-flex items-center justify-center gap-2 rounded-lg border border-ink/15 px-5 py-2.5 text-sm font-medium text-ink transition hover:bg-ink/5 ${props.className ?? ""}`}
    />
  );
}

export function Badge({
  tone = "neutral",
  children,
}: {
  tone?: "neutral" | "success" | "warning" | "danger" | "gold";
  children: ReactNode;
}) {
  const tones: Record<string, string> = {
    neutral: "bg-ink/8 text-ink-soft",
    success: "bg-emerald-100 text-emerald-700",
    warning: "bg-amber-100 text-amber-700",
    danger: "bg-rose-100 text-rose-700",
    gold: "bg-gold-soft/60 text-[#8a672c]",
  };
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[0.72rem] font-medium capitalize ${tones[tone]}`}>
      {children}
    </span>
  );
}

export function ConfirmDialog({
  open,
  title,
  message,
  onCancel,
  onConfirm,
  confirmLabel = "Delete",
}: {
  open: boolean;
  title: string;
  message: string;
  onCancel: () => void;
  onConfirm: () => void;
  confirmLabel?: string;
}) {
  return (
    <Modal open={open} onClose={onCancel} title={title}>
      <p className="mb-6 text-sm text-ink-soft">{message}</p>
      <div className="flex justify-end gap-3">
        <GhostButton onClick={onCancel}>Cancel</GhostButton>
        <button
          onClick={onConfirm}
          className="rounded-lg bg-rose-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-rose-700"
        >
          {confirmLabel}
        </button>
      </div>
    </Modal>
  );
}
