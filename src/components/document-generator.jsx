// @ts-nocheck
"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  ArrowDownToLine,
  CheckCircle2,
  ChevronRight,
  FileText,
  Loader2,
  RotateCcw,
} from "lucide-react";
import { useForm } from "react-hook-form";

import {
  averageOf,
  documentDefaults,
  documentFieldGroups,
  documentFields,
  documentSchema,
} from "@/lib/document-fields";

const fieldLookup = Object.fromEntries(documentFields.map((field) => [field.name, field]));

function parseFilename(contentDisposition, fallback) {
  if (!contentDisposition) return fallback;
  const utfMatch = contentDisposition.match(/filename\*=UTF-8''([^;]+)/i);
  if (utfMatch?.[1]) {
    try {
      return decodeURIComponent(utfMatch[1]);
    } catch {
      return utfMatch[1];
    }
  }
  const plainMatch = contentDisposition.match(/filename="?([^"]+)"?/i);
  return plainMatch?.[1] ?? fallback;
}

function downloadBlob(url, filename) {
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.rel = "noreferrer";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
}

const GROUP_ICONS = {
  general: "01",
  device: "02",
  measurements: "03",
};

function FieldBlock({ field, register, error }) {
  const registration =
    field.type === "number"
      ? register(field.name, {
          setValueAs: (value) => (value === "" ? undefined : Number(value)),
        })
      : register(field.name);

  const isReadOnly = field.name === "avg_1" || field.name === "avg_2";

  return (
    <div className="group space-y-1.5">
      <label htmlFor={field.name} className="block text-xs font-semibold uppercase tracking-widest text-slate-500">
        {field.label}
        {field.required && <span className="ml-1 text-teal-600">*</span>}
      </label>
      <div className="relative">
        <input
          id={field.name}
          type={field.type === "number" ? "number" : field.type === "date" ? "date" : "text"}
          step={field.type === "number" ? "any" : undefined}
          dir={field.type === "number" || field.type === "date" ? "ltr" : "auto"}
          placeholder={field.placeholder}
          autoComplete="off"
          readOnly={isReadOnly}
          className={[
            "h-11 w-full rounded-lg border px-3 text-sm outline-none transition-all duration-150",
            isReadOnly
              ? "border-slate-200 bg-slate-50 text-slate-500 cursor-default"
              : "border-slate-200 bg-white text-slate-900 placeholder:text-slate-300",
            "focus:border-teal-500 focus:ring-2 focus:ring-teal-500/15",
            error ? "border-rose-400 focus:border-rose-400 focus:ring-rose-500/15" : "",
          ]
            .filter(Boolean)
            .join(" ")}
          {...registration}
        />
        {isReadOnly && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[10px] font-medium uppercase tracking-widest text-teal-600/70">
            אוטומטי
          </span>
        )}
      </div>
      {field.helper && !isReadOnly ? (
        <p className="text-[11px] text-slate-400">{field.helper}</p>
      ) : null}
      {error ? (
        <p className="flex items-center gap-1 text-[11px] font-medium text-rose-600">
          <AlertCircle className="h-3 w-3" />
          {error.message}
        </p>
      ) : null}
    </div>
  );
}

function SectionHeader({ number, title, description }) {
  return (
    <div className="flex items-start gap-4">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal-600 text-xs font-bold text-white shadow-sm shadow-teal-600/30">
        {number}
      </div>
      <div className="pb-1 pt-0.5">
        <h3 className="text-base font-semibold text-slate-800">{title}</h3>
        {description && <p className="mt-0.5 text-xs leading-5 text-slate-500">{description}</p>}
      </div>
    </div>
  );
}

