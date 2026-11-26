interface JobDescriptionInputProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  required?: boolean;
}

export default function JobDescriptionInput({
  value,
  onChange,
  disabled,
  required = true,
}: JobDescriptionInputProps) {
  return (
    <section className="space-y-3 rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-slate-900">
          02. Target Job Specification
        </h2>

        <span className="text-xs text-slate-400">
          {required ? "Required" : "Optional"}
        </span>
      </div>

      <p className="text-xs text-slate-500">
        Provide the target role and its requirements.
      </p>

      <textarea
        value={value}
        disabled={disabled}
        maxLength={20000}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Paste the job description, required skills and qualifications..."
        className="min-h-[180px] w-full resize-y rounded-lg border border-slate-200 p-3 text-sm text-slate-800 outline-none focus:border-indigo-500"
      />

      <div className="flex justify-between text-xs text-slate-400">
        <span>
          {value.length.toLocaleString()} / 20,000
        </span>

        <button
          type="button"
          disabled={disabled}
          onClick={() => onChange("")}
          className="font-medium text-indigo-600"
        >
          Clear
        </button>
      </div>
    </section>
  );
}