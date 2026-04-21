import "./globals.css";

export const metadata = {
  title: "Calibration Document Generator",
  description: "Generate Word documents from structured form input and a Hebrew-ready DOCX template.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="he" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
