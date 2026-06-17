import { NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(request: Request) {
  try {
    const { name, email, message } = await request.json();

    // Basic validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Please fill in all fields." },
        { status: 400 }
      );
    }

    const resendApiKey = process.env.RESEND_API_KEY;

    // Local Development / Demo Fallback Mode
    if (!resendApiKey) {
      console.log("DEVELOPMENT MOCK EMAIL SENT:");
      console.log(`From: ${name} <${email}>`);
      console.log(`Message: ${message}`);
      
      // Simulate network lag
      await new Promise((resolve) => setTimeout(resolve, 1200));

      return NextResponse.json({
        success: true,
        message: "Message simulation successful! (Set RESEND_API_KEY in production)",
      });
    }

    // Production Resend Email Delivery
    const resend = new Resend(resendApiKey);

    const { data, error } = await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: "parthivaaneesh@gmail.com",
      subject: `Portfolio Inquiry - ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      replyTo: email,
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ success: true, data });
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : "Something went wrong";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
