import React from "react";
import { motion } from "framer-motion";
import { Phone, Envelope, ChartLineUp, Sparkle, Timer } from "@phosphor-icons/react";

export default function TrustBanner() {
  return (
    <section className="py-20 px-6 bg-white" dir="rtl">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-bl from-cyan-950 via-cyan-900 to-teal-900 p-10 md:p-14"
        >
          <div className="absolute inset-0 opacity-5">
            <svg className="w-full h-full" viewBox="0 0 400 200">
              <pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse">
                <circle cx="10" cy="10" r="1" fill="white" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#dots)" />
            </svg>
          </div>

          <div className="relative z-10">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">מוכנים להשיק דף נחיתה שמייצר תוצאות?</h2>
              <p className="text-cyan-100/70 text-lg max-w-2xl mx-auto">
                אם אתם רוצים יותר פניות, יותר בהירות ויותר נראות מקצועית, נבנה לכם מסך פתיחה שעובד כמו מכונה שיווקית.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { icon: Phone, title: "טלפון", value: "050-1234567" },
                { icon: Envelope, title: "אימייל", value: "hello@studio-landing.co.il" },
                { icon: ChartLineUp, title: "פוקוס", value: "המרה ומסרים ברורים" },
                { icon: Timer, title: "זמן הקמה", value: "מהיר ומובנה" },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex flex-col items-center text-center bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-3">
                    <item.icon className="w-5 h-5 text-cyan-300" />
                  </div>
                  <p className="text-white/60 text-sm mb-1">{item.title}</p>
                  <p className="text-white font-semibold text-sm">{item.value}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-3 justify-center">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/10 px-4 py-2 text-sm text-white">
                <Sparkle className="w-4 h-4 text-cyan-300" />
                מסר חד, עיצוב מדויק, מסלול ברור
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
