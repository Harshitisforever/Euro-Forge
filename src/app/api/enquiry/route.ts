import { NextResponse } from "next/server";
import { enquirySchema } from "@/lib/enquiry";

type ResendEmail = {
  from: string;
  to: string[];
  subject: string;
  text: string;
  reply_to?: string;
};

async function sendEmail(apiKey: string, email: ResendEmail) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify(email),
  });
  if (!response.ok) {
    throw new Error(`Resend returned HTTP ${response.status}.`);
  }
}

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return NextResponse.json({ message: "Requests must use JSON." }, { status: 415 });
  }
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 16_384) {
    return NextResponse.json({ message: "The enquiry is too large." }, { status: 413 });
  }
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid request body." }, { status: 400 });
  }
  const parsed = enquirySchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ message: "Please check the required fields and try again." }, { status: 400 });
  }
  if (parsed.data.website) {
    return NextResponse.json({ message: "The enquiry could not be accepted." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_RECEIVER;
  const from = process.env.ENQUIRY_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    return NextResponse.json({
      message: "Enquiry email delivery is not configured yet. Please contact Euro Forge directly by phone or email.",
    }, { status: 503 });
  }

  const enquiry = parsed.data;
  const lines = [
    `Name: ${enquiry.name}`,
    `Company: ${enquiry.company || "Not provided"}`,
    `Email: ${enquiry.email}`,
    `Phone: ${enquiry.phone}`,
    `Country: ${enquiry.country}`,
    `Product / family: ${enquiry.product || "Not provided"}`,
    `Quantity: ${enquiry.quantity || "Not provided"}`,
    `Dimensions / application: ${enquiry.dimensions || "Not provided"}`,
    `Finish: ${enquiry.finish || "Not provided"}`,
    `Target market: ${enquiry.targetMarket || "Not provided"}`,
    "",
    "Message:",
    enquiry.message,
  ];

  try {
    await sendEmail(apiKey, {
      from,
      to: [to],
      reply_to: enquiry.email,
      subject: "New Euro Forge website enquiry",
      text: lines.join("\n"),
    });
  } catch (error) {
    console.error("Could not deliver the website enquiry.", error instanceof Error ? error.message : "Unknown email delivery error.");
    return NextResponse.json({ message: "The email service could not deliver your enquiry. Please try again or contact us directly." }, { status: 502 });
  }

  try {
    await sendEmail(apiKey, {
      from,
      to: [enquiry.email],
      reply_to: to,
      subject: "We received your enquiry — Euro Forge",
      text: [
        `Hello ${enquiry.name},`,
        "",
        "Thank you for contacting Euro Forge. We have received your enquiry and our team will get back to you shortly.",
        "",
        "Regards,",
        "Euro Forge",
      ].join("\n"),
    });
  } catch (error) {
    console.error("Could not send the enquiry acknowledgement.", error instanceof Error ? error.message : "Unknown email delivery error.");
    return NextResponse.json({
      message: "Your enquiry has been sent to Euro Forge, but we could not send a confirmation email. Our team will be in touch.",
    });
  }

  return NextResponse.json({ message: "Thank you for contacting Euro Forge. Our team will get back to you shortly." });
}
