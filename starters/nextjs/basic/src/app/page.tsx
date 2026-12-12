"use client";

import React, { useState } from "react";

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
    <div dir="rtl" className="min-h-screen bg-white text-[#182026] flex flex-col">
      {/* Header */}
      <header className="bg-[#182026] text-white border-b border-[#0F4C5C]/40 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#E05A1E]">
              טכנאי מיזוג מוסמך | ירושלים והסביבה
            </p>
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">
              אייר לייק שירותי מיזוג
            </h1>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-white/90">
            <a href="#services" className="hover:text-[#E05A1E] transition-colors">
              שירותים
            </a>
            <a href="#why-us" className="hover:text-[#E05A1E] transition-colors">
              למה אייר לייק
            </a>
            <a href="#assistant" className="hover:text-[#E05A1E] transition-colors">
              עוזר דיגיטלי
            </a>
            <a href="#contact" className="hover:text-[#E05A1E] transition-colors">
              צור קשר
            </a>
          </nav>

          <a
            href="tel:0722220022"
            className="bg-[#E05A1E] hover:bg-[#c84d16] text-white text-sm font-bold px-4 py-2.5 rounded-lg transition-colors"
          >
            072-222-00-22
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-[#0F4C5C] text-white py-14 sm:py-20 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-block bg-[#182026] text-[#E05A1E] text-xs font-bold px-3 py-1.5 rounded-full">
              שירות מקצועי, מדויק ואמין
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold leading-tight">
              פתרונות מיזוג מתקדמים לבית ולעסק בירושלים והסביבה
            </h2>
            <p className="text-base sm:text-lg text-white/90 max-w-2xl leading-relaxed">
              התקנות מזגנים, איתור ותיקון תקלות, תחזוקה מונעת וליווי מקצועי
              למערכות מיזוג ביתיות, מולטי אינוורטר ו-VRF — בעבודה מסודרת
              ושקופה מהשיחה הראשונה ועד להפעלה מלאה.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#assistant"
                className="bg-[#E05A1E] hover:bg-[#c84d16] text-white font-bold px-6 py-3 rounded-lg transition-colors"
              >
                שליחת פנייה מהירה
              </a>
              <a
                href="#services"
                className="bg-[#182026] hover:bg-[#182026]/90 text-white font-semibold px-6 py-3 rounded-lg border border-white/20 transition-colors"
              >
                פירוט השירותים
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#182026] rounded-2xl p-6 border border-white/10 space-y-4">
            <h3 className="text-lg font-bold text-white">תיאום שירות ואבחון</h3>
            <p className="text-sm text-white/80 leading-relaxed">
              זקוקים לבדיקת תקלה, הצעת מחיר להתקנה או ייעוץ לפני רכישת
              מערכת מיזוג? ניתן לפנות ישירות או דרך העוזר הדיגיטלי בעמוד.
            </p>
            <div className="space-y-2 text-sm pt-2 border-t border-white/10">
              <div className="flex justify-between">
                <span className="text-white/70">טלפון ישיר:</span>
                <a href="tel:0722220022" className="font-bold text-[#E05A1E]">
                  072-222-00-22
                </a>
              </div>
              <div className="flex justify-between">
                <span className="text-white/70">אימייל:</span>
                <a
                  href="mailto:amit@air-like.co.il"
                  className="font-semibold text-white hover:text-[#E05A1E]"
                >
                  amit@air-like.co.il
                </a>
              </div>
              <div className="flex justify-between">
                <span className="text-white/70">אזור פעילות:</span>
                <span className="font-semibold text-white">ירושלים והסביבה</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 px-4 bg-[#F4F7F8]">
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-sm font-bold text-[#0F4C5C]">השירותים שלנו</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#182026]">
              מענה מלא לכל צרכי המיזוג
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 border border-[#D9E2E6] space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#0F4C5C] text-white font-bold flex items-center justify-center">
                01
              </div>
              <h3 className="text-xl font-bold text-[#182026]">
                התקנות מזגנים ומערכות מתקדמות
              </h3>
              <p className="text-sm text-[#4A5560] leading-relaxed">
                התקנה נקייה ומדויקת של מזגנים עיליים, מיני מרכזיים, מולטי
                אינוורטר ו-VRF תוך הקפדה על תשתיות, ניקוז תקין ובדיקות לחץ
                וואקום.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 border border-[#D9E2E6] space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#0F4C5C] text-white font-bold flex items-center justify-center">
                02
              </div>
              <h3 className="text-xl font-bold text-[#182026]">
                איתור ותיקון תקלות
              </h3>
              <p className="text-sm text-[#4A5560] leading-relaxed">
                אבחון יסודי של ירידה בתפוקה, נזילות מים, רעשים חריגים, בעיות
                חשמל ופיקוד או חוסר קרר/חימום, והחזרת המערכת לפעולה תקינה.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 border border-[#D9E2E6] space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#0F4C5C] text-white font-bold flex items-center justify-center">
                03
              </div>
              <h3 className="text-xl font-bold text-[#182026]">
                תחזוקה, ניקוי וייעוץ מקצועי
              </h3>
              <p className="text-sm text-[#4A5560] leading-relaxed">
                תחזוקה שוטפת לבתים פרטיים, משרדים ועסקים בירושלים והסביבה,
                כולל ייעוץ בהתאמת תפוקה ומיקום אופטימלי לכל חלל.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section id="why-us" className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-xl bg-[#F4F7F8] border border-[#D9E2E6] space-y-2">
            <h3 className="text-lg font-bold text-[#0F4C5C]">הסמכה ומקצועיות</h3>
            <p className="text-sm text-[#4A5560] leading-relaxed">
              עבודה לפי תקנים והנחיות מקצועיות עם ניסיון מעשי במערכות מיזוג
              מגוונות.
            </p>
          </div>
          <div className="p-6 rounded-xl bg-[#F4F7F8] border border-[#D9E2E6] space-y-2">
            <h3 className="text-lg font-bold text-[#0F4C5C]">שקיפות ואמינות</h3>
            <p className="text-sm text-[#4A5560] leading-relaxed">
              הסבר ברור על מהות התקלה או ההתקנה לפני תחילת העבודה, ללא הפתעות
              מיותרות.
            </p>
          </div>
          <div className="p-6 rounded-xl bg-[#F4F7F8] border border-[#D9E2E6] space-y-2">
            <h3 className="text-lg font-bold text-[#0F4C5C]">זמינות באזור ירושלים</h3>
            <p className="text-sm text-[#4A5560] leading-relaxed">
              מענה מסודר ומהיר לתושבי ירושלים והיישובים הסמוכים.
            </p>
          </div>
        </div>
      </section>

      {/* Digital Assistant Section */}
      <section id="assistant" className="py-16 px-4 bg-[#F4F7F8]">
        <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-[#D9E2E6] p-6 sm:p-8 space-y-5">
          <div className="space-y-1">
            <span className="text-xs font-bold text-[#E05A1E]">
              עוזר שירות אינטראקטיבי
            </span>
            <h2 className="text-2xl font-extrabold text-[#182026]">
              שאל את אייר-בוט
            </h2>
            <p className="text-sm text-[#4A5560]">
              כתוב הודעה קצרה לגבי סוג המיזוג, התקלה או האזור, וקבל פרטי התקשרות
              והכוונה מיידית.
            </p>
          </div>

          <div className="space-y-3 max-h-80 overflow-y-auto p-4 rounded-xl bg-[#F4F7F8] border border-[#D9E2E6]">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`p-3.5 rounded-xl text-sm leading-relaxed max-w-[85%] ${
                  msg.sender === "user"
                    ? "bg-[#0F4C5C] text-white mr-auto"
                    : "bg-white text-[#182026] border border-[#D9E2E6] ml-auto"
                }`}
              >
                {msg.text}
              </div>
            ))}
            {loading && (
              <div className="text-xs text-[#4A5560] px-2">שולח הודעה...</div>
            )}
          </div>

          <form onSubmit={handleSendMessage} className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="למשל: מזגן לא מקרר בירושלים, אשמח לתיאום בדיקה..."
              className="flex-1 rounded-lg border border-[#D9E2E6] px-4 py-2.5 text-sm text-[#182026] focus:outline-none focus:border-[#0F4C5C]"
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-[#E05A1E] hover:bg-[#c84d16] disabled:opacity-60 text-white font-bold px-5 py-2.5 rounded-lg text-sm transition-colors"
            >
              שלח
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="mt-auto bg-[#182026] text-white py-10 px-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-sm">
          <div className="space-y-1">
            <p className="font-extrabold text-base">אייר לייק שירותי מיזוג</p>
            <p className="text-white/75">ירושלים והסביבה</p>
          </div>
          <div className="space-y-1 sm:text-left">
            <p>
              טלפון:{" "}
              <a href="tel:0722220022" className="text-[#E05A1E] font-bold">
                072-222-00-22
              </a>
            </p>
            <p>
              מייל:{" "}
              <a
                href="mailto:amit@air-like.co.il"
                className="hover:text-[#E05A1E] transition-colors"
              >
                amit@air-like.co.il
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
