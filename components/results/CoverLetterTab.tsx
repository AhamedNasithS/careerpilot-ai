"use client";

import { useState } from "react";

import {
  Copy,
  Download,
  Check,
  RotateCcw,
  Mail,
  Sparkles,
} from "lucide-react";

import type { CoverLetterResult } from "@/lib/ai/schemas";

import ResultCard from "./ResultCard";

interface CoverLetterTabProps {
  data: CoverLetterResult;
}

export default function CoverLetterTab({
  data,
}: CoverLetterTabProps) {
  const [subject, setSubject] = useState(data.subject);
  const [content, setContent] = useState(data.content);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  const isModified =
    subject !== data.subject ||
    content !== data.content;

  const wordCount = content.trim()
    ? content.trim().split(/\s+/).length
    : 0;

  async function handleCopy() {
    try {
      setError("");

      await navigator.clipboard.writeText(
        `${subject}\n\n${content}`
      );

      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setError(
        "Unable to copy the cover letter. Please try again."
      );
    }
  }

  function handleDownload() {
    const blob = new Blob(
      [`${subject}\n\n${content}`],
      {
        type: "text/plain;charset=utf-8",
      }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "careerpilot-cover-letter.txt";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    window.setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 1000);
  }

  function handleReset() {
    setSubject(data.subject);
    setContent(data.content);
    setError("");
    setCopied(false);
  }

  return (
    <div className="space-y-5">
      <ResultCard
        title="Personalized Cover Letter"
        description="Review and customize your AI-generated application letter."
      >
        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 rounded-md bg-indigo-50 px-3 py-2 text-xs font-medium text-indigo-600">
            <Sparkles size={15} />
            AI Generated
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={!isModified}
              onClick={handleReset}
              className="flex items-center gap-2 rounded-md border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <RotateCcw size={15} />
              Reset
            </button>

            <button
              type="button"
              onClick={handleCopy}
              disabled={!content.trim()}
              className="flex items-center gap-2 rounded-md border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-50 disabled:opacity-40"
            >
              {copied ? (
                <Check
                  size={15}
                  className="text-emerald-600"
                />
              ) : (
                <Copy size={15} />
              )}

              {copied ? "Copied" : "Copy"}
            </button>

            <button
              type="button"
              onClick={handleDownload}
              disabled={!content.trim()}
              className="flex items-center gap-2 rounded-md bg-indigo-600 px-3 py-2 text-xs font-medium text-white transition hover:bg-indigo-700 disabled:opacity-40"
            >
              <Download size={15} />
              Download
            </button>
          </div>
        </div>

        {error && (
          <p
            role="alert"
            className="mt-3 rounded-md bg-red-50 p-3 text-xs text-red-600"
          >
            {error}
          </p>
        )}

        {/* Document Editor */}
        <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-6">
          <div className="mx-auto max-w-3xl rounded-lg border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            {/* Subject */}
            <div className="mb-5 border-b border-slate-200 pb-5">
              <div className="mb-3 flex items-center gap-2">
                <Mail
                  size={18}
                  className="text-indigo-600"
                />

                <label
                  htmlFor="cover-letter-subject"
                  className="text-xs font-semibold uppercase tracking-wide text-slate-500"
                >
                  Subject
                </label>
              </div>

              <input
                id="cover-letter-subject"
                value={subject}
                onChange={(event) =>
                  setSubject(event.target.value)
                }
                className="w-full rounded-md border border-transparent px-2 py-2 text-base font-semibold text-slate-900 outline-none transition hover:border-slate-200 focus:border-indigo-400"
                placeholder="Enter subject"
              />
            </div>

            {/* Letter Content */}
            <textarea
              aria-label="Cover letter content"
              value={content}
              onChange={(event) =>
                setContent(event.target.value)
              }
              spellCheck
              className="min-h-[450px] w-full resize-y rounded-md border border-transparent p-2 text-sm leading-7 text-slate-700 outline-none transition hover:border-slate-200 focus:border-indigo-400"
              placeholder="Your cover letter content..."
            />

            {/* Document Information */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-4">
              <div className="flex gap-4 text-xs text-slate-400">
                <span>{wordCount} words</span>

                <span>
                  {content.length.toLocaleString()} characters
                </span>
              </div>

              <span
                className={`text-xs font-medium ${
                  isModified
                    ? "text-amber-600"
                    : "text-emerald-600"
                }`}
              >
                {isModified
                  ? "Modified draft"
                  : "Original AI draft"}
              </span>
            </div>
          </div>
        </div>
      </ResultCard>

      {/* Review Guidance */}
      <ResultCard title="Before Sending Your Application">
        <div className="space-y-3">
          {[
            "Verify the company name and job title.",
            "Confirm that all experience and qualifications are accurate.",
            "Personalize the greeting where possible.",
            "Review the letter before submitting your application.",
          ].map((item, index) => (
            <div
              key={index}
              className="flex items-start gap-3 text-sm text-slate-600"
            >
              <Check
                size={17}
                className="mt-0.5 shrink-0 text-emerald-600"
              />

              {item}
            </div>
          ))}
        </div>
      </ResultCard>
    </div>
  );
}