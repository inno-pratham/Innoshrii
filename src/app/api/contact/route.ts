import { NextRequest, NextResponse } from "next/server";
import { sendContactEmails } from "@/lib/mail";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { fullName, email, phone, sector, engagement, overview } = body;

    if (!fullName || !email || !phone || !overview) {
      return NextResponse.json(
        { error: "Full Name, Email, Phone, and System Overview are required." },
        { status: 400 }
      );
    }

    // 1. Dispatch dual transactional emails directly via Nodemailer:
    //    - Notification to support@innoshri.com with inquiry details
    //    - Official branded receipt to the customer
    await sendContactEmails({
      fullName,
      email,
      phone,
      sector,
      engagement,
      overview,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Your inquiry has been successfully delivered to our support & solutions team. A confirmation email has been dispatched.",
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Contact inquiry processing error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to submit inquiry. Please try again or reach out directly to support@innoshri.com." },
      { status: 500 }
    );
  }
}
