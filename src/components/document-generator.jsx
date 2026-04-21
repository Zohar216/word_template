// @ts-nocheck
"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, ArrowDownToLine, CheckCircle2, FileText, Loader2, Sparkles } from "lucide-react";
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
  if (!contentDisposition) {
    return fallback;
  }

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

function FieldBlock({ field, register, error }) {
  const registration =
    field.type === "number"
      ? register(field.name, {
          setValueAs: (value) => (value === "" ? undefined : Number(value)),
        })
      : register(field.name);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={field.name} className="text-sm font-semibold text-slate-700">
          {field.label}
        </label>
        <span className="text-[11px] uppercase tracking-[0.18em] text-teal-600/80">
          {field.placeholder}
        </span>
      </div>
      <input
        id={field.name}
        type={field.type === "number" ? "number" : field.type === "date" ? "date" : "text"}
        step={field.type === "number" ? "any" : undefined}
        dir={field.type === "number" || field.type === "date" ? "ltr" : "auto"}
        placeholder={field.placeholder}
        autoComplete="off"
        className="h-11 w-full rounded-xl border border-slate-200 bg-white/90 px-3 text-sm shadow-sm shadow-slate-200/70 outline-none transition focus:border-teal-400 focus:ring-2 focus:ring-teal-500/20"
        {...registration}
      />
      {field.helper ? <p className="text-xs text-slate-500">{field.helper}</p> : null}
      {error ? <p className="text-xs font-medium text-rose-600">{error.message}</p> : null}
    </div>
  );
}

