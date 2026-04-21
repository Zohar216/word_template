import React from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { MagnifyingGlass, X } from "@phosphor-icons/react";

const categories = [
  { id: "all", label: "הכל" },
  { id: "microscopes", label: "מיקרוסקופים" },
  { id: "centrifuges", label: "צנטריפוגות" },
  { id: "analyzers", label: "מנתחים" },
  { id: "pipettes", label: "פיפטות" },
  { id: "safety", label: "בטיחות" },
  { id: "glassware", label: "כלי זכוכית" },
  { id: "chemicals", label: "כימיקלים" },
  { id: "furniture", label: "ריהוט" },
  { id: "other", label: "אחר" },
];

const conditions = [
  { id: "all", label: "הכל" },
  { id: "new", label: "חדש" },
  { id: "like_new", label: "כמו חדש" },
  { id: "good", label: "מצב טוב" },
  { id: "fair", label: "סביר" },
];

export default function CatalogFilters({ filters, setFilters }) {
  return (
    <div className="space-y-6" dir="rtl">
      {/* Search */}
      <div className="relative">
        <MagnifyingGlass className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <Input
          placeholder="חיפוש מוצרים..."
          value={filters.search}
          onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
          className="pr-10 h-11 rounded-xl border-gray-200 focus:border-cyan-500 focus:ring-cyan-500"
        />
        {filters.search && (
          <button
            onClick={() => setFilters(prev => ({ ...prev, search: "" }))}
            className="absolute left-3 top-1/2 -translate-y-1/2"
          >
            <X className="w-4 h-4 text-gray-400 hover:text-gray-600" />
          </button>
        )}
      </div>

      {/* Category */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 mb-3">קטגוריה</h3>
        <div className="flex flex-wrap gap-2">
          {categories.map(cat => (
            <Button
              key={cat.id}
              variant={filters.category === cat.id ? "default" : "outline"}
              size="sm"
              onClick={() => setFilters(prev => ({ ...prev, category: cat.id }))}
              className={`rounded-lg text-xs ${
                filters.category === cat.id
                  ? "bg-cyan-700 hover:bg-cyan-800 text-white"
                  : "border-gray-200 text-gray-600 hover:bg-gray-50"
              }`}
            >
              {cat.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Condition */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 mb-3">מצב</h3>
        <div className="flex flex-wrap gap-2">
          {conditions.map(cond => (
            <Button
              key={cond.id}
              variant={filters.condition === cond.id ? "default" : "outline"}
              size="sm"
              onClick={() => setFilters(prev => ({ ...prev, condition: cond.id }))}
              className={`rounded-lg text-xs ${
                filters.condition === cond.id
                  ? "bg-cyan-700 hover:bg-cyan-800 text-white"
                  : "border-gray-200 text-gray-600 hover:bg-gray-50"
              }`}
            >
              {cond.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Sort */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 mb-3">מיון</h3>
        <div className="flex flex-wrap gap-2">
          {[
            { id: "newest", label: "חדש ביותר" },
            { id: "price_low", label: "מחיר: נמוך לגבוה" },
            { id: "price_high", label: "מחיר: גבוה לנמוך" },
          ].map(sort => (
            <Button
              key={sort.id}
              variant={filters.sort === sort.id ? "default" : "outline"}
              size="sm"
              onClick={() => setFilters(prev => ({ ...prev, sort: sort.id }))}
              className={`rounded-lg text-xs ${
                filters.sort === sort.id
                  ? "bg-cyan-700 hover:bg-cyan-800 text-white"
                  : "border-gray-200 text-gray-600 hover:bg-gray-50"
              }`}
            >
              {sort.label}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}