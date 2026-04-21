import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Sparkle, MouseSimple, PhoneCall } from "@phosphor-icons/react";

const projects = [
  {
    title: "קליניקה לשירותים רפואיים",
    outcome: "עלייה בפניות תוך שבועיים",
    text: "מסר ברור, טופס קצר ומסך פתיחה שמייצר אמון מיידי.",
  },
  {
    title: "עסק שירותי שטח",
    outcome: "פחות נטישות, יותר שיחות",
    text: "דף שמוביל את המבקר מהכאב לפתרון בצורה מהירה ומדויקת.",
  },
  {
    title: "משרד ייעוץ",
    outcome: "נראות פרימיום ומקצועית",
    text: "חוויית משתמש נקייה עם קריאה לפעולה אחת שמחזיקה את הקשב.",
  },
];

export default function FeaturedProducts() {
  return (
    <section className="py-20 px-6 bg-gray-50/50" dir="rtl">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-end justify-between mb-14 gap-4"
        >
          <div>
            <span className="text-cyan-600 text-sm font-semibold tracking-wider uppercase">דוגמאות עבודה</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">איך זה נראה בפועל</h2>
          </div>
          <Link to={createPageUrl("Catalog")}>
            <Button variant="ghost" className="text-cyan-700 hover:text-cyan-800 hover:bg-cyan-50 gap-2">
              ראו את החבילות
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-xl hover:shadow-gray-200/50 transition-all"
            >
              <div className="w-12 h-12 rounded-2xl bg-teal-50 flex items-center justify-center mb-5">
                {i === 0 ? <Sparkle className="w-6 h-6 text-teal-600" /> : i === 1 ? <MouseSimple className="w-6 h-6 text-teal-600" /> : <PhoneCall className="w-6 h-6 text-teal-600" />}
              </div>
              <p className="text-xs font-semibold text-teal-700 uppercase tracking-wider mb-2">{project.outcome}</p>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{project.title}</h3>
              <p className="text-gray-600 leading-relaxed mb-6">{project.text}</p>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">תיק עבודות אמיתי</span>
                <Link to={createPageUrl("ProductDetail")}>
                  <Button variant="ghost" className="text-cyan-700 hover:text-cyan-800 hover:bg-cyan-50 gap-2 px-0">
                    לפרויקט
                    <ArrowLeft className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
