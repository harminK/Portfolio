import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  subject: z.string().min(3, { message: "Subject must be at least 3 characters." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    
    // Validate request body
    const result = contactSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: "Validation Error", details: result.error.format() },
        { status: 400 }
      );
    }

    const { name, email, subject, message } = result.data;

    // Log the contact message to terminal for developer tracking (mock SMTP/Resend routing)
    console.log("=========================================");
    console.log("📬 NEW INCOMING CONTACT LEAD:");
    console.log(`👤 Name: ${name}`);
    console.log(`📧 Email: ${email}`);
    console.log(`📝 Subject: ${subject}`);
    console.log(`💬 Message:\n${message}`);
    console.log("=========================================");

    const serviceId = process.env.EMAILJS_SERVICE_ID;
    const templateId = process.env.EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.EMAILJS_PUBLIC_KEY;

    if (serviceId && templateId && publicKey) {
      const emailJSResponse = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          template_params: {
            from_name: name,
            reply_to: email,
            subject: subject,
            message: message,
          },
        }),
      });

      if (!emailJSResponse.ok) {
        const errorText = await emailJSResponse.text();
        console.error("❌ EmailJS API Error response:", errorText);
        return NextResponse.json(
          { error: "Failed to dispatch email via EmailJS API." },
          { status: 502 }
        );
      }
    } else {
      console.warn("⚠️ EmailJS environment variables are not configured. Falling back to local console log tracking.");
    }

    return NextResponse.json(
      { success: true, message: "Thank you! Your message has been sent successfully." },
      { status: 200 }
    );
  } catch (error) {
    console.error("❌ CONTACT API ROUTE ERROR:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
