import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const message = typeof body?.message === "string" ? body.message.trim() : "";

    if (!message) {
      return NextResponse.json(
        { error: "נא להזין הודעה לבירור מול העוזר הדיגיטלי." },
        { status: 400 }
      );
    }

    const reply =
      "תודה שפנית לאייר לייק שירותי מיזוג. ניתן לתאם בדיקה, התקנה או תיקון בירושלים והסביבה בטלפון 072-222-00-22 או במייל amit@air-like.co.il.";

    return NextResponse.json({
      reply,
      brandColors: {
        primary: "#0F4C5C",
        dark: "#182026",
        accent: "#E05A1E",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "אירעה שגיאה בעיבוד הבקשה." },
      { status: 500 }
    );
  }
}
