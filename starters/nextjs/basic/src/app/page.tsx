"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import "./page.css";

interface ChatMessage {
  sender: "user" | "bot";
  text: string;
}

const TESTIMONIALS = [
  {
    quote:
      "הייתי מאוד מרוצה! מענה מהיר, הסבר והדרכה מדויקים, אמין ומקצועי. הסתבר לנו שהיחידה הפנימית והחיצונית לא היו של אותו דגם ועמית התחשב גם בזה.",
    author: "לקוח מאומת",
    source: "מידרג",
  },
  {
    quote:
      "מרוצה מהשירות של עמית הזמנתי אותו לניקוי מזגנים עמוק והמזגנים נהיו חדשים ממש. עמית עבד בצורה יסודית ונקיה והשירות שלו אדיב ונעים. הוא עזר לי גם במציאת פיתרון עבור שעוני שבת שעשו לי בעיות. אני אקרא לו שוב בעתיד וימליץ לאחרים על טכנאי מס 1!",
    author: "חיה פרידמן",
    source: "Google",
  },
  {
    quote:
      "היה בסדר, יש לו יחס ושירות ממש מעולים. הוא בן אדם נחמד ומקצוען ובעיניי המחיר היה ממש טוב.",
    author: "דודו אספה, מעלה אדומים",
    source: "מידרג",
  },
  {
    quote:
      "האמת, אני ממש מרוצה מעמית וממליץ מאוד. מקצועיות, אכפתיות, מחיר טוב לטעמי והעבודה טובה ממש. הוא הגיע אחרי מישהו שעצר באמצע עבודה והיה כיפופים בצינורות, למרות זאת הוא עשה את העבודה כמו שצריך.",
    author: "יהונתן חכם דוד, טירת כרמל",
    source: "מידרג",
  },
  {
    quote:
      "היה בסדר גמור! עמית בחור מאוד נוח ובאמת אמין, הוא עושה את עבודה על הצד הטוב ביותר. המזגן שתוקן נמצא עכשיו בתקופת ניסיון לראות אם הטיפול הצליח.",
    author: "שלמה מורד, רחובות",
    source: "מידרג",
  },
  {
    quote:
      "רוצה להודות לכם על שירות מדהים. הטכנאי היה שירותי, מקצועי, ניקה וסידר אחריו ללא לכלוך. התוצאה שאין דברים כאלה. אני ממש מרוצה וממליצה בחום.",
    author: "שני מיוסט-ניסן",
    source: "Facebook",
  },
  {
    quote:
      "שירות מקצועי ומסודר. נתן הערכת זמן מדויקת וסיים את העבודה ממש בזמן. סידר אחריו. ממש אחלה",
    author: "נדב בן דב, חיפה",
    source: "Facebook",
  },
];

