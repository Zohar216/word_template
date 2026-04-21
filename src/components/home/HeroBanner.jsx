import React from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ShieldCheck, Medal, RocketLaunch, ChartLineUp, CursorClick } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function HeroBanner() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-bl from-slate-950 via-slate-900 to-teal-950 min-h-[680px] flex items-center" dir="rtl">
      <div className="absolute inset-0 opacity-[0.07]">
        <svg className="w-full h-full" viewBox="0 0 800 600">
          <pattern id="grid" width="46" height="46" patternUnits="userSpaceOnUse">
            <path d="M 46 0 L 0 0 0 46" fill="none" stroke="white" strokeWidth="0.5" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <motion.div
        className="absolute top-20 left-20 w-72 h-72 bg-teal-400/15 rounded-full blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-10 right-32 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl"
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              <span className="text-cyan-100 text-sm font-medium">בניית אתרי נחיתה שמייצרים פניות</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              דף נחיתה
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-l from-cyan-300 to-teal-300">
                שמוכר בשבילכם
              </span>
            </h1>

            <p className="text-lg text-cyan-100/80 leading-relaxed mb-10 max-w-lg">
              אנחנו בונים דפי נחיתה לעסקים שרוצים להיראות מקצועיים, לבלוט מהר, ולהפוך תנועה באתר לשיחות, לידים והזמנות.
            </p>

            <div className="flex flex-wrap gap-4 mb-14">
              <Link to={createPageUrl("Contact")}>
                <Button size="lg" className="bg-white text-cyan-900 hover:bg-cyan-50 rounded-xl px-8 h-13 text-base font-semibold shadow-xl shadow-black/20">
                  קבלו שיחת היכרות
                  <ArrowLeft className="mr-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to={createPageUrl("Catalog")}>
                <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 rounded-xl px-8 h-13 text-base">
                  ראו מה אנחנו מציעים
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-6">
              {[
                { icon: ShieldCheck, label: "מסר חד", sub: "שמדבר ללקוח הנכון" },
                { icon: Medal, label: "עיצוב מדויק", sub: "נראה חד ומקצועי" },
                { icon: RocketLaunch, label: "השקה מהירה", sub: "תהליך קצר וברור" },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.15 }}
                  className="text-center lg:text-right"
                >
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white/10 backdrop-blur-sm mb-2">
                    <item.icon className="w-5 h-5 text-cyan-300" />
                  </div>
                  <p className="text-white text-sm font-semibold">{item.label}</p>
                  <p className="text-cyan-200/60 text-xs">{item.sub}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:flex justify-center"
          >
            <div className="relative">
              <div className="w-[30rem] max-w-full rounded-3xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/20 p-6 shadow-2xl shadow-black/30">
                <div className="rounded-2xl bg-slate-950/85 border border-white/10 p-6 text-white">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <p className="text-white/50 text-xs">דוגמת תוצאה</p>
                      <p className="text-xl font-bold">עמוד נחיתה שמייצר פניות</p>
                    </div>
                    <div className="w-12 h-12 rounded-2xl bg-teal-500/20 flex items-center justify-center">
                      <ChartLineUp className="w-6 h-6 text-teal-300" />
                    </div>
                  </div>
                  <div className="space-y-4">
                    {[
                      "מיקוד במסר ובקריאה לפעולה",
                      "עיצוב מותאם למובייל ולמחשב",
                      "חיבור לוואטסאפ, טפסים ו-SEO בסיסי",
                    ].map((line) => (
                      <div key={line} className="flex items-center gap-3 rounded-xl bg-white/5 border border-white/10 px-4 py-3">
                        <CursorClick className="w-4 h-4 text-cyan-300" />
                        <span className="text-sm text-cyan-50/90">{line}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-28 h-24 rounded-2xl bg-gradient-to-br from-emerald-400/20 to-emerald-500/10 backdrop-blur-sm border border-emerald-400/20 flex flex-col items-center justify-center">
                <span className="text-emerald-300 text-2xl font-bold">7-14</span>
                <span className="text-emerald-100/70 text-xs">ימי עבודה</span>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl px-4 py-3">
                <p className="text-white text-sm font-semibold">שפה ממירה</p>
                <p className="text-cyan-200/60 text-xs">עיצוב, תוכן וקריאה לפעולה</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
