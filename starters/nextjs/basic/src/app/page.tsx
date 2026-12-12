"use client";

import React, { useState } from "react";
import "./page.css";

interface ChatMessage {
  sender: "user" | "bot";
  text: string;
}

export default function HomePage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: "bot",
      text: "שלום! אני העוזר הדיגיטלי של אייר לייק שירותי מיזוג. איך אוכל לסייע לך היום בנושא מיזוג, התקנה, תיקון או תיאום הגעה בירושלים והסביבה?",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSendMessage(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || loading) return;

    setMessages((prev) => [...prev, { sender: "user", text: trimmed }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/air-bot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });

      const data = await res.json();
      const replyText =
        typeof data?.reply === "string"
          ? data.reply
          : "ניתן ליצור קשר ישירות בטלפון 072-222-00-22 או במייל amit@air-like.co.il.";

      setMessages((prev) => [...prev, { sender: "bot", text: replyText }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "אירעה תקלה זמנית. ניתן לפנות ישירות בטלפון 072-222-00-22 או במייל amit@air-like.co.il.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div dir="rtl" className="page-shell">
      {/* Header */}
      <header className="site-header">
        <div className="container-box header-inner">
          <div>
            <p className="header-eyebrow">
              טכנאי מיזוג מוסמך | ירושלים והסביבה
            </p>
            <h1 className="header-title">אייר לייק שירותי מיזוג</h1>
          </div>

          <nav className="header-nav">
            <a href="#services">שירותים</a>
            <a href="#why-us">למה אייר לייק</a>
            <a href="#assistant">עוזר דיגיטלי</a>
            <a href="#contact">צור קשר</a>
          </nav>

          <a href="tel:0722220022" className="phone-cta">
            072-222-00-22
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="container-box hero-grid">
          <div className="hero-main">
            <span className="hero-badge">שירות מקצועי, מדויק ואמין</span>
            <h2 className="hero-heading">
              פתרונות מיזוג מתקדמים לבית ולעסק בירושלים והסביבה
            </h2>
            <p className="hero-text">
              התקנות מזגנים, איתור ותיקון תקלות, תחזוקה מונעת וליווי מקצועי
              למערכות מיזוג ביתיות, מולטי אינוורטר ו-VRF — בעבודה מסודרת
              ושקופה מהשיחה הראשונה ועד להפעלה מלאה.
            </p>
            <div className="hero-actions">
              <a href="#assistant" className="btn-primary">
                שליחת פנייה מהירה
              </a>
              <a href="#services" className="btn-secondary">
                פירוט השירותים
              </a>
            </div>
          </div>

          <div className="hero-card">
            <h3>תיאום שירות ואבחון</h3>
            <p>
              זקוקים לבדיקת תקלה, הצעת מחיר להתקנה או ייעוץ לפני רכישת
              מערכת מיזוג? ניתן לפנות ישירות או דרך העוזר הדיגיטלי בעמוד.
            </p>
            <div className="hero-meta">
              <div className="hero-meta-row">
                <span className="meta-label">טלפון ישיר:</span>
                <a href="tel:0722220022" className="meta-phone">
                  072-222-00-22
                </a>
              </div>
              <div className="hero-meta-row">
                <span className="meta-label">אימייל:</span>
                <a href="mailto:amit@air-like.co.il" className="meta-link">
                  amit@air-like.co.il
                </a>
              </div>
              <div className="hero-meta-row">
                <span className="meta-label">אזור פעילות:</span>
                <span className="meta-link">ירושלים והסביבה</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="section-muted">
        <div className="container-box">
          <div className="section-header">
            <p className="section-kicker">השירותים שלנו</p>
            <h2 className="section-title">מענה מלא לכל צרכי המיזוג</h2>
          </div>

          <div className="cards-grid-3">
            <div className="service-card">
              <div className="service-num">01</div>
              <h3>התקנות מזגנים ומערכות מתקדמות</h3>
              <p>
                התקנה נקייה ומדויקת של מזגנים עיליים, מיני מרכזיים, מולטי
                אינוורטר ו-VRF תוך הקפדה על תשתיות, ניקוז תקין ובדיקות לחץ
                וואקום.
              </p>
            </div>

            <div className="service-card">
              <div className="service-num">02</div>
              <h3>איתור ותיקון תקלות</h3>
              <p>
                אבחון יסודי של ירידה בתפוקה, נזילות מים, רעשים חריגים, בעיות
                חשמל ופיקוד או חוסר קרר/חימום, והחזרת המערכת לפעולה תקינה.
              </p>
            </div>

            <div className="service-card">
              <div className="service-num">03</div>
              <h3>תחזוקה, ניקוי וייעוץ מקצועי</h3>
              <p>
                תחזוקה שוטפת לבתים פרטיים, משרדים ועסקים בירושלים והסביבה,
                כולל ייעוץ בהתאמת תפוקה ומיקום אופטימלי לכל חלל.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section id="why-us" className="section-white">
        <div className="container-box cards-grid-3">
          <div className="why-card">
            <h3>הסמכה ומקצועיות</h3>
            <p>
              עבודה לפי תקנים והנחיות מקצועיות עם ניסיון מעשי במערכות מיזוג
              מגוונות.
            </p>
          </div>
          <div className="why-card">
            <h3>שקיפות ואמינות</h3>
            <p>
              הסבר ברור על מהות התקלה או ההתקנה לפני תחילת העבודה, ללא הפתעות
              מיותרות.
            </p>
          </div>
          <div className="why-card">
            <h3>זמינות באזור ירושלים</h3>
            <p>
              מענה מסודר ומהיר לתושבי ירושלים והיישובים הסמוכים.
            </p>
          </div>
        </div>
      </section>

      {/* Digital Assistant Section */}
      <section id="assistant" className="section-muted">
        <div className="assistant-box">
          <div>
            <span className="assistant-kicker">עוזר שירות אינטראקטיבי</span>
            <h2 className="assistant-title">שאל את אייר-בוט</h2>
            <p className="assistant-desc">
              כתוב הודעה קצרה לגבי סוג המיזוג, התקלה או האזור, וקבל פרטי התקשרות
              והכוונה מיידית.
            </p>
          </div>

          <div className="chat-log">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`chat-bubble ${
                  msg.sender === "user" ? "chat-bubble-user" : "chat-bubble-bot"
                }`}
              >
                {msg.text}
              </div>
            ))}
            {loading && <div className="chat-loading">שולח הודעה...</div>}
          </div>

          <form onSubmit={handleSendMessage} className="chat-form">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="למשל: מזגן לא מקרר בירושלים, אשמח לתיאום בדיקה..."
              className="chat-input"
            />
            <button type="submit" disabled={loading} className="btn-primary">
              שלח
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="site-footer">
        <div className="container-box footer-inner">
          <div>
            <p className="footer-brand">אייר לייק שירותי מיזוג</p>
            <p className="footer-sub">ירושלים והסביבה</p>
          </div>
          <div className="footer-contacts">
            <p>
              טלפון:{" "}
              <a href="tel:0722220022" className="footer-phone">
                072-222-00-22
              </a>
            </p>
            <p>
              מייל:{" "}
              <a href="mailto:amit@air-like.co.il" className="footer-mail">
                amit@air-like.co.il
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
