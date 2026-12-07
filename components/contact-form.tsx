"use client";

import type { FormEvent } from "react";

export default function ContactForm() {
  function openEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "");
    const subject = String(formData.get("subject") ?? "Message from QuadLearn website");
    const message = String(formData.get("message") ?? "");
    const body = `Name: ${name}\n\n${message}`;
    window.location.href = `mailto:quadlearn.academia@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="contact-form" onSubmit={openEmail}>
      <label>
        Your name
        <input autoComplete="name" name="name" required />
      </label>
      <label>
        Subject
        <input name="subject" required />
      </label>
      <label>
        Your message
        <textarea name="message" rows={5} required />
      </label>
      <button className="button" type="submit">
        Open email to QuadLearn <span aria-hidden="true">↗</span>
      </button>
      <p className="form-note">
        Your email app will open with your message addressed to QuadLearn. This
        website does not store or send form submissions.
      </p>
    </form>
  );
}
