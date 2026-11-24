import { NextRequest, NextResponse } from "next/server";
import { sendCareerApplicationEmails } from "@/lib/mail";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      jobId,
      jobTitle = "General Position",
      fullName,
      firstName,
      lastName,
      email,
      phone,
      linkedin = "",
      portfolio = "",
      experienceYears = "",
      resumeFileName = "",
      resumeData = "",
      coverNote = "",
    } = body;

    const candidateName =
      fullName ||
      (firstName && lastName ? `${firstName} ${lastName}` : firstName || "Candidate");

    if (!candidateName || !email || !phone) {
      return NextResponse.json(
        { error: "Candidate Name, Email, and Phone Number are required." },
        { status: 400 }
      );
    }

    // Dispatch dual emails directly via Nodemailer:
    // - Dispatch candidate application package to careers@innoshri.com
    // - Dispatch branded receipt to the candidate
    await sendCareerApplicationEmails({
      jobTitle: jobTitle || "General Application",
      fullName: candidateName,
      email,
      phone,
      linkedin,
      portfolio,
      resumeFileName,
      resumeData,
      whyFit: coverNote,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Application submitted successfully. A confirmation receipt has been dispatched to your email.",
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Career application error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to submit application. Please try again or email careers@innoshri.com directly." },
      { status: 500 }
    );
  }
}