function ShellCard({ className = "", children }) {
  return <div className={`rounded-3xl border ${className}`}>{children}</div>;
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
      if (result?.url) {
        URL.revokeObjectURL(result.url);
      }
    },
    [result]
  );

  const onSubmit = async (values) => {
    setStatus("generating");
    setFormError("");

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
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

      if (result?.url) {
        URL.revokeObjectURL(result.url);
      }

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
    if (result?.url) {
      downloadBlob(result.url, result.filename);
    }
  };

  const handleReset = () => {
    reset(documentDefaults);
    setResult(null);
    setFormError("");
    setStatus("idle");
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(20,184,166,0.18),_transparent_28%),radial-gradient(circle_at_top_right,_rgba(234,179,8,0.12),_transparent_24%),linear-gradient(180deg,_#f8fafc_0%,_#eef2ff_100%)]">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-8 px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        <section className="grid gap-6 lg:grid-cols-[0.96fr_1.04fr]">
          <ShellCard className="overflow-hidden border-white/60 bg-slate-950 text-white shadow-2xl shadow-slate-900/10">
            <div className="relative flex h-full flex-col justify-between gap-8 p-6 sm:p-8">
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(16,185,129,0.22),transparent_45%),linear-gradient(225deg,rgba(234,179,8,0.12),transparent_40%)]" />
              <div className="relative space-y-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/8 px-3 py-1 text-xs font-medium text-emerald-100 backdrop-blur">
                  <Sparkles className="h-4 w-4" />
                  Exact placeholder matching for Word templates
                </div>
                <div className="space-y-3">
                  <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                    מחולל מסמכי Word עם תבנית קיימת
                  </h1>
                  <p className="max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
                    ממלאים טופס מסודר, שולחים את הערכים לשרת, ומקבלים קובץ `.docx` חדש עם החלפה
                    מדויקת של כל placeholder בפורמט `[field_name]`.
                  </p>
                </div>
              </div>

              <div className="relative grid gap-3 sm:grid-cols-2">
                {[
                  "שומר על עיצוב Word ללא שינוי",
                  "תומך בעברית ו-RTL",
                  "מחליף מופעים חוזרים באופן מלא",
                  "מוריד את הקובץ מיד בסיום",
                ].map((item) => (
                  <div key={item} className="rounded-2xl border border-white/10 bg-white/6 p-4 text-sm text-slate-200 backdrop-blur">
                    {item}
                  </div>
                ))}
              </div>

              <div className="relative rounded-3xl border border-white/10 bg-white/6 p-5 backdrop-blur">
                <div className="flex items-start gap-3">
                  <div className="mt-1 rounded-2xl bg-emerald-400/15 p-2 text-emerald-200">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-white">תבנית Word פעילה</p>
                    <p className="text-sm leading-6 text-slate-300">
                      הקובץ שנקרא על-ידי השרת נמצא ב-`public/templates/calibration-template.docx`.
                      החליפו אותו בקובץ חדש עם אותם placeholders בדיוק.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </ShellCard>

          <ShellCard className="border-slate-200/80 bg-white/85 shadow-xl shadow-slate-900/5 backdrop-blur">
            <div className="space-y-3 border-b border-slate-100 bg-slate-50/80 p-6 sm:p-8">
              <h2 className="text-2xl font-semibold text-slate-900">טופס יצירת המסמך</h2>
              <p className="text-sm leading-6 text-slate-600">
                מלאו את השדות, והמערכת תחליף את כל התגים בתבנית Word לפי השמות המדויקים.
              </p>
            </div>

            <div className="space-y-6 p-6 sm:p-8">
              {formError ? (
                <div className="flex items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-rose-700">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
                  <p className="text-sm leading-6">{formError}</p>
                </div>
              ) : null}

              <form className="space-y-6" onSubmit={handleGenerate}>
                {documentFieldGroups.map((group) => (
                  <section key={group.key} className="space-y-4">
                    <div className="space-y-1">
                      <h3 className="text-lg font-semibold text-slate-900">{group.title}</h3>
                      <p className="text-sm leading-6 text-slate-500">{group.description}</p>
                    </div>
                    <div className="grid gap-4 md:grid-cols-2">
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
                  </section>
                ))}

                <div className="flex flex-col gap-3 border-t border-slate-100 pt-2 sm:flex-row">
                  <button
                    type="submit"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-teal-600 px-6 text-sm font-semibold text-white shadow-lg shadow-teal-600/25 transition hover:bg-teal-500 disabled:cursor-not-allowed disabled:opacity-60"
                    disabled={isSubmitting || status === "generating"}
                  >
                    {isSubmitting || status === "generating" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Generating Document...
                      </>
                    ) : (
                      <>
                        <ArrowDownToLine className="h-4 w-4" />
                        Generate Document
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex h-12 items-center justify-center rounded-xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                  >
                    נקה טופס
                  </button>
                </div>
              </form>

              {result ? (
                <div className="space-y-4 rounded-3xl border border-emerald-200 bg-emerald-50 p-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-emerald-900">המסמך נוצר בהצלחה</p>
                      <p className="text-sm leading-6 text-emerald-800">
                        {result.filename} · {Math.max(1, Math.round(result.size / 1024))} KB · {result.generatedAt}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <button
                      type="button"
                      onClick={handleDownload}
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 text-sm font-semibold text-white transition hover:bg-emerald-500"
                    >
                      <ArrowDownToLine className="h-4 w-4" />
                      הורדת הקובץ שוב
                    </button>
                  </div>
                </div>
              ) : null}
            </div>
          </ShellCard>
        </section>

        <ShellCard className="border-slate-200/80 bg-white/80 shadow-lg shadow-slate-900/5 backdrop-blur">
          <div className="grid gap-4 p-6 md:grid-cols-3">
            <div>
              <p className="text-sm font-semibold text-slate-900">הערות חשובות</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                התבנית מחפשת placeholders מדויקים בלבד, לדוגמה `[serial_num]` או `[owner]`.
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">אוטומציה של ממוצעים</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                השדות `avg_1` ו-`avg_2` מחושבים אוטומטית מתוך ערכי המדידה, וניתן עדיין לערוך אותם ידנית.
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">תמיכה בעברית</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                הממשק והמסמך נשמרים ב-RTL, כך שהטקסט העברי נשאר מסודר לאורך כל השרשרת.
              </p>
            </div>
          </div>
        </ShellCard>
      </div>
    </main>
  );
}
