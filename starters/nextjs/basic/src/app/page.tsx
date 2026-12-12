"use client";

import React, { useEffect, useState } from "react";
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
  { src: "gallery-1.webp", alt: "התקנת מזגן עילי ירושלים", extra: false },
  { src: "gallery-2.webp", alt: "ניקוי מזגן עמוק - עבודת שטח", extra: false },
  { src: "gallery-3.webp", alt: "התקנת מזגן מיני מרכזי בצורה נקייה", extra: false },
  { src: "gallery-4.webp", alt: "טכנאי מזגנים בפעולה - אייר לייק", extra: true },
  { src: "gallery-5.webp", alt: "תיקון מזגן דולף בירושלים", extra: true },
  { src: "gallery-6.webp", alt: "התקנת מנוע מזגן חיצוני בטיחותי", extra: true },
  { src: "gallery-7.webp", alt: "טיפול מונע ותחזוקת מזגנים", extra: true },
  { src: "gallery-8.webp", alt: "התקנת מזגן חדש בסלון", extra: true },
  { src: "gallery-9.webp", alt: "התקנה אסתטית - אייר לייק שירותי מיזוג", extra: true },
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
      text: "שלום! אני העוזר הדיגיטלי של אייר לייק שירותי מיזוג. ענה על כל שאלה בתחום מיזוג האוויר, התקנות, ניקוי עמוק או תיאום הגעה בירושלים והסביבה.",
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
              <img src="logo.webp" alt="אייר לייק - טכנאי מזגנים בירושלים" className="al-logo-img" />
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
              <img src="לוגו העבודה.webp" alt="לוגו משרד העבודה" style={{ height: 32, width: "auto" }} />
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
                <img src="brand-tornado.webp" alt="מתקין מורשה טורנדו" className="al-brand-img" />
                <img src="brand-tadiran.webp" alt="מתקין מורשה תדיראן" className="al-brand-img" />
                <img src="brand-electra.webp" alt="מתקין מורשה אלקטרה" className="al-brand-img" />
                <img src="brand-mitsubishi.webp" alt="מתקין מורשה מיצובישי" className="al-brand-img" />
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
                <div className="al-blog-card">
                  <img src="filter.webp" alt="איך לנקות פילטר מזגן" className="al-blog-img" />
                  <div className="al-blog-body">
                    <h4 className="al-blog-title">איך לנקות פילטר של מזגן לבד?</h4>
                    <p className="al-blog-desc">
                      פעולה פשוטה שמונעת עומס על המדחס ומשפרת את זרימת האוויר ואיכותו בחדר.
                    </p>
                  </div>
                </div>

                <div className="al-blog-card">
                  <img src="minitop.jpg" alt="מזגן מיני מרכזי או מזגן עילי" className="al-blog-img" />
                  <div className="al-blog-body">
                    <h4 className="al-blog-title">מזגן מיני מרכזי או מזגן עילי בכל חדר?</h4>
                    <p className="al-blog-desc">
                      התאמת המערכת הנכונה לחלוקת החדרים, צריכת החשמל והנוחות היומיומית.
                    </p>
                  </div>
                </div>

                <div className="al-blog-card">
                  <img src="sameer.jpg" alt="הכנת המזגן לקיץ" className="al-blog-img" />
                  <div className="al-blog-body">
                    <h4 className="al-blog-title">הכנת המזגן לקיץ: מה חשוב לבדוק</h4>
                    <p className="al-blog-desc">
                      בדיקת תקינות, ניקוי יסודי וכיוון טמפרטורה מאוזנת לפני עומסי החום.
                    </p>
                  </div>
                </div>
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
                    src={isPromo ? "promo-banner.webp" : "contact-banner.webp"}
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
                  <img src="לוגו העבודה.webp" alt="לוגו משרד העבודה" style={{ height: 42, width: "auto" }} />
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
              <p className="al-card-text">חישוב התאמת עוצמה לחלל, טיפים, שאלות נפוצות ויועץ דיגיטלי.</p>
            </div>

            <div className="al-subtabs">
              <button
                type="button"
                onClick={() => setInnerTab("tips")}
                className={`al-subtab-btn ${innerTab === "tips" ? "al-subtab-btn--active" : ""}`}
              >
                טיפים למיזוג יעיל
              </button>
              <button
                type="button"
                onClick={() => setInnerTab("calc")}
                className={`al-subtab-btn ${innerTab === "calc" ? "al-subtab-btn--active" : ""}`}
              >
                מחשבון עוצמה
              </button>
              <button
                type="button"
                onClick={() => setInnerTab("guide")}
                className={`al-subtab-btn ${innerTab === "guide" ? "al-subtab-btn--active" : ""}`}
              >
                מידע טכני
              </button>
              <button
                type="button"
                onClick={() => setInnerTab("ai")}
                className={`al-subtab-btn ${innerTab === "ai" ? "al-subtab-btn--active" : ""}`}
              >
                יועץ טכני AI
              </button>
            </div>

            {innerTab === "calc" && (
              <div className="al-calc-grid">
                <div className="al-card al-form-stack" style={{ gap: 20 }}>
                  <div>
                    <label style={{ display: "block", fontWeight: 800, marginBottom: 8 }}>
                      גודל החדר (מ&quot;ר): {validSize} מ&quot;ר
                    </label>
                    <input
                      type="range"
                      min={5}
                      max={100}
                      value={validSize}
                      onChange={(e) => setRoomSize(Number(e.target.value))}
                      style={{ width: "100%" }}
                    />
                  </div>

                  <div>
                    <label style={{ display: "block", fontWeight: 800, marginBottom: 8 }}>סוג החדר</label>
                    <div className="al-choice-grid">
                      <button
                        type="button"
                        onClick={() => setRoomType("bedroom")}
                        className={`al-choice-btn ${roomType === "bedroom" ? "al-choice-btn--active" : ""}`}
                      >
                        חדר שינה
                      </button>
                      <button
                        type="button"
                        onClick={() => setRoomType("livingRoom")}
                        className={`al-choice-btn ${roomType === "livingRoom" ? "al-choice-btn--active" : ""}`}
                      >
                        סלון
                      </button>
                    </div>
                  </div>

                  <div>
                    <label style={{ display: "block", fontWeight: 800, marginBottom: 8 }}>חשיפה לשמש</label>
                    <div className="al-choice-grid">
                      <button
                        type="button"
                        onClick={() => setSunExposure("normal")}
                        className={`al-choice-btn ${sunExposure === "normal" ? "al-choice-btn--active" : ""}`}
                      >
                        רגילה / מוצלת
                      </button>
                      <button
                        type="button"
                        onClick={() => setSunExposure("high")}
                        className={`al-choice-btn ${sunExposure === "high" ? "al-choice-btn--active" : ""}`}
                      >
                        שמש ישירה
                      </button>
                    </div>
                  </div>

                  <label style={{ display: "flex", alignItems: "center", gap: 10, fontWeight: 700, cursor: "pointer" }}>
                    <input
                      type="checkbox"
                      checked={topFloor}
                      onChange={(e) => setTopFloor(e.target.checked)}
                    />
                    <span>החדר נמצא בקומה אחרונה (מתחת לגג בטון)?</span>
                  </label>
                </div>

                <div className="al-result-box">
                  <h3 style={{ margin: "0 0 14px 0", fontSize: 18 }}>ההמלצה שלנו עבורך</h3>
                  <div style={{ marginBottom: 16 }}>
                    <div style={{ fontSize: 12, opacity: 0.8 }}>כוח סוס מומלץ</div>
                    <div style={{ fontSize: 42, fontWeight: 900, color: "#f7b267" }}>{recommendedHp} כ&quot;ס</div>
                  </div>
                  <div
                    style={{
                      backgroundColor: "rgba(255,255,255,0.12)",
                      padding: 14,
                      borderRadius: 12,
                      marginBottom: 18,
                    }}
                  >
                    <div style={{ fontSize: 12, opacity: 0.85 }}>תפוקת קירור נדרשת</div>
                    <div style={{ fontSize: 22, fontWeight: 800 }}>{roundedBtu.toLocaleString()} BTU/h</div>
                  </div>
                  <a
                    href={`https://wa.me/972722220022?text=${encodeURIComponent(
                      `היי! חישבתי במחשבון לחדר ${validSize} מ"ר (${recommendedHp} כ"ס / ${roundedBtu} BTU), אשמח לייעוץ והצעת מחיר.`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="al-btn-accent"
                    style={{ width: "100%", borderRadius: 12, fontSize: 15 }}
                  >
                    שליחה לוואטסאפ לייעוץ
                  </a>
                </div>
              </div>
            )}

            {innerTab === "tips" && (
              <div className="al-grid-2">
                <div className="al-card">
                  <h3 className="al-card-title">ניקוי המזגן</h3>
                  <p className="al-card-text">ניקוי פילטרים שוטף שומר על זרימת אוויר תקינה ומונע עומס מיותר.</p>
                </div>
                <div className="al-card">
                  <h3 className="al-card-title">טמפרטורה מומלצת</h3>
                  <p className="al-card-text">כיוון ל-24–25 מעלות מספק נוחות טובה ומאזן יעיל בצריכת החשמל.</p>
                </div>
                <div className="al-card">
                  <h3 className="al-card-title">כיוון פתחי האוויר</h3>
                  <p className="al-card-text">כיוון מניפות המזגן כלפי מעלה מסייע לפיזור אחיד של אוויר קריר בחלל.</p>
                </div>
                <div className="al-card">
                  <h3 className="al-card-title">סגירת חלונות ודלתות</h3>
                  <p className="al-card-text">שמירה על חלל סגור בזמן הפעלה מונעת בריחת מיזוג ומקצרת זמני עבודה.</p>
                </div>
              </div>
            )}

            {innerTab === "guide" && (
              <div className="al-card al-form-stack" style={{ gap: 16 }}>
                <h3 style={{ margin: 0, fontSize: 20, fontWeight: 900, color: "#0f4c5c" }}>
                  מידע טכני ושאלות נפוצות
                </h3>
                <p style={{ margin: 0, lineHeight: 1.65 }}>
                  <strong>מה ההבדל בין כוח סוס ל-BTU?</strong> BTU/h היא יחידת המדידה המקצועית לתפוקת קירור, כאשר
                  1 כ&quot;ס שווה בקירוב ל-9,000 BTU/h.
                </p>
                <p style={{ margin: 0, lineHeight: 1.65 }}>
                  <strong>למה מזגן מטפטף?</strong> לרוב בשל סתימה בצינור הניקוז או הצטברות לכלוך ואבנית בתעלת
                  הניקוז והסוללה.
                </p>
                <p style={{ margin: 0, lineHeight: 1.65 }}>
                  <strong>כל כמה זמן לנקות פילטרים?</strong> מומלץ לבדוק ולנקות אחת לחודש–חודשיים בעונות הפעילות.
                </p>
              </div>
            )}

            {innerTab === "ai" && (
              <div className="al-chat-card">
                <div className="al-chat-header">
                  <h3 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>יועץ טכני AI — אייר-בוט</h3>
                </div>

                <div className="al-chat-messages">
                  {messages.map((msg, idx) => (
                    <div
                      key={idx}
                      className={msg.sender === "user" ? "al-bubble-user" : "al-bubble-bot"}
                    >
                      {msg.text}
                    </div>
                  ))}
                  {aiLoading && <div className="al-bubble-bot">שולח הודעה...</div>}
                </div>

                <div className="al-quick-row">
                  <button type="button" onClick={() => sendBotPrompt("איך מגיעים אליכם?")} className="al-quick-btn">
                    איך מגיעים?
                  </button>
                  <button
                    type="button"
                    onClick={() => sendBotPrompt("מה עלות ביקור או בדיקת תקלות?")}
                    className="al-quick-btn"
                  >
                    עלות ביקור?
                  </button>
                  <button
                    type="button"
                    onClick={() => sendBotPrompt("כמה עולה ניקוי מזגנים עמוק?")}
                    className="al-quick-btn"
                  >
                    ניקוי עמוק?
                  </button>
                  <button
                    type="button"
                    onClick={() => sendBotPrompt("האם ניתן לקבל הצעת מחיר?")}
                    className="al-quick-btn"
                  >
                    הצעת מחיר?
                  </button>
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
                    placeholder="הקלד את שאלתך כאן..."
                    className="al-input"
                    style={{ border: "1px solid #cbd5e1" }}
                  />
                  <button type="submit" disabled={aiLoading} className="al-btn-accent" style={{ borderRadius: 12, fontSize: 14, padding: "10px 18px" }}>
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
        <main style={{ flexGrow: 1 }}>
          <section className="al-section">
            <div className="al-container" style={{ maxWidth: 860, textAlign: "center" }}>
              <h2 className="al-hero-title" style={{ color: "#182026", fontStyle: "normal" }}>
                ניקוי מזגנים עמוק ויסודי
                <span className="al-hero-highlight" style={{ color: "#e05a1e" }}>
                  אוויר נקי יותר וזרימה תקינה
                </span>
              </h2>
              <p className="al-card-text" style={{ fontSize: 17, marginBottom: 24 }}>
                ניקוי מקצועי של יחידות הפנים והסוללה לטיפול בהצטברות אבק, עובש וריחות לא נעימים.
              </p>

              <div className="al-ba-wrap">
                <img src="before.jpg" alt="לפני ניקוי עמוק" className="al-ba-img" />
                <div className="al-ba-after" style={{ width: `${baPercent}%` }}>
                  <img src="after.jpg" alt="אחרי ניקוי עמוק" className="al-ba-img" />
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={baPercent}
                  onChange={(e) => setBaPercent(Number(e.target.value))}
                  className="al-ba-range"
                  aria-label="השוואת לפני ואחרי"
                />
              </div>

              <div style={{ marginTop: 24 }}>
                <a
                  href={`https://wa.me/972722220022?text=${encodeURIComponent(
                    "היי! אשמח לפרטים והצעת מחיר על ניקוי עמוק למזגן שלי."
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="al-btn-accent"
                >
                  הזמנת ניקוי מזגן בוואטסאפ
                </a>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* Footer */}
      <footer id="footer-contact-details" className="al-footer">
        <div className="al-container">
          <div className="al-footer-grid">
            <div>
              <h3 style={{ color: "#ffffff", margin: "0 0 10px 0", fontSize: 18, fontWeight: 900 }}>
                אייר לייק שירותי מיזוג
              </h3>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.65 }}>
                פתרונות מיזוג מתקדמים לבתים ולעסקים בירושלים והסביבה – התקנות, תיקון תקלות, תחזוקה וניקוי עמוק
                על ידי טכנאי מוסמך.
              </p>
            </div>

            <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
              <img src="profile-me.webp" alt="עמית לוי - אייר לייק" className="al-profile-img" />
              <div>
                <h3 style={{ color: "#ffffff", margin: "0 0 10px 0", fontSize: 18, fontWeight: 800 }}>
                  יצירת קשר
                </h3>
                <p style={{ margin: "0 0 6px 0" }}>
                  טלפון:{" "}
                  <a href="tel:0722220022" style={{ color: "#f7b267", fontWeight: 800, textDecoration: "none" }}>
                    072-222-0022
                  </a>
                </p>
                <p style={{ margin: "0 0 6px 0" }}>
                  מייל:{" "}
                  <a href="mailto:amit@air-like.co.il" style={{ color: "#ffffff", textDecoration: "none" }}>
                    amit@air-like.co.il
                  </a>
                </p>
                <p style={{ margin: 0 }}>אזור שירות: ירושלים והסביבה</p>
              </div>
            </div>

            <div>
              <h3 style={{ color: "#ffffff", margin: "0 0 10px 0", fontSize: 18, fontWeight: 800 }}>
                הרשתות החברתיות שלי
              </h3>
              <div className="al-social-row">
                <a href="https://www.instagram.com/air.like.israel" target="_blank" rel="noreferrer" className="al-social-link">
                  Instagram
                </a>
                <a href="https://www.tiktok.com/@air.like" target="_blank" rel="noreferrer" className="al-social-link">
                  TikTok
                </a>
                <a href="https://www.facebook.com/Air.Like.israel" target="_blank" rel="noreferrer" className="al-social-link">
                  Facebook
                </a>
                <a href="https://www.youtube.com/@airlike" target="_blank" rel="noreferrer" className="al-social-link">
                  YouTube
                </a>
              </div>
            </div>
          </div>

          <div className="al-footer-bottom">
            <span>© 2026 כל הזכויות שמורות לאייר לייק שירותי מיזוג.</span>
            <button type="button" onClick={() => setShowA11yModal(true)} className="al-link-btn">
              הצהרת נגישות
            </button>
            <button type="button" onClick={() => setShowPrivacyModal(true)} className="al-link-btn">
              מדיניות פרטיות
            </button>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Nav */}
      <nav className="al-mobile-nav">
        <button
          type="button"
          onClick={() => {
            setActiveTab("main");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className={`al-mobile-btn ${isMainVisible ? "al-mobile-btn--active" : ""}`}
        >
          ראשי
        </button>
        <button
          type="button"
          onClick={() => {
            setActiveTab("calculator");
            setInnerTab("calc");
          }}
          className={`al-mobile-btn ${activeTab === "calculator" && innerTab !== "ai" ? "al-mobile-btn--active" : ""}`}
        >
          מחשבון
        </button>
        <button
          type="button"
          onClick={() => {
            setActiveTab("cleaning");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className={`al-mobile-btn ${activeTab === "cleaning" ? "al-mobile-btn--active" : ""}`}
        >
          ניקוי עמוק
        </button>
        <button
          type="button"
          onClick={() => {
            setActiveTab("calculator");
            setInnerTab("ai");
          }}
          className={`al-mobile-btn ${activeTab === "calculator" && innerTab === "ai" ? "al-mobile-btn--active" : ""}`}
        >
          יועץ AI
        </button>
        <button type="button" onClick={goToContactSection} className="al-mobile-btn">
          קשר
        </button>
      </nav>

      {/* Floating Buttons */}
      <button type="button" onClick={() => setShowA11yModal(true)} className="al-a11y-fab">
        נגישות
      </button>
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="al-top-fab"
        aria-label="חזרה למעלה"
      >
        ↑
      </button>

      {/* Lightbox */}
      {lightboxIdx !== null && (
        <div className="al-modal-backdrop" onClick={() => setLightboxIdx(null)}>
          <div style={{ maxWidth: 820, width: "100%", textAlign: "center" }} onClick={(e) => e.stopPropagation()}>
            <img
              src={GALLERY_ITEMS[lightboxIdx].src}
              alt={GALLERY_ITEMS[lightboxIdx].alt}
              style={{ maxWidth: "100%", maxHeight: "75vh", borderRadius: 14 }}
            />
            <div style={{ marginTop: 12, display: "flex", justifyContent: "center", gap: 12 }}>
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((prev) => (prev === null ? 0 : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length))
                }
                className="al-btn-white"
                style={{ padding: "8px 16px", fontSize: 14 }}
              >
                הקודם
              </button>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                className="al-btn-accent"
                style={{ padding: "8px 16px", fontSize: 14 }}
              >
                סגור
              </button>
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((prev) => (prev === null ? 0 : (prev + 1) % GALLERY_ITEMS.length))
                }
                className="al-btn-white"
                style={{ padding: "8px 16px", fontSize: 14 }}
              >
                הבא
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Accessibility Modal */}
      {showA11yModal && (
        <div className="al-modal-backdrop" onClick={() => setShowA11yModal(false)}>
          <div className="al-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="al-modal-header">
              <h3 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>הצהרת נגישות</h3>
              <button
                type="button"
                onClick={() => setShowA11yModal(false)}
                style={{ background: "none", border: "none", color: "#fff", fontSize: 20, cursor: "pointer" }}
              >
                ✕
              </button>
            </div>
            <div className="al-modal-body">
              <p>
                אייר לייק שירותי מיזוג פועלת להנגשת השירות והמידע ללקוחות עם מוגבלויות. לפנייה בנושא נגישות ניתן
                ליצור קשר בטלפון 072-222-00-22 או במייל amit@air-like.co.il.
              </p>
            </div>
            <div className="al-modal-footer">
              <button
                type="button"
                onClick={() => setShowA11yModal(false)}
                className="al-btn-accent"
                style={{ borderRadius: 10, padding: "8px 20px", fontSize: 14 }}
              >
                סגור
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Privacy Modal */}
      {showPrivacyModal && (
        <div className="al-modal-backdrop" onClick={() => setShowPrivacyModal(false)}>
          <div className="al-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="al-modal-header">
              <h3 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>מדיניות פרטיות</h3>
              <button
                type="button"
                onClick={() => setShowPrivacyModal(false)}
                style={{ background: "none", border: "none", color: "#fff", fontSize: 20, cursor: "pointer" }}
              >
                ✕
              </button>
            </div>
            <div className="al-modal-body">
              <p>
                אייר לייק שירותי מיזוג מכבדת את פרטיות המשתמשים באתר. פרטים הנמסרים בעת פנייה לשירות או בקשת
                הצעת מחיר משמשים למתן מענה ותיאום שירות בלבד. לשאלות בנושא פרטיות: amit@air-like.co.il.
              </p>
            </div>
            <div className="al-modal-footer">
              <button
                type="button"
                onClick={() => setShowPrivacyModal(false)}
                className="al-btn-accent"
                style={{ borderRadius: 10, padding: "8px 20px", fontSize: 14 }}
              >
                סגור
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
