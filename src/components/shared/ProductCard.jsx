import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Badge } from "@/components/ui/badge";
import { Eye } from "@phosphor-icons/react";

const conditionLabels = {
  new: "חדש",
  like_new: "כמו חדש",
  good: "מצב טוב",
  fair: "סביר",
};

const conditionColors = {
  new: "bg-emerald-100 text-emerald-700 border-emerald-200",
  like_new: "bg-cyan-100 text-cyan-700 border-cyan-200",
  good: "bg-blue-100 text-blue-700 border-blue-200",
  fair: "bg-amber-100 text-amber-700 border-amber-200",
};

const categoryLabels = {
  microscopes: "מיקרוסקופים",
  centrifuges: "צנטריפוגות",
  analyzers: "מנתחים",
  pipettes: "פיפטות",
  safety: "בטיחות",
  glassware: "כלי זכוכית",
  chemicals: "כימיקלים",
  furniture: "ריהוט מעבדה",
  other: "אחר",
};

export default function ProductCard({ product, index = 0 }) {
  const image = product.images?.[0] || "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&q=80";
  const hasDiscount = product.original_price && product.original_price > product.price;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
    >
      <Link to={createPageUrl("ProductDetail") + `?id=${product.id}`}>
        <div className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-500 hover:-translate-y-1">
          {/* Image */}
          <div className="relative aspect-[4/3] overflow-hidden bg-gray-50">
            <img 
              src={image} 
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            {/* Condition badge */}
            <div className="absolute top-3 right-3">
              <Badge className={`${conditionColors[product.condition]} border text-xs font-medium px-2.5 py-1`}>
                {conditionLabels[product.condition]}
              </Badge>
            </div>

            {/* Hover overlay */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
              <div className="bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-lg transform scale-75 group-hover:scale-100 transition-transform duration-300">
                <Eye className="w-5 h-5 text-cyan-700" />
              </div>
            </div>

            {hasDiscount && (
              <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-lg">
                {Math.round((1 - product.price / product.original_price) * 100)}-% 
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-5" dir="rtl">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs text-gray-400 font-medium">{categoryLabels[product.category]}</span>
              {product.brand && (
                <>
                  <span className="text-gray-200">•</span>
                  <span className="text-xs text-gray-400">{product.brand}</span>
                </>
              )}
            </div>
            
            <h3 className="text-gray-900 font-semibold text-base leading-snug mb-3 line-clamp-2 group-hover:text-cyan-700 transition-colors">
              {product.name}
            </h3>

            <div className="flex items-baseline gap-2">
              <span className="text-xl font-bold text-gray-900">
                ₪{product.price?.toLocaleString()}
              </span>
              {hasDiscount && (
                <span className="text-sm text-gray-400 line-through">
                  ₪{product.original_price?.toLocaleString()}
                </span>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}