const GALLERY_ITEMS = [
  { src: "/gallery-1.webp", alt: "התקנת מזגן עילי ירושלים", extra: false },
  { src: "/gallery-2.webp", alt: "ניקוי מזגן עמוק - עבודת שטח", extra: false },
  { src: "/gallery-3.webp", alt: "התקנת מזגן מיני מרכזי בצורה נקייה", extra: false },
  { src: "/gallery-4.webp", alt: "טכנאי מזגנים בפעולה - אייר לייק", extra: true },
  { src: "/gallery-5.webp", alt: "תיקון מזגן דולף בירושלים", extra: true },
  { src: "/gallery-6.webp", alt: "התקנת מנוע מזגן חיצוני בטיחותי", extra: true },
  { src: "/gallery-7.webp", alt: "טיפול מונע ותחזוקת מזגנים", extra: true },
  { src: "/gallery-8.webp", alt: "התקנת מזגן חדש בסלון", extra: true },
  { src: "/gallery-9.webp", alt: "התקנה אסתטית - אייר לייק שירותי מיזוג", extra: true },
];

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<"main" | "landing" | "calculator" | "cleaning">("main");
  const [innerTab, setInnerTab] = useState<"tips" | "calc" | "guide" | "ai">("calc");
  const [headerHidden, setHeaderHidden] = useState(false);

  // Weather
  const [tempText, setTempText] = useState("--°C");
  const [weatherStatus, setWeatherStatus] = useState("בטעינה...");

  // Calculator state
  const [roomSize, setRoomSize] = useState<number>(15);
  const [roomType, setRoomType] = useState<"bedroom" | "livingRoom">("bedroom");
  const [sunExposure, setSunExposure] = useState<"normal" | "high">("normal");
  const [topFloor, setTopFloor] = useState<boolean>(false);

  // Testimonials & Gallery
  const [testimonialIdx, setTestimonialIdx] = useState<number>(0);
  const [showAllGallery, setShowAllGallery] = useState<boolean>(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  // Before / After slider
  const [baPercent, setBaPercent] = useState<number>(50);

  // Contact form
  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactMessage, setContactMessage] = useState("");

  // AI Bot chat
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: "bot",
      text: "שלום! אני העוזר הדיגיטלי של אייר לייק שירותי מיזוג. אענה על כל שאלה בתחום מיזוג האוויר, התקנות, ניקוי עמוק או תיאום הגעה בירושלים והסביבה.",
    },
  ]);
  const [aiInput, setAiInput] = useState("");
  const [aiLoading, setAiLoading] = useState(false);

  // Modals
  const [showA11yModal, setShowA11yModal] = useState(false);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);

  useEffect(() => {
    async function loadWeather() {
      try {
        const res = await fetch(
          "https://api.open-meteo.com/v1/forecast?latitude=31.7683&longitude=35.2137&current_weather=true"
        );
        const data = await res.json();
        if (data?.current_weather && typeof data.current_weather.temperature === "number") {
          setTempText(`${Math.round(data.current_weather.temperature)}°C`);
          setWeatherStatus("עכשיו בסביבתך");
        }
      } catch {
        setTempText("--°C");
        setWeatherStatus("ירושלים והסביבה");
      }
    }
    loadWeather();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let prevY = window.scrollY;
    function onScroll() {
      const currY = window.scrollY;
      if (currY > 120 && currY > prevY + 10) {
        setHeaderHidden(true);
      } else if (currY < prevY - 10 || currY <= 40) {
        setHeaderHidden(false);
      }
      prevY = currY;
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const validSize = Number.isNaN(roomSize) || roomSize < 5 ? 5 : Math.min(100, roomSize);
  const rawBtu =
    validSize * (roomType === "livingRoom" ? 550 : 500) +
    (sunExposure === "high" ? validSize * 50 : 0) +
    (topFloor ? validSize * 50 : 0);
  const roundedBtu = Math.ceil(rawBtu / 100) * 100;

  let recommendedHp = "1";
  if (roundedBtu > 10000) recommendedHp = "1.25";
  if (roundedBtu > 12500) recommendedHp = "1.5";
  if (roundedBtu > 15000) recommendedHp = "2";
  if (roundedBtu > 19000) recommendedHp = "2.5";
  if (roundedBtu > 25000) recommendedHp = "3";
  if (roundedBtu > 30000) recommendedHp = "4+";

  function goToContactSection() {
    if (activeTab !== "main" && activeTab !== "landing") {
      setActiveTab("main");
    }
    setTimeout(() => {
      const el = document.getElementById("contact");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 80);
  }

  function handleContactSubmit(e: React.FormEvent) {
    e.preventDefault();
    const source = activeTab === "landing" ? "מבצע קומפלט" : "עמוד הבית";
    const text = `היי! השארתי פרטים באתר (דרך: ${source}):\nשם: ${contactName}\nטלפון: ${contactPhone}\nהודעה: ${contactMessage}`;
    window.open(`https://wa.me/972722220022?text=${encodeURIComponent(text)}`, "_blank");
  }

  async function sendBotPrompt(promptText: string) {
    const trimmed = promptText.trim();
    if (!trimmed || aiLoading) return;

    setMessages((prev) => [...prev, { sender: "user", text: trimmed }]);
    setAiInput("");
    setAiLoading(true);

    try {
      const res = await fetch("/api/air-bot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });
      const data = await res.json();
      const reply =
        typeof data?.reply === "string"
          ? data.reply
          : "ניתן ליצור קשר ישירות בטלפון 072-222-00-22 או במייל amit@air-like.co.il.";
      setMessages((prev) => [...prev, { sender: "bot", text: reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "אירעה תקלה זמנית. ניתן לפנות ישירות בטלפון 072-222-00-22 או במייל amit@air-like.co.il.",
        },
      ]);
    } finally {
      setAiLoading(false);
    }
  }

  const currentTestimonial = TESTIMONIALS[testimonialIdx];
  const isPromo = activeTab === "landing";
  const isMainVisible = activeTab === "main" || activeTab === "landing";

  return (
    <div dir="rtl" className="al-root">
      {/* Header */}
      <header className={`al-header ${headerHidden ? "al-header--hidden" : ""}`}>
        <div className="al-header-top">
          <div className="al-container al-header-row">
            <div
              className="al-brand"
              onClick={() => {
                setActiveTab("main");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              <img src="/logo.webp" alt="אייר לייק - טכנאי מזגנים בירושלים" className="al-logo-img" />
              <div>
                <h1 className="al-brand-title">
                  <span className="al-brand-accent-red">א</span>ייר{" "}
                  <span className="al-brand-accent-teal">ל</span>ייק
                  <span className="al-brand-sub">שירותי מיזוג</span>
                </h1>
              </div>
            </div>

            <nav className="al-nav-desktop">
              <button
                type="button"
                onClick={() => {
                  setActiveTab("main");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={`al-nav-btn ${isMainVisible ? "al-nav-btn--active" : ""}`}
              >
                {isPromo ? "מבצע קומפלט !" : "עמוד הבית"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab("cleaning");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={`al-nav-btn ${activeTab === "cleaning" ? "al-nav-btn--active" : ""}`}
              >
                ניקוי מזגנים
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab("calculator");
                  setInnerTab("calc");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={`al-nav-btn ${activeTab === "calculator" ? "al-nav-btn--active" : ""}`}
              >
                מידע טכני
              </button>
              <button type="button" onClick={goToContactSection} className="al-nav-btn">
                הצעת מחיר
              </button>
            </nav>

            <a
              href="https://wa.me/972722220022?text=%D7%94%D7%99%D7%99%20%D7%94%D7%92%D7%A2%D7%AA%D7%99%20%D7%90%D7%9C%D7%99%D7%9B%D7%9D%20%D7%93%D7%A8%D7%9A%20%D7%94%D7%90%D7%AA%D7%A8%20%D7%90%D7%A9%D7%9E%D7%97%20%D7%A9%D7%AA%D7%97%D7%96%D7%A8%D7%95%20%D7%90%D7%9C%D7%99%20%D7%9C%D7%94%D7%9E%D7%A9%D7%9A%20%D7%98%D7%99%D7%A4%D7%95%D7%9C"
              target="_blank"
              rel="noreferrer"
              className="al-wa-pill"
            >
              WhatsApp דברו איתנו
            </a>
          </div>
        </div>

        <div className="al-header-subbar">
          <div className="al-container al-header-row">
            <div className="al-license-box">
              <img src="/לוגו העבודה.webp" alt="לוגו משרד העבודה" style={{ height: 32, width: "auto" }} />
              <p className="al-license-text">
                מתקין מוסמך | מס&apos; <span className="al-license-code" dir="ltr">AR-01851</span> • דרגה 2
              </p>
              <a
                href="https://dataquery.labor.gov.il/businessLicense/s/business-license-result?c__licenceId=AR-01851"
                target="_blank"
                rel="noreferrer"
                className="al-verify-btn"
              >
                לאימות
                <br />
                לחצו כאן
              </a>
            </div>

            <div className="al-weather-box">
              <span dir="ltr">{tempText}</span>
              <span>
                זה <span className="al-weather-accent">מזג האוויר</span> {weatherStatus}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main View */}
      {isMainVisible && (
        <main>
          <section className="al-hero-section">
            <div className="al-hero-card">
              {isPromo ? (
                <>
                  <h2 className="al-hero-title">
                    אל תחכו לחום של הקיץ!
                    <span className="al-hero-highlight">חבילת מיזוג מושלמת בראש שקט</span>
                  </h2>
                  <p className="al-hero-subtitle">מזגן חדש ומתקדם, התקנה מקצועית ושירות VIP עד הבית.</p>
                </>
              ) : (
                <>
                  <h2 className="al-hero-title">
                    המומחים שלכם למיזוג אוויר בירושלים והסביבה
                    <span className="al-hero-highlight">שירות מקצועי, אמין ומהיר</span>
                  </h2>
                  <p className="al-hero-subtitle">התקנה, תחזוקה ותיקון מזגנים על ידי צוות VIP עד הבית.</p>
                </>
              )}

              <div className="al-hero-actions">
                <a
                  href="https://wa.me/972722220022?text=%D7%94%D7%99%D7%99%20%D7%94%D7%92%D7%A2%D7%AA%D7%99%20%D7%90%D7%9C%D7%99%D7%9B%D7%9D%20%D7%93%D7%A8%D7%9A%20%D7%94%D7%90%D7%AA%D7%A8%20%D7%90%D7%A9%D7%9E%D7%97%20%D7%A9%D7%AA%D7%97%D7%96%D7%A8%D7%95%20%D7%90%D7%9C%D7%99%20%D7%9C%D7%94%D7%9E%D7%A9%D7%9A%20%D7%98%D7%99%D7%A4%D7%95%D7%9C"
                  target="_blank"
                  rel="noreferrer"
                  className="al-btn-accent"
                >
                  שלחו לנו הודעה בוואטסאפ
                </a>
                <button type="button" onClick={goToContactSection} className="al-btn-white">
                  או השאירו פרטים ונחזור
                </button>
              </div>
            </div>
          </section>

          <section className="al-brands-strip">
            <div className="al-container">
              <p className="al-brands-label">מתקין מורשה של המותגים המובילים</p>
              <div className="al-brands-list">
                <img src="/brand-tornado.webp" alt="מתקין מורשה טורנדו" className="al-brand-img" />
                <img src="/brand-tadiran.webp" alt="מתקין מורשה תדיראן" className="al-brand-img" />
                <img src="/brand-electra.webp" alt="מתקין מורשה אלקטרה" className="al-brand-img" />
                <img src="/brand-mitsubishi.webp" alt="מתקין מורשה מיצובישי" className="al-brand-img" />
              </div>
            </div>
          </section>

          <section className="al-section">
            <div className="al-container">
              <h3 className="al-section-heading">
                {isPromo
                  ? "מה החבילה שלנו כוללת?"
                  : "התקנה, ניקוי מזגנים, תיקון תקלות מזגנים ושירות תחזוקה - אלו השירותים המקצועיים שלנו"}
              </h3>

              <div className="al-grid-4">
                <div className="al-card">
                  <div className="al-icon-badge">01</div>
                  <h4 className="al-card-title">
                    {isPromo ? "מזגן חדש ומתקדם" : "התקנת מערכות מיזוג"}
                  </h4>
                  <p className="al-card-text">
                    {isPromo
                      ? "המותגים המובילים בארץ במחירים המשתלמים ביותר."
                      : "התקנה מקצועית ואסתטית של מזגנים מכל המותגים המובילים, בהתאמה אישית לצרכי החלל שלכם."}
                  </p>
                </div>

                <div className="al-card">
                  <div className="al-icon-badge">02</div>
                  <h4 className="al-card-title">
                    {isPromo ? "התקנה מקצועית" : "תיקון תקלות מכל הסוגים"}
                  </h4>
                  <p className="al-card-text">
                    {isPromo
                      ? "גימור אסתטי ומדויק. אנחנו משאירים נקי אחרינו!"
                      : "אבחון ותיקון מהיר לכל סוגי התקלות: נזילות מים, חוסר גז, תקלות קירור, בעיות חשמל והחלפת רכיבים."}
                  </p>
                </div>

                <div
                  onClick={() => {
                    setActiveTab("cleaning");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="al-card al-card--highlight"
                >
                  <div className="al-icon-badge al-icon-badge--accent">03</div>
                  <h4 className="al-card-title">
                    {isPromo ? "פירוק מזגן ישן" : "ניקוי מזגנים עמוק"}
                  </h4>
                  <p className="al-card-text">
                    {isPromo
                      ? "מחליפים מזגן? נפרק ונפנה את המזגן הישן שלכם ללא עלות."
                      : "הסרת עובש, מניעת נזילות ואוויר בריא יותר. לחצו כאן להמחשה של לפני ואחרי!"}
                  </p>
                </div>

                <div className="al-card">
                  <div className="al-icon-badge">04</div>
                  <h4 className="al-card-title">
                    {isPromo ? "עד 7 שנות אחריות" : "תחזוקה והכנה לעונה"}
                  </h4>
                  <p className="al-card-text">
                    {isPromo
                      ? "צוות מקצועי עם ניסיון עשיר בשטח. שירות אמין וגימור מושלם."
                      : "טיפול מונע, ניקוי פילטרים ובדיקת תקינות מקיפה כדי שהמזגן שלכם יעבוד בשיא העוצמה בדיוק כשצריך."}
                  </p>
                </div>
              </div>

              {isPromo && (
                <div className="al-promo-price-box">
                  <div className="al-promo-price-pill">
                    <span style={{ display: "block", fontSize: 15, fontWeight: 700 }}>חבילה קומפלט</span>
                    <span style={{ display: "block", fontSize: 32, fontWeight: 900 }}>החל מ-1,950 ₪ בלבד!</span>
                  </div>
                </div>
              )}
            </div>
          </section>

          <section className="al-section" style={{ paddingTop: 0 }}>
            <div className="al-container">
              <div className="al-card" style={{ padding: 28 }}>
                <h2 className="al-section-heading" style={{ textAlign: "right", marginBottom: 16 }}>
                  טכנאי מזגנים בירושלים והסביבה – המקצוענות שלנו, השקט שלכם
                </h2>
                <p className="al-card-text" style={{ textAlign: "right", marginBottom: 12 }}>
                  מחפשים <strong>טכנאי מזגנים מומלץ בירושלים</strong>? באייר לייק שירותי מיזוג אנו מביאים ניסיון
                  מעשי במערכות מיזוג ביתיות, מולטי אינוורטר ו-VRF – התקנות, איתור ותיקון תקלות, תחזוקה שוטפת וניקוי
                  מזגנים עמוק בירושלים והסביבה.
                </p>
                <p className="al-card-text" style={{ textAlign: "right" }}>
                  שקיפות במחיר, גימור נקי ומסודר וזמינות מלאה בטלפון 072-222-00-22 ובמייל amit@air-like.co.il.
                </p>
              </div>
            </div>
          </section>

          <section className="al-stats-banner">
            <div className="al-container al-grid-stats">
              <div>
                <div className="al-stat-num">+500</div>
                <div className="al-stat-label">התקנות ושירותים</div>
              </div>
              <div>
                <div className="al-stat-num">100%</div>
                <div className="al-stat-label">שקיפות ואמינות</div>
              </div>
              <div>
                <div className="al-stat-num">9.9</div>
                <div className="al-stat-label">ציון משוקלל במידרג</div>
              </div>
              <div>
                <div className="al-stat-num">7</div>
                <div className="al-stat-label">שנות אחריות (עד)</div>
              </div>
            </div>
          </section>

          <section className="al-section">
            <div className="al-container">
              <div className="al-reviews-box">
                <div className="al-reviews-tag">לקוחות ממליצים על אייר לייק</div>

                <div className="al-reviews-summary">
                  <div>
                    <div className="al-score-circle">
                      <span className="al-score-val">9.9</span>
                      <span style={{ fontSize: 11, fontWeight: 700, color: "#6b7280" }}>ציון משוקלל</span>
                    </div>
                    <p style={{ marginTop: 10, fontWeight: 800 }}>★★★★★ מבוסס על עשרות מידרגים</p>
                  </div>

                  <div className="al-subscores">
                    <div className="al-subscore-row">
                      <span>שירות</span>
                      <span className="al-subscore-num">9.92</span>
                    </div>
                    <div className="al-subscore-row">
                      <span>עמידה בזמנים</span>
                      <span className="al-subscore-num">9.86</span>
                    </div>
                    <div className="al-subscore-row">
                      <span>איכות העבודה</span>
                      <span className="al-subscore-num">9.94</span>
                    </div>
                  </div>
                </div>

                <div className="al-quote-card">
                  <p className="al-quote-text">&ldquo;{currentTestimonial.quote}&rdquo;</p>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontWeight: 800 }}>
                    <span style={{ color: "#0f4c5c" }}>{currentTestimonial.author}</span>
                    <span style={{ color: "#e05a1e", fontSize: 13 }}>{currentTestimonial.source}</span>
                  </div>
                </div>

                <div className="al-carousel-controls">
                  <button
                    type="button"
                    onClick={() =>
                      setTestimonialIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
                    }
                    className="al-circle-btn"
                  >
                    →
                  </button>
                  <button
                    type="button"
                    onClick={() => setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length)}
                    className="al-circle-btn"
                  >
                    ←
                  </button>
                </div>

                <div style={{ marginTop: 24, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10 }}>
                  <a
                    href="https://www.midrag.co.il/SpCard/Sp/79806?areaId=2&serviceId=279&isGeneric=false"
                    target="_blank"
                    rel="noreferrer"
                    className="al-btn-accent"
                    style={{ fontSize: 14, padding: "10px 20px" }}
                  >
                    ביקורות במידרג
                  </a>
                  <a
                    href="https://www.google.com/maps/place/Air+Like+%D7%90%D7%99%D7%99%D7%A8+%D7%9C%D7%99%D7%99%D7%A7+%D7%A9%D7%99%D7%A8%D7%95%D7%AA%D7%99+%D7%9E%D7%99%D7%96%D7%95%D7%92"
                    target="_blank"
                    rel="noreferrer"
                    className="al-btn-white"
                    style={{ fontSize: 14, padding: "10px 20px", border: "1px solid #cbd5e1" }}
                  >
                    ביקורות בגוגל
                  </a>
                </div>
              </div>
            </div>
          </section>

          <section className="al-section">
            <div className="al-container">
              <h3 className="al-section-heading" style={{ marginBottom: 10 }}>
                תיק העבודות שלנו
              </h3>
              <p className="al-card-text" style={{ marginBottom: 28 }}>
                הצצה קטנה לעבודה המקצועית שלנו בשטח.
              </p>

              <div className="al-grid-3">
                {GALLERY_ITEMS.filter((item) => showAllGallery || !item.extra).map((item, idx) => (
                  <div key={item.src} className="al-card" style={{ padding: 8 }}>
                    <img
                      src={item.src}
                      alt={item.alt}
                      onClick={() => setLightboxIdx(idx)}
                      className="al-gallery-img"
                    />
                  </div>
                ))}
              </div>

              {!showAllGallery && (
                <div style={{ marginTop: 24, textAlign: "center" }}>
                  <button
                    type="button"
                    onClick={() => setShowAllGallery(true)}
                    className="al-btn-white"
                    style={{ border: "2px solid #0f4c5c", fontSize: 15, padding: "10px 24px" }}
                  >
                    הצג עוד עבודות
                  </button>
                </div>
              )}
            </div>
          </section>

          <section className="al-section">
            <div className="al-container">
              <h3 className="al-section-heading" style={{ marginBottom: 10 }}>
                המדריכים של אייר לייק
              </h3>
              <p className="al-card-text" style={{ marginBottom: 28 }}>
                טיפים מקצועיים, מדריכי תחזוקה וכל מה שצריך לדעת על מיזוג אוויר.
              </p>

              <div className="al-grid-3">
                <Link
                  href="/blog/clean-filter"
                  className="al-blog-card"
                  style={{ textDecoration: "none", color: "inherit", display: "block" }}
                >
                  <img src="/filter.webp" alt="איך לנקות פילטר מזגן" className="al-blog-img" />
                  <div className="al-blog-body">
                    <h4 className="al-blog-title">איך לנקות פילטר של מזגן לבד?</h4>
                    <p className="al-blog-desc">
                      פעולה פשוטה שמונעת עומס על המדחס ומשפרת את זרימת האוויר ואיכותו בחדר.
                    </p>
                  </div>
                </Link>

                <Link
                  href="/blog/mini-vs-split"
                  className="al-blog-card"
                  style={{ textDecoration: "none", color: "inherit", display: "block" }}
                >
                  <img src="/minitop.jpg" alt="מזגן מיני מרכזי או מזגן עילי" className="al-blog-img" />
                  <div className="al-blog-body">
                    <h4 className="al-blog-title">מזגן מיני מרכזי או מזגן עילי בכל חדר?</h4>
                    <p className="al-blog-desc">
                      התאמת המערכת הנכונה לחלוקת החדרים, צריכת החשמל והנוחות היומיומית.
                    </p>
                  </div>
                </Link>

                <Link
                  href="/blog/summer-prep"
                  className="al-blog-card"
                  style={{ textDecoration: "none", color: "inherit", display: "block" }}
                >
                  <img src="/sameer.jpg" alt="הכנת המזגן לקיץ" className="al-blog-img" />
                  <div className="al-blog-body">
                    <h4 className="al-blog-title">הכנת המזגן לקיץ: מה חשוב לבדוק</h4>
                    <p className="al-blog-desc">
                      בדיקת תקינות, ניקוי יסודי וכיוון טמפרטורה מאוזנת לפני עומסי החום.
                    </p>
                  </div>
                </Link>
              </div>

              <div style={{ marginTop: 28, textAlign: "center" }}>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("calculator");
                    setInnerTab("ai");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="al-btn-accent"
                  style={{ fontSize: 15, padding: "12px 24px" }}
                >
                  יש לכם שאלה אחרת? שאלו את הבוט שלנו
                </button>
              </div>
            </div>
          </section>

          <section id="contact" className="al-section">
            <div className="al-contact-box">
              <div className="al-contact-left">
                <div>
                  <h3 style={{ fontSize: 28, fontWeight: 900, margin: "0 0 10px 0" }}>
                    {isPromo ? "מתכוננים לקיץ!" : "מחפשים טכנאי מזגנים? אנחנו כאן בשבילכם"}
                  </h3>
                  <p style={{ margin: "0 0 18px 0", color: "rgba(255,255,255,0.88)", lineHeight: 1.6 }}>
                    הצוות המקצועי שלנו זמין לכל שאלה, ייעוץ או קריאת שירות מהירה בירושלים והסביבה.
                  </p>
                  <img
                    src={isPromo ? "/promo-banner.webp" : "/contact-banner.webp"}
                    alt="שירותי מיזוג אייר לייק"
                    style={{ width: "100%", borderRadius: 16, maxHeight: 230, objectFit: "cover" }}
                  />
                </div>

                <div style={{ textAlign: "center", paddingTop: 12 }}>
                  <p style={{ margin: 0, fontWeight: 700, color: "#f7b267" }}>זמינים גם בטלפון:</p>
                  <a
                    href="tel:0722220022"
                    dir="ltr"
                    style={{ fontSize: 32, fontWeight: 900, color: "#ffffff", textDecoration: "none" }}
                  >
                    072-222-0022
                  </a>
                </div>
              </div>

              <div className="al-contact-right">
                <div style={{ textAlign: "center", marginBottom: 18 }}>
                  <h4 style={{ fontSize: 22, fontWeight: 900, margin: "0 0 4px 0" }}>
                    פנייה לצוות המקצועי שלנו
                  </h4>
                  <p style={{ margin: 0, color: "#f7b267", fontWeight: 700, fontSize: 14 }}>
                    בכל נושא או לקבלת הצעת מחיר משתלמת!
                  </p>
                </div>

                <form onSubmit={handleContactSubmit} className="al-form-stack">
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="שם מלא"
                    className="al-input"
                  />
                  <input
                    type="tel"
                    required
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    placeholder="מספר טלפון"
                    className="al-input"
                  />
                  <textarea
                    rows={3}
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder="כמה מזגנים? לסלון או לחדר שינה?"
                    className="al-textarea"
                  />
                  <button type="submit" className="al-btn-accent" style={{ borderRadius: 12, fontSize: 16 }}>
                    שלחו פנייה לצוות
                  </button>
                  <a
                    href="https://calendar.app.google/bFbB6F5zmmDC6gzYA"
                    target="_blank"
                    rel="noreferrer"
                    className="al-btn-white"
                    style={{ borderRadius: 12, fontSize: 15 }}
                  >
                    תיאום פגישה עכשיו אונליין
                  </a>
                </form>

                <div className="al-license-white-card">
                  <img src="/לוגו העבודה.webp" alt="לוגו משרד העבודה" style={{ height: 42, width: "auto" }} />
                  <p style={{ margin: 0, fontWeight: 800, fontSize: 15 }}>
                    מתקין מוסמך | מס&apos; <span style={{ color: "#e05a1e" }} dir="ltr">AR-01851</span> • דרגה 2
                  </p>
                  <a
                    href="https://dataquery.labor.gov.il/businessLicense/s/business-license-result?c__licenceId=AR-01851"
                    target="_blank"
                    rel="noreferrer"
                    className="al-btn-accent"
                    style={{ borderRadius: 10, fontSize: 14, padding: "10px 18px", width: "80%" }}
                  >
                    לאימות לחצו כאן
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* Calculator & Technical Info View */}
      {activeTab === "calculator" && (
        <main className="al-section" style={{ flexGrow: 1 }}>
          <div className="al-container" style={{ maxWidth: 920 }}>
            <div style={{ textAlign: "center", marginBottom: 24 }}>
              <h2 className="al-section-heading" style={{ marginBottom: 8 }}>
                מחשבון (BTU / כ&quot;ס) ומידע טכני
              </h2>
              <p className="al-card-text">חישוב התאמת עוצמת מזגן לחלל ושאלות מקצועיות.</p>

              <div className="al-inner-tabs">
                <button
                  type="button"
                  onClick={() => setInnerTab("calc")}
                  className={`al-inner-tab-btn ${innerTab === "calc" ? "al-inner-tab-btn--active" : ""}`}
                >
                  מחשבון BTU וכ&quot;ס
                </button>
                <button
                  type="button"
                  onClick={() => setInnerTab("tips")}
                  className={`al-inner-tab-btn ${innerTab === "tips" ? "al-inner-tab-btn--active" : ""}`}
                >
                  טיפים לתחזוקה
                </button>
                <button
                  type="button"
                  onClick={() => setInnerTab("guide")}
                  className={`al-inner-tab-btn ${innerTab === "guide" ? "al-inner-tab-btn--active" : ""}`}
                >
                  מדריך בחירת מזגן
                </button>
                <button
                  type="button"
                  onClick={() => setInnerTab("ai")}
                  className={`al-inner-tab-btn ${innerTab === "ai" ? "al-inner-tab-btn--active" : ""}`}
                >
                  עוזר AI מיזוג
                </button>
              </div>
            </div>

            {innerTab === "calc" && (
              <div className="al-calc-card">
                <div className="al-calc-grid">
                  <div>
                    <div className="al-field-group">
                      <label className="al-field-label">גודל החלל (במ&quot;ר):</label>
                      <input
                        type="number"
                        min={5}
                        max={100}
                        value={roomSize}
                        onChange={(e) => setRoomSize(Number(e.target.value))}
                        className="al-field-input"
                      />
                    </div>

                    <div className="al-field-group">
                      <label className="al-field-label">סוג החלל:</label>
                      <select
                        value={roomType}
                        onChange={(e) => setRoomType(e.target.value as "bedroom" | "livingRoom")}
                        className="al-field-input"
                      >
                        <option value="bedroom">חדר שינה / חדר עבודה</option>
                        <option value="livingRoom">סלון / חלל מרכזי</option>
                      </select>
                    </div>

                    <div className="al-field-group">
                      <label className="al-field-label">חשיפה לשמש:</label>
                      <select
                        value={sunExposure}
                        onChange={(e) => setSunExposure(e.target.value as "normal" | "high")}
                        className="al-field-input"
                      >
                        <option value="normal">רגילה</option>
                        <option value="high">גבוהה / חלונות גדולים</option>
                      </select>
                    </div>

                    <label style={{ display: "flex", alignItems: "center", gap: 10, fontWeight: 700, cursor: "pointer" }}>
                      <input
                        type="checkbox"
                        checked={topFloor}
                        onChange={(e) => setTopFloor(e.target.checked)}
                        style={{ width: 18, height: 18 }}
                      />
                      <span>קומה אחרונה / גג חשוף</span>
                    </label>
                  </div>

                  <div className="al-result-box">
                    <p style={{ margin: "0 0 8px 0", fontWeight: 700, color: "#64748b" }}>הספק מומלץ לחלל</p>
                    <div className="al-result-btu">{roundedBtu.toLocaleString()} BTU</div>
                    <div className="al-result-hp">כ-{recommendedHp} כוח סוס (כ&quot;ס)</div>
                    <p style={{ margin: "0 0 20px 0", fontSize: 13, color: "#475569", lineHeight: 1.5 }}>
                      החישוב הוא אומדן ראשוני. להתאמה מדויקת בשטח כולל VRF ומולטי אינוורטר בירושלים והסביבה — נשמח
                      לבדוק יחד.
                    </p>
                    <button
                      type="button"
                      onClick={goToContactSection}
                      className="al-btn-accent"
                      style={{ width: "100%", borderRadius: 12 }}
                    >
                      הזמן בדיקה והצעת מחיר
                    </button>
                  </div>
                </div>
              </div>
            )}

            {innerTab === "tips" && (
              <div className="al-calc-card">
                <h3 style={{ fontSize: 22, fontWeight: 900, marginTop: 0 }}>טיפים לשמירה על המזגן</h3>
                <p className="al-card-text" style={{ textAlign: "right", marginBottom: 12 }}>
                  <strong>1. ניקוי פילטרים קבוע:</strong> מומלץ לשטוף את רשתות הפילטר אחת לחודש-חודשיים בעונות החמות
                  והקרות.
                </p>
                <p className="al-card-text" style={{ textAlign: "right", marginBottom: 12 }}>
                  <strong>2. כיוון טמפרטורה מאוזן:</strong> בקיץ 24–25 מעלות ובחורף 21–22 מעלות חוסכות חשמל ושומרות על
                  המדחס.
                </p>
                <p className="al-card-text" style={{ textAlign: "right" }}>
                  <strong>3. ניקוי עמוק תקופתי:</strong> הסרת עובש ולכלוך מהמניפה והסוללה משפרת זרימת אוויר ומונעת
                  ריחות ונזילות.
                </p>
              </div>
            )}

            {innerTab === "guide" && (
              <div className="al-calc-card">
                <h3 style={{ fontSize: 22, fontWeight: 900, marginTop: 0 }}>מדריך בחירת מערכת מיזוג</h3>
                <p className="al-card-text" style={{ textAlign: "right", marginBottom: 12 }}>
                  <strong>מזגן עילי לחדר:</strong> פתרון ממוקד וחסכוני לחדר בודד או סלון מוגדר.
                </p>
                <p className="al-card-text" style={{ textAlign: "right", marginBottom: 12 }}>
                  <strong>מיני מרכזי / מולטי אינוורטר:</strong> מתאים לדירות ומשפחות המעוניינות בבקרה על כמה חללים
                  במקביל.
                </p>
                <p className="al-card-text" style={{ textAlign: "right" }}>
                  <strong>מערכות VRF:</strong> פתרון מתקדם לבתים גדולים, מבנים ומשרדים עם גמישות מרבית בצנרת ובשליטה.
                </p>
              </div>
            )}

            {innerTab === "ai" && (
              <div className="al-calc-card">
                <h3 style={{ fontSize: 22, fontWeight: 900, marginTop: 0 }}>עוזר AI של אייר לייק שירותי מיזוג</h3>
                <div className="al-quick-prompts">
                  {[
                    "כמה כוח סוס צריך לסלון 30 מ״ר?",
                    "למה המזגן מטפטף מים פנימה?",
                    "מה כולל ניקוי מזגן עמוק?",
                  ].map((q) => (
                    <button key={q} type="button" onClick={() => sendBotPrompt(q)} className="al-quick-btn">
                      {q}
                    </button>
                  ))}
                </div>

                <div className="al-chat-box">
                  {messages.map((m, i) => (
                    <div
                      key={i}
                      className={`al-chat-msg ${m.sender === "user" ? "al-chat-msg--user" : "al-chat-msg--bot"}`}
                    >
                      {m.text}
                    </div>
                  ))}
                  {aiLoading && <div className="al-chat-msg al-chat-msg--bot">מקליד תשובה...</div>}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    sendBotPrompt(aiInput);
                  }}
                  className="al-chat-form"
                >
                  <input
                    type="text"
                    value={aiInput}
                    onChange={(e) => setAiInput(e.target.value)}
                    placeholder="כתבו שאלה על מיזוג אוויר..."
                    className="al-field-input"
                    style={{ flex: 1 }}
                  />
                  <button type="submit" disabled={aiLoading} className="al-btn-accent" style={{ borderRadius: 12 }}>
                    שלח
                  </button>
                </form>
              </div>
            )}
          </div>
        </main>
      )}

      {/* Cleaning View */}
      {activeTab === "cleaning" && (
        <main className="al-section" style={{ flexGrow: 1 }}>
          <div className="al-container" style={{ maxWidth: 920 }}>
            <div style={{ textAlign: "center", marginBottom: 28 }}>
              <h2 className="al-section-heading" style={{ marginBottom: 8 }}>
                ניקוי מזגנים עמוק — לפני ואחרי
              </h2>
              <p className="al-card-text">גררו את הסליידר כדי לראות את ההבדל בין מזגן מלוכלך למזגן נקי ומחוטא.</p>
            </div>

            <div className="al-ba-wrapper">
              <img src="/before-clean.jpg" alt="לפני ניקוי מזגן עמוק" className="al-ba-img" />
              <div className="al-ba-after-layer" style={{ width: `${baPercent}%` }}>
                <img src="/after-clean.jpg" alt="אחרי ניקוי מזגן עמוק" className="al-ba-img" />
              </div>
              <span className="al-ba-badge al-ba-badge--before">לפני</span>
              <span className="al-ba-badge al-ba-badge--after">אחרי</span>
            </div>

            <div className="al-ba-slider-row">
              <label htmlFor="baRange" style={{ fontWeight: 800 }}>
                מיקום חלוקה: {baPercent}%
              </label>
              <input
                id="baRange"
                type="range"
                min={5}
                max={95}
                value={baPercent}
                onChange={(e) => setBaPercent(Number(e.target.value))}
                style={{ flex: 1 }}
              />
            </div>

            <div style={{ marginTop: 28, textAlign: "center" }}>
              <button type="button" onClick={goToContactSection} className="al-btn-accent">
                הזמן ניקוי מזגן עמוק עכשיו
              </button>
            </div>
          </div>
        </main>
      )}

      {/* Footer */}
      <footer className="al-footer">
        <div className="al-container">
          <div className="al-footer-grid">
            <div>
              <h4 className="al-footer-title">אייר לייק שירותי מיזוג</h4>
              <p className="al-footer-text">
                התקנות, תיקונים, תחזוקה וניקוי עמוק למערכות מיזוג אוויר, מולטי אינוורטר ו-VRF בירושלים והסביבה.
              </p>
              <p className="al-footer-text" style={{ marginTop: 10 }}>
                מתקין מוסמך • רישיון מספר <span dir="ltr">AR-01851</span> • דרגה 2
              </p>
            </div>

            <div>
              <h4 className="al-footer-title">ניווט מהיר</h4>
              <ul className="al-footer-links">
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab("main");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="al-footer-link-btn"
                  >
                    עמוד הבית
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab("cleaning");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="al-footer-link-btn"
                  >
                    ניקוי מזגנים
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab("calculator");
                      setInnerTab("calc");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="al-footer-link-btn"
                  >
                    מחשבון BTU ומידע טכני
                  </button>
                </li>
                <li>
                  <Link href="/blog/clean-filter" className="al-footer-link-anchor">
                    מדריך ניקוי פילטר
                  </Link>
                </li>
                <li>
                  <Link href="/blog/mini-vs-split" className="al-footer-link-anchor">
                    מיני מרכזי או עילי
                  </Link>
                </li>
                <li>
                  <Link href="/blog/summer-prep" className="al-footer-link-anchor">
                    הכנת המזגן לקיץ
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="al-footer-title">פרטי קשר</h4>
              <p className="al-footer-text">
                טלפון:{" "}
                <a href="tel:0722220022" dir="ltr" style={{ color: "#ffffff", fontWeight: 700 }}>
                  072-222-0022
                </a>
              </p>
              <p className="al-footer-text" style={{ marginTop: 6 }}>
                אימייל:{" "}
                <a href="mailto:amit@air-like.co.il" style={{ color: "#ffffff", fontWeight: 700 }}>
                  amit@air-like.co.il
                </a>
              </p>
              <p className="al-footer-text" style={{ marginTop: 6 }}>
                אזור שירות: ירושלים והסביבה
              </p>
              <div className="al-footer-legal-row">
                <button type="button" onClick={() => setShowA11yModal(true)} className="al-footer-link-btn">
                  הצהרת נגישות
                </button>
                <span>•</span>
                <button type="button" onClick={() => setShowPrivacyModal(true)} className="al-footer-link-btn">
                  מדיניות פרטיות
                </button>
              </div>
            </div>
          </div>

          <div className="al-footer-bottom">
            © {new Date().getFullYear()} אייר לייק שירותי מיזוג. כל הזכויות שמורות.
          </div>
        </div>
      </footer>

      {/* Lightbox */}
      {lightboxIdx !== null && GALLERY_ITEMS[lightboxIdx] && (
        <div className="al-modal-backdrop" onClick={() => setLightboxIdx(null)}>
          <div className="al-lightbox-card" onClick={(e) => e.stopPropagation()}>
            <img
              src={GALLERY_ITEMS[lightboxIdx].src}
              alt={GALLERY_ITEMS[lightboxIdx].alt}
              className="al-lightbox-img"
            />
            <div className="al-lightbox-bar">
              <span style={{ fontWeight: 700 }}>{GALLERY_ITEMS[lightboxIdx].alt}</span>
              <button type="button" onClick={() => setLightboxIdx(null)} className="al-btn-accent">
                סגור
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Accessibility Modal */}
      {showA11yModal && (
        <div className="al-modal-backdrop" onClick={() => setShowA11yModal(false)}>
          <div className="al-modal-card" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ marginTop: 0, fontWeight: 900 }}>הצהרת נגישות</h3>
            <p className="al-card-text" style={{ textAlign: "right" }}>
              אייר לייק שירותי מיזוג פועלת להנגשת האתר לכלל האוכלוסייה. אם נתקלתם בקושי בנושא נגישות, נשמח לסייע
              בטלפון 072-222-00-22 או במייל amit@air-like.co.il.
            </p>
            <button type="button" onClick={() => setShowA11yModal(false)} className="al-btn-accent">
              סגור
            </button>
          </div>
        </div>
      )}

      {/* Privacy Modal */}
      {showPrivacyModal && (
        <div className="al-modal-backdrop" onClick={() => setShowPrivacyModal(false)}>
          <div className="al-modal-card" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ marginTop: 0, fontWeight: 900 }}>מדיניות פרטיות</h3>
            <p className="al-card-text" style={{ textAlign: "right" }}>
              הפרטים שתשאירו בטפסי יצירת הקשר או בהודעות משמשים למענה לפנייתכם ולמתן שירותי מיזוג אוויר בלבד.
              לפניות בנושא פרטיות ניתן ליצור קשר במייל amit@air-like.co.il או בטלפון 072-222-00-22.
            </p>
            <button type="button" onClick={() => setShowPrivacyModal(false)} className="al-btn-accent">
              סגור
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
