"use client";

import { useRef, useState } from "react";

import {
  UploadCloud,
  FileText,
  X,
  LoaderCircle,
} from "lucide-react";

import { extractResumeText } from "@/lib/pdf";

interface ResumeInputProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export default function ResumeInput({
  value,
  onChange,
  disabled,
}: ResumeInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const [fileName, setFileName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);

  async function handleFile(file?: File) {
    if (!file || disabled || loading) return;

    setLoading(true);
    setError("");

    try {
      const text = await extractResumeText(file);

      if (text.length > 20000) {
        throw new Error(
          "Resume exceeds the 20,000 character limit."
        );
      }

      onChange(text);
      setFileName(file.name);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Unable to read the file."
      );
    } finally {
      setLoading(false);

      if (inputRef.current) {
        inputRef.current.value = "";
      }
    }
  }

  function clearResume() {
    setFileName("");
    setError("");
    onChange("");
  }

  return (
    <section className="space-y-3 rounded-xl border border-slate-200 bg-white p-5">
      <div>
        <h2 className="text-sm font-semibold text-slate-900">
          01. Candidate Resume Source
        </h2>

        <p className="mt-1 text-xs text-slate-500">
          Upload your resume or paste its content.
        </p>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.txt"
        className="hidden"
        disabled={disabled || loading}
        onChange={(event) =>
          void handleFile(event.target.files?.[0])
        }
      />

      <button
        type="button"
        disabled={disabled || loading}
        onClick={() => inputRef.current?.click()}
        onDragOver={(event) => {
          event.preventDefault();
          if (!disabled) setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          void handleFile(event.dataTransfer.files[0]);
        }}
        className={`flex w-full flex-col items-center rounded-lg border-2 border-dashed px-4 py-6 transition disabled:opacity-50 ${
          dragging
            ? "border-indigo-500 bg-indigo-50"
            : "border-slate-200 bg-slate-50 hover:border-indigo-400"
        }`}
      >
        {loading ? (
          <LoaderCircle
            size={28}
            className="animate-spin text-indigo-600"
          />
        ) : (
          <UploadCloud
            size={28}
            className="text-indigo-500"
          />
        )}

        <span className="mt-3 text-sm font-medium text-slate-700">
          {loading
            ? "Extracting resume text..."
            : "Drag and drop or browse files"}
        </span>

        <span className="mt-1 text-xs text-slate-400">
          PDF or TXT · Maximum 5 MB
        </span>
      </button>

      {fileName && (
        <div className="flex items-center gap-3 rounded-md bg-indigo-50 p-3">
          <FileText size={18} className="text-indigo-600" />

          <span className="flex-1 truncate text-xs font-medium text-slate-700">
            {fileName}
          </span>

          <button
            type="button"
            disabled={disabled || loading}
            onClick={clearResume}
            aria-label="Remove resume"
            className="text-slate-500 hover:text-red-600"
          >
            <X size={16} />
          </button>
        </div>
      )}

      <textarea
        value={value}
        disabled={disabled || loading}
        maxLength={20000}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Or paste your resume content here..."
        className="min-h-[150px] w-full resize-y rounded-lg border border-slate-200 p-3 text-sm text-slate-800 outline-none focus:border-indigo-500"
      />

      <div className="flex justify-between text-xs text-slate-400">
        <span>{value.length.toLocaleString()} / 20,000</span>

        <button
          type="button"
          disabled={disabled || loading}
          onClick={clearResume}
          className="font-medium text-indigo-600"
        >
          Clear
        </button>
      </div>

      {error && (
        <p role="alert" className="text-xs text-red-600">
          {error}
        </p>
      )}
    </section>
  );
}