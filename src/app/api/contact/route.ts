import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { fullName, email, phone, projectType, projectDescription } = body;

    // Validate required fields
    if (!fullName || !email || !phone || !projectType) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Validate email format
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 }
      );
    }

    // Insert into Supabase
    const supabase = createServerClient();
    const { error: dbError } = await supabase
      .from("contact_submissions")
      .insert({
        client_slug: "cdn-engineering",
        name: fullName,
        email,
        phone,
        message: projectDescription || null,
        source: "website-contact-form",
        status: "new",
        metadata: {
          project_type: projectType,
        },
      });

    if (dbError) {
      console.error("Supabase insert error:", dbError);
      return NextResponse.json(
        { error: "Failed to save submission" },
        { status: 500 }
      );
    }

    // Send notification email via Resend
    if (process.env.RESEND_API_KEY) {
      try {
        await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: process.env.RESEND_FROM_EMAIL || "noreply@sumorai.ai",
            to: process.env.RESEND_TO_EMAIL || "office@cdneng.com",
            subject: `New project inquiry from ${fullName}`,
            html: `
              <h2>New Contact Form Submission</h2>
              <p><strong>Name:</strong> ${fullName}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Phone:</strong> ${phone}</p>
              <p><strong>Project Type:</strong> ${projectType}</p>
              ${projectDescription ? `<p><strong>Description:</strong> ${projectDescription}</p>` : ""}
              <hr />
              <p style="color: #8B95A3; font-size: 13px;">Submitted via cdneng.com</p>
            `,
          }),
        });
      } catch (emailErr) {
        // Log but don't fail the request if email fails
        console.error("Resend email error:", emailErr);
      }
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