export default function DocumentGenerator() {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    getValues,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(documentSchema),
    defaultValues: documentDefaults,
    mode: "onTouched",
  });

  const [result, setResult] = useState(null);
  const [formError, setFormError] = useState("");
  const [status, setStatus] = useState("idle");

  const c1 = watch("c1");
  const c2 = watch("c2");
  const c3 = watch("c3");
  const cc1 = watch("cc1");
  const cc2 = watch("cc2");
  const cc3 = watch("cc3");

  useEffect(() => {
    const nextAverage1 = averageOf([c1, c2, c3]);
    if (nextAverage1 !== "" && nextAverage1 !== getValues("avg_1")) {
      setValue("avg_1", nextAverage1, { shouldValidate: true, shouldDirty: false });
    }
  }, [c1, c2, c3, getValues, setValue]);

  useEffect(() => {
    const nextAverage2 = averageOf([cc1, cc2, cc3]);
    if (nextAverage2 !== "" && nextAverage2 !== getValues("avg_2")) {
      setValue("avg_2", nextAverage2, { shouldValidate: true, shouldDirty: false });
    }
  }, [cc1, cc2, cc3, getValues, setValue]);

  useEffect(
    () => () => {
      if (result?.url) URL.revokeObjectURL(result.url);
    },
    [result]
  );

  const onSubmit = async (values) => {
    setStatus("generating");
    setFormError("");

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => null);
        throw new Error(payload?.error ?? "היצירה של המסמך נכשלה");
      }

      const blob = await response.blob();
      const filename = parseFilename(
        response.headers.get("content-disposition"),
        `calibration-${values.serial_num || "document"}.docx`
      );
      const url = URL.createObjectURL(blob);

      if (result?.url) URL.revokeObjectURL(result.url);

      setResult({
        url,
        filename,
        size: blob.size,
        generatedAt: new Date().toLocaleString("he-IL"),
      });
      setStatus("success");
      downloadBlob(url, filename);
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "אירעה שגיאה לא צפויה");
      setStatus("error");
    }
  };

  const handleGenerate = handleSubmit(onSubmit);

  const handleDownload = () => {
    if (result?.url) downloadBlob(result.url, result.filename);
  };

  const handleReset = () => {
    reset(documentDefaults);
    setResult(null);
    setFormError("");
    setStatus("idle");
  };

  const isLoading = isSubmitting || status === "generating";

  return (
    <main dir="rtl" className="min-h-screen bg-slate-50">
      {/* Top bar */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-4xl items-center gap-3 px-4 py-4 sm:px-6">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-600">
            <FileText className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-sm font-semibold text-slate-900">מחולל מסמכי כיול</h1>
            <p className="text-xs text-slate-500">מילוי הטופס וקבלת קובץ Word מוכן</p>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        {/* Success banner */}
        {status === "success" && result && (
          <div className="mb-6 flex items-center justify-between gap-4 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
              <div>
                <p className="text-sm font-semibold text-emerald-900">המסמך נוצר בהצלחה</p>
                <p className="text-xs text-emerald-700">
                  {result.filename} &middot; {Math.max(1, Math.round(result.size / 1024))} KB &middot; {result.generatedAt}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleDownload}
              className="flex shrink-0 items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-500"
            >
              <ArrowDownToLine className="h-3.5 w-3.5" />
              הורד שוב
            </button>
          </div>
        )}

        {/* Error banner */}
        {formError && (
          <div className="mb-6 flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 px-5 py-4">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-500" />
            <p className="text-sm text-rose-700">{formError}</p>
          </div>
        )}

        {/* Main form card */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {/* Card header */}
          <div className="border-b border-slate-100 bg-slate-50 px-6 py-5 sm:px-8">
            <h2 className="text-lg font-semibold text-slate-900">טופס יצירת מסמך</h2>
            <p className="mt-1 text-sm text-slate-500">
              מלאו את כל השדות הנדרשים — השדות המסומנים ב-<span className="font-semibold text-teal-600">*</span> הם חובה.
            </p>
          </div>

          <form onSubmit={handleGenerate} noValidate>
            <div className="divide-y divide-slate-100">
              {documentFieldGroups.map((group, groupIndex) => (
                <div key={group.key} className="px-6 py-7 sm:px-8">
                  <SectionHeader
                    number={GROUP_ICONS[group.key] ?? String(groupIndex + 1).padStart(2, "0")}
                    title={group.title}
                    description={group.description}
                  />

                  {group.key === "measurements" ? (
                    /* Measurements — two side-by-side groups */
                    <div className="mt-6 grid gap-6 sm:grid-cols-2">
                      {/* Group 1 */}
                      <div className="space-y-4 rounded-xl border border-slate-100 bg-slate-50/60 p-5">
                        <p className="text-[11px] font-bold uppercase tracking-widest text-teal-700">קבוצה 1</p>
                        {["c1", "c2", "c3", "avg_1"].map((fieldName) => {
                          const field = fieldLookup[fieldName];
                          return (
                            <FieldBlock
                              key={field.name}
                              field={field}
                              register={register}
                              error={errors[field.name]}
                            />
                          );
                        })}
                      </div>
                      {/* Group 2 */}
                      <div className="space-y-4 rounded-xl border border-slate-100 bg-slate-50/60 p-5">
                        <p className="text-[11px] font-bold uppercase tracking-widest text-teal-700">קבוצה 2</p>
                        {["cc1", "cc2", "cc3", "avg_2"].map((fieldName) => {
                          const field = fieldLookup[fieldName];
                          return (
                            <FieldBlock
                              key={field.name}
                              field={field}
                              register={register}
                              error={errors[field.name]}
                            />
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    <div className="mt-5 grid gap-x-6 gap-y-5 sm:grid-cols-2">
                      {group.fields.map((fieldName) => {
                        const field = fieldLookup[fieldName];
                        return (
                          <FieldBlock
                            key={field.name}
                            field={field}
                            register={register}
                            error={errors[field.name]}
                          />
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Footer actions */}
            <div className="flex items-center justify-between gap-4 border-t border-slate-100 bg-slate-50/60 px-6 py-5 sm:px-8">
              <button
                type="button"
                onClick={handleReset}
                className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
              >
                <RotateCcw className="h-4 w-4" />
                נקה הכל
              </button>

              <button
                type="submit"
                disabled={isLoading}
                className="flex items-center gap-2 rounded-lg bg-teal-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm shadow-teal-600/20 transition hover:bg-teal-500 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    יוצר מסמך...
                  </>
                ) : (
                  <>
                    <ArrowDownToLine className="h-4 w-4" />
                    צור מסמך
                    <ChevronRight className="h-4 w-4 opacity-60" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Footer note */}
        <p className="mt-6 text-center text-xs text-slate-400">
          התבנית נמצאת ב-<span className="font-mono text-slate-500">public/templates/calibration-template.docx</span> — ניתן להחליפה בקובץ עם אותם placeholders.
        </p>
      </div>
    </main>
  );
}
