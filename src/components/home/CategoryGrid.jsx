import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Target, PaintBrush, CodeSimple, ChartLineUp } from "@phosphor-icons/react";
import GlassIcons from "@/components/ui/GlassIcons";

const serviceDefs = [
  { id: "strategy", label: "אסטרטגיה", color: "teal" },
  { id: "design", label: "עיצוב", color: "cyan" },
  { id: "build", label: "פיתוח", color: "emerald" },
  { id: "optimize", label: "אופטימיזציה", color: "slate" },
];

const iconMap = {
  strategy: Target,
  design: PaintBrush,
  build: CodeSimple,
  optimize: ChartLineUp,
};

export default function CategoryGrid() {
  const navigate = useNavigate();

  const glassItems = serviceDefs.map((service) => {
    const Icon = iconMap[service.id];
    return {
      icon: <Icon size={28} />,
      color: service.color,
      label: service.label,
      onClick: () => navigate(createPageUrl("Catalog") + `?service=${service.id}`),
    };
  });

  return (
    <section className="py-20 px-6 grid-bg-section" dir="rtl">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <span className="text-cyan-600 text-sm font-semibold tracking-wider uppercase">מה אנחנו עושים</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
            כל שלב בדף הנחיתה מקבל תשומת לב
          </h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            מהמסר הראשוני ועד המדידה אחרי ההשקה, אנחנו בונים דפים שמרגישים חדים, ברורים ומניעים לפעולה.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          <GlassIcons items={glassItems} />
        </motion.div>
      </div>
    </section>
  );
}
