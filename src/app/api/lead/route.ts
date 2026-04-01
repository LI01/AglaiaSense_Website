import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, company, message } = body;

    // Validate required fields
    if (!name || !email) {
      return NextResponse.json(
        { error: "Name and email are required" },
        { status: 400 }
      );
    }

    // Basic email format check
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 }
      );
    }

    // Log the lead (always, even if email send fails)
    console.log("[LEAD]", {
      name,
      email,
      company: company || "",
      message: message || "",
      timestamp: new Date().toISOString(),
      source: request.headers.get("referer") || "direct",
    });

    // TODO: Integrate with Resend/SendGrid to send email notification
    // For now, log only. The lead data is captured in server logs.
    //
    // Example with Resend:
    // const resend = new Resend(process.env.RESEND_API_KEY);
    // await resend.emails.send({
    //   from: 'website@aglaiasense.com',
    //   to: 'sales@aglaiasense.com',
    //   subject: `New Lead: ${name} from ${company || 'N/A'}`,
    //   text: `Name: ${name}\nEmail: ${email}\nCompany: ${company}\nMessage: ${message}`,
    // });

    return NextResponse.json({ success: true });
  } catch {
    console.error("[LEAD ERROR] Failed to process lead submission");
    return NextResponse.json(
      { error: "Failed to process submission" },
      { status: 500 }
    );
  }
}
