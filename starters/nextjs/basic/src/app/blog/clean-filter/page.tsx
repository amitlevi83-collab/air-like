import type { Metadata } from "next";
import Link from "next/link";
import "../article.css";

export const metadata: Metadata = {
  title: "איך לנקות פילטר של מזגן לבד? המדריך המלא | אייר לייק שירותי מיזוג",
  description:
    "המדריך המלא לניקוי פילטרים במזגן. למדו איך לנקות את המסננים לבד ב-5 דקות, לחסוך בחשמל ולשמור על אוויר נקי בבית. מדריך מאת המומחים של אייר לייק.",
};

export default function CleanFilterPage() {
  return (
    <div dir="rtl" className="al-article-page">
      <header className="al-article-header">
        <div className="al-article-header-inner">
          <Link href="/" className="al-article-brand">
            <img
              src="/logo.webp"
              alt="אייר לייק - טכנאי מזגנים בירושלים"
              style={{ height: 44, width: "auto" }}
            />
            <span>
              <span style={{ color: "#e05a1e" }}>א</span>ייר{" "}
              <span style={{ color: "#4ea8be" }}>ל</span>ייק שירותי מיזוג
            </span>
          </Link>

          <nav className="al-article-nav">
            <Link href="/">חזרה לאתר</Link>
            <Link href="/#cleaning">ניקוי מזגנים</Link>
            <Link href="/#contact">הצעת מחיר</Link>
          </nav>

          <a
            href="https://wa.me/972722220022?text=%D7%94%D7%99%D7%99%20%D7%94%D7%92%D7%A2%D7%AA%D7%99%20%D7%90%D7%9C%D7%99%D7%9B%D7%9D%20%D7%93%D7%A8%D7%9A%20%D7%94%D7%91%D7%9C%D7%95%D7%92%20%D7%91%D7%90%D7%AA%D7%A8%20%D7%90%D7%A9%D7%9E%D7%97%20%D7%A9%D7%AA%D7%97%D7%96%D7%A8%D7%95%20%D7%90%D7%9C%D7%99"
            target="_blank"
            rel="noreferrer"
            className="al-article-wa"
          >
            WhatsApp דברו איתנו
          </a>
        </div>
      </header>

      <main className="al-article-main">
        <article className="al-article-card">
          <div className="al-article-hero">
            <img src="/filter.webp" alt="איך לנקות פילטר מזגן טורנדו תדיראן אלקטרה" />
            <div className="al-article-hero-overlay">
              <span className="al-article-badge">מדריך תחזוקה</span>
              <h1 className="al-article-h1">איך לנקות פילטר של מזגן לבד? המדריך המלא</h1>
            </div>
          </div>

          <div className="al-article-meta">
            <span>מאת: עמית לוי, טכנאי מוסמך</span>
            <span>זמן קריאה: 3 דקות</span>
          </div>

          <div className="al-article-body">
            <p>
              כולנו מכירים את ההרגשה: הקיץ מגיע לשיאו, אנחנו מדליקים את המזגן כדי להתקרר, אבל במקום משב רוח מקפיא
              אנחנו מקבלים אוויר חלש, ולפעמים גם ריח לא נעים. לפני שאתם ממהרים להזמין טכנאי ולהוציא מאות שקלים, יש
              פעולה אחת פשוטה שאתם חייבים לעשות – <strong>ניקוי הפילטרים</strong>.
            </p>

            <p>
              במדריך הבא נסביר צעד אחר צעד איך לנקות את המסננים של המזגן שלכם (בין אם זה טורנדו, אלקטרה, תדיראן או
              כל חברה אחרת) במהירות וביעילות.
            </p>

            <h3>למה כל כך חשוב לנקות את הפילטרים?</h3>
            <ul>
              <li>
                <strong>חיסכון משמעותי בחשמל:</strong> כשהפילטר סתום באבק, המזגן צריך להתאמץ הרבה יותר כדי לדחוף את
                האוויר החוצה, מה שגורם למדחס לעבוד שעות נוספות ולחשבון החשמל שלכם לזנק.
              </li>
              <li>
                <strong>מניעת תקלות עתידיות:</strong> חסימת זרימת האוויר עלולה לגרום לקרח להצטבר על הסוללה הפנימית,
                מה שיוביל בסופו של דבר לנזילת מים לתוך הבית ולתקלות במדחס.
              </li>
              <li>
                <strong>אוויר בריא יותר:</strong> הפילטר תופס אבק, לכלוך ובקטריות. כשהוא נקי, האוויר שאתם נושמים בבית
                בריא הרבה יותר.
              </li>
            </ul>

            <h3>שלבי הניקוי: כך תעשו זאת נכון</h3>
            <p>
              <strong>1. בטיחות קודמת לכל:</strong> כבו את המזגן לחלוטין (מומלץ גם מהשלט וגם מהמתג בקיר אם יש).
              אין לפתוח את המזגן כשהוא פועל.
            </p>
            <p>
              <strong>2. פתיחת המכסה הקדמי:</strong> עמדו על כיסא יציב, אחזו בשני צידי המכסה הקדמי של המזגן העילי
              ומשכו אותו בעדינות כלפי מעלה. המכסה אמור להתרומם ולהינעל במקומו (יש לו תופסנים קטנים).
            </p>
            <p>
              <strong>3. שליפת הפילטרים:</strong> מתחת למכסה תראו שני מסנני רשת (לרוב בצבע שחור או אפור). הרימו מעט
              את החלק התחתון של המסנן ומשיכו אותו בעדינות החוצה כלפי מטה.
            </p>
            <p>
              <strong>4. השטיפה:</strong> קחו את הפילטרים לאמבטיה או למקלחת. שטפו אותם תחת מים זורמים פושרים. שימו
              לב: <strong>אל תשתמשו במים רותחים, בחומרי ניקוי חריפים או במברשות קשות!</strong> מים זורמים או מעט
              סבון כלים עדין יעשו את העבודה. שטפו תמיד בכיוון ההפוך לזרימת האוויר (מהחלק הנקי לחלק המלוכלך)
              כדי שהאבק ירד ולא ייתקע עמוק יותר ברשת.
            </p>
            <p>
              <strong>5. ייבוש מלא:</strong> זהו השלב הקריטי ביותר. נערו בעדינות את הפילטרים מעודפי המים, והניחו
              להם להתייבש לחלוטין בצל. <strong>אל תחזירו פילטר רטוב למזגן</strong> (זה יצור עובש וריח רע) ואל
              תייבשו אותם בשמש ישירה (הפלסטיק עלול להתעוות).
            </p>
            <p>
              <strong>6. החזרה למקום:</strong> לאחר שהפילטרים יבשים לגמרי במאת האחוזים, השחילו אותם חזרה למקומם
              במסילות וסגרו את המכסה הקדמי עד שיישמע &quot;קליק&quot;.
            </p>

            <h3>כל כמה זמן צריך לנקות?</h3>
            <p>
              ההמלצה הרווחת היא לנקות את הפילטרים אחת לחודש-חודשיים במהלך עונות השיא (הקיץ והחורף). אם יש לכם
              חיות מחמד בבית, מומלץ לעשות זאת אפילו בתדירות גבוהה יותר.
            </p>

            <div className="al-article-callout">
              <h4>הפילטר נקי אבל המזגן עדיין מסריח או לא מקרר?</h4>
              <p style={{ marginBottom: 10 }}>
                אם ניקיתם את הפילטרים אך עדיין יש ריח של עובש, או שהמזגן חלש, ייתכן שהסוללה הפנימית ומאיץ
                האוויר נסתמו בלכלוך ופטריות שחדרו פנימה. זה השלב שבו ניקוי ביתי לא מספיק ויש צורך בשטיפה מקצועית
                בלחץ מים.
              </p>
              <Link href="/#cleaning" className="al-article-cta-btn">
                לפרטים על ניקוי עמוק למזגן
              </Link>
            </div>
          </div>

          <div className="al-article-footer-box">
            <h3 style={{ margin: "0 0 14px 0", fontSize: 22, fontWeight: 900, color: "#182026" }}>
              צריכים עזרה עם המזגן? המומחים של אייר לייק כאן בשבילכם
            </h3>
            <a
              href="https://wa.me/972722220022?text=%D7%94%D7%99%D7%99%20%D7%94%D7%92%D7%A2%D7%AA%D7%99%20%D7%90%D7%9C%D7%99%D7%9B%D7%9D%20%D7%93%D7%A8%D7%9A%20%D7%94%D7%9E%D7%90%D7%9E%D7%A8%20%D7%A2%D7%9C%20%D7%94%D7%A4%D7%99%D7%9C%D7%98%D7%A8%D7%99%D7%9D.%20%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%A2%D7%96%D7%A8%D7%94!"
              target="_blank"
              rel="noreferrer"
              className="al-article-cta-btn"
              style={{ borderRadius: 999, padding: "12px 28px" }}
            >
              שלחו לנו הודעה בוואטסאפ
            </a>
          </div>
        </article>
      </main>

      <footer className="al-article-footer">
        <span>© 2026 כל הזכויות שמורות לאייר לייק שירותי מיזוג.</span>
      </footer>

      <nav className="al-article-mobile-nav">
        <Link href="/">ראשי</Link>
        <Link href="/#cleaning">ניקוי עמוק</Link>
        <Link href="/#calculator">מחשבון</Link>
        <Link href="/#contact">קשר</Link>
      </nav>
    </div>
  );
}
