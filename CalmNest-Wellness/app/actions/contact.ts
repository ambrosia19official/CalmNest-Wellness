"use server";

import { supabase } from "@/lib/supabase";

export type ContactFormData = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

export type ActionResult = {
  success: boolean;
  error?: string;
};

export async function submitContactForm(
  data: ContactFormData
): Promise<ActionResult> {

  // 1. Save to Supabase database
  const { error: dbError } = await supabase
    .from("contact_messages")
    .insert([
      {
        name: data.name,
        email: data.email,
        phone: data.phone || null,
        subject: data.subject,
        message: data.message,
      },
    ]);

  if (dbError) {
    console.error("Supabase insert error:", dbError.message);
    return { success: false, error: "Failed to save your message. Please try again." };
  }

  // 2. Send email notification via Resend (only if API key is configured)
  if (process.env.RESEND_API_KEY) {
    try {
      const { Resend } = await import("resend");
      const resend = new Resend(process.env.RESEND_API_KEY);

      await resend.emails.send({
        from: "CalmNest Wellness <onboarding@resend.dev>",
        to: process.env.RESEND_TO_EMAIL ?? "ambrosia19official@gmail.com",
        subject: `New Contact Message: ${data.subject}`,
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #0d9488;">New Contact Form Submission</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px; font-weight: bold; color: #57534e; width: 120px;">Name</td>
                <td style="padding: 8px; color: #292524;">${data.name}</td>
              </tr>
              <tr style="background: #fafaf9;">
                <td style="padding: 8px; font-weight: bold; color: #57534e;">Email</td>
                <td style="padding: 8px; color: #292524;">${data.email}</td>
              </tr>
              <tr>
                <td style="padding: 8px; font-weight: bold; color: #57534e;">Phone</td>
                <td style="padding: 8px; color: #292524;">${data.phone || "—"}</td>
              </tr>
              <tr style="background: #fafaf9;">
                <td style="padding: 8px; font-weight: bold; color: #57534e;">Subject</td>
                <td style="padding: 8px; color: #292524;">${data.subject}</td>
              </tr>
              <tr>
                <td style="padding: 8px; font-weight: bold; color: #57534e; vertical-align: top;">Message</td>
                <td style="padding: 8px; color: #292524;">${data.message}</td>
              </tr>
            </table>
            <p style="color: #a8a29e; font-size: 12px; margin-top: 24px;">
              Sent from CalmNest Wellness contact form
            </p>
          </div>
        `,
      });
    } catch (emailError) {
      // Email failed but DB save succeeded — log and continue
      console.error("Resend email error:", emailError);
    }
  }

  return { success: true };
}
