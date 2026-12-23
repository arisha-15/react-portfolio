
import { useState } from "react";
import emailjs from "@emailjs/browser";
import { me } from "../data/content.js";

const SERVICE_ID = "service_cx3qj6r";
const TEMPLATE_ID = "template_6telkcy";
const PUBLIC_KEY = "SyBXgCtDuqFEzJZZW";

const icons = {
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0",
  mail: "M3 5h18v14H3zM3 7l9 6 9-6",
  lines: "M4 7h16M4 12h11M4 17h6",
  chat: "M4 4h16v12H9l-5 4z",
  lock: "M6 11h12v9H6zM9 11V8a3 3 0 0 1 6 0v3",
};

const Icon = ({ n }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d={icons[n]} />
  </svg>
);

const Field = ({ label, icon, children }) => (
  <label>
    {label} <em>*</em>
    <span className="field">
      <Icon n={icon} />
      {children}
    </span>
  </label>
);

export default function Contact() {
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState(null);

  const send = async (e) => {
    e.preventDefault();

    if (loading) return;

    const form = e.currentTarget;
    const formData = new FormData(form);

    const name = formData.get("name").trim();
    const email = formData.get("email").trim();
    const subject = formData.get("subject").trim();
    const message = msg.trim();

    // Check empty and invalid fields
    if (!name || !email || !subject || !message) {
      setNotification({
        type: "error",
        title: "Please check the form",
        text: "A few required fields are missing. Please complete them before sending.",
      });

      const invalidField = [...form.elements].find(
        (field) =>
          field.willValidate &&
          (!field.value.trim() || !field.validity.valid)
      );

      invalidField?.focus();
      return;
    }

    const emailInput = form.elements.email;

    if (!emailInput.validity.valid) {
      setNotification({
        type: "error",
        title: "Invalid email address",
        text: "Please enter a valid email address.",
      });
      emailInput.focus();
      return;
    }

    setLoading(true);
    setNotification({
      type: "loading",
      title: "Sending your message",
      text: "Please wait while your message is being delivered.",
    });

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: name,
          from_email: email,
          reply_to: email,
          subject: subject,
          message: message,
        },
        PUBLIC_KEY
      );

      setNotification({
        type: "success",
        title: "Message sent successfully!",
        text: "Thank you for reaching out. I'll get back to you soon.",
      });

      form.reset();
      setMsg("");
    } catch (error) {
      console.error("EmailJS error:", error);

      setNotification({
        type: "error",
        title: "Message could not be sent",
        text: "Something went wrong. Please try again in a moment.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer id="contact" className="talk">
      {/* Top notification */}
      {notification && (
        <div
          className={`form-notification ${notification.type}`}
          role="status"
          aria-live="polite"
        >
          <span className="notification-icon">
            {notification.type === "success"
              ? "✓"
              : notification.type === "loading"
              ? "↻"
              : "!"}
          </span>

          <div className="notification-content">
            <strong>{notification.title}</strong>
            <p>{notification.text}</p>
          </div>

          <button
            type="button"
            className="notification-close"
            onClick={() => setNotification(null)}
            aria-label="Close notification"
          >
            ×
          </button>
        </div>
      )}

      <div className="wrap talk-grid">
        <div>
          <h2>
            Let’s build something <em>worth using</em>.
          </h2>

          <p>
            Have a project, internship opportunity or just a question?
            Send me a message and I’ll reply by email.
          </p>

          <div className="links">
            <a href={`mailto:${me.email}`}>{me.email}</a>
            {me.linkedin && <a href={me.linkedin}>LinkedIn ↗</a>}
            {me.instagram && <a href={me.instagram}>Instagram ↗</a>}
          </div>

          <div className="note">
            <i><Icon n="mail" /></i>
            <p>
              <b>Open to opportunities</b>
              <br />
              Projects, internships and freelance work.
            </p>
          </div>

          <div className="note">
            <i><Icon n="lock" /></i>
            <p>
              <b>Direct email delivery</b>
              <br />
              Your message is sent directly through this contact form.
            </p>
          </div>
        </div>

        <form onSubmit={send} noValidate>
          <Field label="Your name" icon="user">
            <input
              name="name"
              placeholder="Your name"
              autoComplete="name"
              required
            />
          </Field>

          <Field label="Email address" icon="mail">
            <input
              name="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              required
            />
          </Field>

          <div className="full">
            <Field label="Subject" icon="lines">
              <input
                name="subject"
                placeholder="What's this about?"
                required
              />
            </Field>
          </div>

          <div className="full">
            <Field label="Message" icon="chat">
              <textarea
                name="message"
                placeholder="Tell me about your project..."
                maxLength="1000"
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                required
              />
            </Field>

            <small>{msg.length} / 1000</small>
          </div>

          <button className="send" type="submit" disabled={loading}>
            {loading ? "Sending..." : "Send Message ➤"}
          </button>
        </form>
      </div>
    </footer>
  );
}
