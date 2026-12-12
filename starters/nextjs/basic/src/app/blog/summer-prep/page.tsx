import type { Metadata } from "next";
import Link from "next/link";
import "../article.css";

export const metadata: Metadata = {
  title: "איך מכינים את המזגן לקיץ? 5 צעדים פשוטים | אייר לייק שירותי מיזוג",
  description:
    "הקיץ בפתח! אל תחכו לשרב הראשון. המדריך המלא של אייר לייק להכנת המזגן לקיץ: ניקוי פילטרים, בדיקת תקינות, וחיסכון בחשמל. היכנסו לקריאה.",
};

export default function SummerPrepPage() {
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
            <img src="/sameer.jpg" alt="הכנת המזגן לקיץ" />
            <div className="al-article-hero-overlay">
              <span className="al-article-badge">מדריך תחזוקה</span>
              <h1 className="al-article-h1">
                אל תחכו לשרב הראשון! איך מכינים את המזגן לקיץ הישראלי
              </h1>
            </div>
          </div>

          <div className="al-article-meta">
            <span>מאת: עמית לוי, טכנאי מוסמך</span>
            <span>זמן קריאה: 3 דקות</span>
          </div>

          <div className="al-article-body">
            <p>
              האביב כבר כאן, והקיץ הישראלי החם והלח ממש מעבר לפינה. כולנו מכירים את התסריט: גל החום הראשון
              מכה, אתם מדליקים את המזגן, ו... שום דבר לא קורה. או גרוע מכך, נושבת רוח חלשה עם ריח של עובש.
            </p>

            <p>
              כדי שלא תמצאו את עצמכם מזיעים בסלון ומחכים בתור ארוך לטכנאי בשיא העונה, הכנו עבורכם את המדריך
              המלא להכנת המזגן לקיץ. 5 צעדים פשוטים שיחסכו לכם כסף, זמן, והרבה עוגמת נפש.
            </p>

            <h3>צעד 1: ניקוי פילטרים – לנשום לרווחה</h3>
            <p>
              הפילטר (המסנן) הוא ה&quot;ריאות&quot; של המזגן שלכם. במהלך החורף, הפילטרים צוברים אבק ולכלוך
              שחוסמים את זרימת האוויר. פילטר סתום מאלץ את המזגן לעבוד קשה יותר, מה שמעלה משמעותית את צריכת
              החשמל ועלול לגרום לתקלות במדחס.
              <br />
              <strong>מה עושים?</strong> פותחים את מכסה המזגן, שולפים את הפילטרים, שוטפים במים פושרים (ללא חומרי
              ניקוי חריפים), מייבשים היטב בצל ומחזירים. לא בטוחים איך? קראו את{" "}
              <Link href="/blog/clean-filter" style={{ color: "#0f4c5c", fontWeight: 800, textDecoration: "underline" }}>
                המדריך המלא שלנו לניקוי פילטרים
              </Link>
              .
            </p>

            <h3>צעד 2: הפעלת ניסיון לפני גל החום</h3>
            <p>
              הטעות הגדולה ביותר היא לחכות ליום הכי חם בשנה כדי להדליק את המזגן בפעם הראשונה על קירור.
              <br />
              <strong>מה עושים?</strong> קחו לכם יום אביבי נעים, סגרו חלונות, והדליקו את המזגן על קירור (16-18
              מעלות) למשך כחצי שעה. ודאו שהאוויר היוצא קר מספיק, שזרימת האוויר חזקה, ושהמזגן מגיב לשלט. אם
              משהו לא תקין, זה הזמן להזמין{" "}
              <Link href="/#contact" style={{ color: "#0f4c5c", fontWeight: 800, textDecoration: "underline" }}>
                טכנאי מזגנים
              </Link>{" "}
              לפני שהלחץ של הקיץ מתחיל.
            </p>

            <h3>צעד 3: בדיקת ריחות מחשידים (ואיך מעלימים אותם)</h3>
            <p>
              הדלקתם את המזגן והרגשתם ריח של טחב, עובש או ריח &quot;עומד&quot;? זה סימן מובהק לכך שבתוך
              הסוללה הפנימית ומאיץ האוויר של המזגן הצטברו פטריות ובקטריות. זה לא רק לא נעים, זה גם לא בריא לנשימה
              (במיוחד לילדים קטנים ולאסתמטיים).
              <br />
              <strong>מה עושים?</strong> במצב כזה, ניקוי פילטרים רגיל לא יעזור. אתם צריכים לבצע{" "}
              <Link href="/#cleaning" style={{ color: "#0f4c5c", fontWeight: 800, textDecoration: "underline" }}>
                ניקוי עמוק למזגן
              </Link>
              . אנחנו באייר לייק משתמשים במכונת שטיפה בלחץ מים וחומרים אנטי-בקטריאליים שמחזירים את המזגן למצב
              &quot;חדש מהניילון&quot;.
            </p>

            <h3>צעד 4: מבט החוצה – מה מצב המנוע?</h3>
            <p>
              היחידה החיצונית (המעבה) היא החלק שעושה את העבודה הקשה מחוץ לבית.
              <br />
              <strong>מה עושים?</strong> צאו החוצה או הציצו מהחלון (בזהירות!). ודאו שאין עלים, שקיות פלסטיק, או
              ענפים שחוסמים את רשת המאוורר של המנוע. המנוע צריך אוויר צח כדי לפלוט את החום. אם הוא חסום – הוא
              יתחמם יתר על המידה ויפסיק לעבוד.
            </p>

            <h3>צעד 5: המזגן עשה את שלו? שקלו החלפה חכמה</h3>
            <p>
              אם המזגן שלכם כבר בן למעלה מ-10 שנים, מרעיש כמו טרקטור, מתקלקל כל קיץ, או שחשבון החשמל שלכם
              קופץ לשמיים – יכול להיות שהגיע הזמן להיפרד. מזגנים מודרניים (ובמיוחד מזגני אינוורטר) חסכוניים
              בעד 30% - 50% בחשמל בהשוואה למזגנים ישנים.
              <br />
              <strong>מה עושים?</strong> במקום להוציא מאות שקלים כל עונה על תיקונים, כדאי לשקול{" "}
              <Link href="/#contact" style={{ color: "#0f4c5c", fontWeight: 800, textDecoration: "underline" }}>
                החלפת מזגן תקול למזגן חדש
              </Link>
              . אנחנו נשמח לייעץ לכם איזה מזגן יתאים בדיוק לגודל החדר ולתקציב שלכם.
            </p>

            <div className="al-article-callout">
              <h4>שורה תחתונה: הקדימו תרופה למכה!</h4>
              <p style={{ marginBottom: 10 }}>
                אל תחכו לדקה התשעים. בצעו את הבדיקות הפשוטות האלו עכשיו. נתקלתם בבעיה? המזגן לא מקרר או שצריך
                ניקוי עמוק? המומחים של אייר לייק פה בשבילכם למתן שירות מהיר, מקצועי והוגן בירושלים והסביבה.
              </p>
              <Link href="/#contact" className="al-article-cta-btn">
                דברו איתנו עכשיו
              </Link>
            </div>
          </div>

          <div className="al-article-footer-box">
            <h3 style={{ margin: "0 0 14px 0", fontSize: 22, fontWeight: 900, color: "#182026" }}>
              מוכנים לקיץ?
            </h3>
            <a
              href="https://wa.me/972722220022?text=%D7%94%D7%99%D7%99%20%D7%94%D7%92%D7%A2%D7%AA%D7%99%20%D7%90%D7%9C%D7%99%D7%9B%D7%9D%20%D7%93%D7%A8%D7%9A%20%D7%94%D7%9E%D7%90%D7%9E%D7%A8%20%D7%A2%D7%9C%20%D7%94%D7%9B%D7%A0%D7%94%20%D7%9C%D7%A7%D7%99%D7%A5.%20%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%94%D7%96%D7%9E%D7%99%D7%9F%20%D7%A9%D7%99%D7%A8%D7%95%D7%AA."
              target="_blank"
              rel="noreferrer"
              className="al-article-cta-btn"
              style={{ borderRadius: 999, padding: "12px 28px" }}
            >
              תאמו איתנו בוואטסאפ בקליק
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
