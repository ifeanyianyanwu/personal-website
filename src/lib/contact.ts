"use server";

/**
 * Sends a contact form message to Ifeanyi's inbox through Resend's REST API.
 * The inbox address lives only in server env (`CONTACT_TO`), so it never reaches the page.
 * Spam guard: a hidden `website` field that people leave empty and bots fill in.
 */

export type ContactState = {
  status: "idle" | "sent" | "invalid" | "error";
  errors?: Partial<Record<"name" | "email" | "message", string>>;
  /** Sent back so the form keeps what was typed (React resets the form after each submit). */
  values?: { name: string; email: string; message: string };
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function sendMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const field = (key: string) => String(formData.get(key) ?? "").trim();

  // Bots fill every field. Pretend it worked so they don't retry.
  if (field("website")) return { status: "sent" };

  const name = field("name").replace(/\s+/g, " ");
  const email = field("email");
  const message = field("message");

  const errors: ContactState["errors"] = {};
  if (!name || name.length > 100) errors.name = "Please add your name.";
  if (!EMAIL.test(email) || email.length > 200) errors.email = "Please add an email I can reply to.";
  if (message.length < 10 || message.length > 5000) errors.message = "Please write a message (10 to 5,000 characters).";
  const values = { name, email, message };
  if (Object.keys(errors).length) return { status: "invalid", errors, values };

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  if (!key || !to) {
    console.error("Contact form: RESEND_API_KEY or CONTACT_TO is not set.");
    return { status: "error", values };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || "Website <onboarding@resend.dev>",
        to: [to],
        reply_to: email,
        subject: `Website message from ${name}`,
        text: `${message}\n\n${name} <${email}>`,
      }),
    });
    if (!res.ok) {
      console.error("Contact form: Resend answered", res.status, await res.text());
      return { status: "error", values };
    }
    return { status: "sent" };
  } catch (err) {
    console.error("Contact form: request failed", err);
    return { status: "error", values };
  }
}
