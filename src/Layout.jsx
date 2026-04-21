import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "./utils";
import { RocketLaunch } from "@phosphor-icons/react";
import CardNav from "./components/nav/CardNav";

const navItems = [
  { name: "ראשי", page: "Home" },
  { name: "שירותים", page: "Catalog" },
  { name: "צור קשר", page: "Contact" },
];

const cardNavItems = [
  {
    label: "שירותים",
    bgColor: "#0f172a",
    textColor: "#fff",
    links: [
      { label: "ראשי", href: createPageUrl("Home"), ariaLabel: "עמוד ראשי" },
      { label: "שירותים", href: createPageUrl("Catalog"), ariaLabel: "עמוד השירותים" },
    ]
  },
  {
    label: "תהליך",
    bgColor: "#134e4a",
    textColor: "#fff",
    links: [
      { label: "תיק עבודות", href: createPageUrl("ProductDetail"), ariaLabel: "תיק עבודות" },
      { label: "צור קשר", href: createPageUrl("Contact"), ariaLabel: "צור קשר" },
    ]
  },
  {
    label: "שיחה",
    bgColor: "#111827",
    textColor: "#9be7d1",
    links: [
      { label: "050-1234567", href: "tel:0501234567", ariaLabel: "התקשרו לשיחת היכרות" },
      { label: "וואטסאפ", href: createPageUrl("Contact"), ariaLabel: "שלחו הודעה" },
    ]
  }
];

export default function Layout({ children, currentPageName }) {
  return (
    <div className="min-h-screen bg-white" dir="rtl">
      <style>{`
        :root {
          --primary: 173 80% 32%;
          --primary-foreground: 0 0% 100%;
        }
        @import url('https://fonts.googleapis.com/css2?family=Heebo:wght@300;400;500;700;800&display=swap');
        * {
          font-family: 'Heebo', 'Segoe UI', sans-serif;
        }
        ::-webkit-scrollbar {
          width: 6px;
        }
        ::-webkit-scrollbar-track {
          background: transparent;
        }
        ::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 3px;
        }
        .grid-bg-section {
          background-color: #ffffff;
          background-image:
            linear-gradient(rgba(15, 118, 110, 0.07) 1px, transparent 1px),
            linear-gradient(90deg, rgba(15, 118, 110, 0.07) 1px, transparent 1px);
          background-size: 40px 40px;
        }
      `}</style>

      {/* CardNav - floating, fixed, centered */}
      <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-2xl">
        <CardNav
          items={cardNavItems}
          baseColor="#fff"
          menuColor="#000"
          buttonBgColor="#111"
          buttonTextColor="#fff"
          buttonLabel="קבל הצעה"
          ease="power3.out"
        />
      </div>

      {/* Page content */}
      <main className="pt-20">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gray-950 text-gray-400 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center">
                  <RocketLaunch className="w-4 h-4 text-white" />
                </div>
                <span className="text-white font-bold">Studio Landing</span>
              </div>
              <p className="text-sm leading-relaxed">
                בונים דפי נחיתה חדים, מהירים ומכווני המרה לעסקים שרוצים יותר פניות, יותר תיאומים ויותר תוצאות.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm mb-4">ניווט מהיר</h4>
              <div className="space-y-2">
                {navItems.map(item => (
                  <Link
                    key={item.page}
                    to={createPageUrl(item.page)}
                    className="block text-sm hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm mb-4">יצירת קשר</h4>
              <div className="space-y-2 text-sm">
                <p>טלפון: 050-1234567</p>
                <p>אימייל: hello@studio-landing.co.il</p>
                <p>שירות: דפי נחיתה, עמודי מכירה ואתרי תדמית</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-10 pt-6 text-center text-xs text-gray-500">
            © {new Date().getFullYear()} Studio Landing. כל הזכויות שמורות.
          </div>
        </div>
      </footer>
    </div>
  );
}
