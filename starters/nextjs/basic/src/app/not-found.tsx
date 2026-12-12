import Link from "next/link";
import "./not-found.css";

export default function NotFound() {
  return (
    <div dir="rtl" className="al-404-wrap">
      <div className="al-404-card">
        <p className="al-404-code">404</p>
        <h1 className="al-404-title">העמוד שחיפשת לא נמצא</h1>
        <p className="al-404-text">
          ייתכן שהקישור ישן או שהכתובת הוקלדה לא במדויק. ניתן לחזור לעמוד הראשי של אייר לייק שירותי מיזוג או
          לדבר איתנו ישירות.
        </p>
        <div className="al-404-actions">
          <Link href="/" className="al-404-primary">
            חזרה לעמוד הבית
          </Link>
          <a href="tel:0722220022" className="al-404-secondary">
            חיוג ל-072-222-00-22
          </a>
        </div>
      </div>
    </div>
  );
}
