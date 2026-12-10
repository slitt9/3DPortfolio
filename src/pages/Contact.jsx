import { useState } from "react";
import emailjs from "@emailjs/browser";
import Arrow from "../components/Arrow";
const email = "sahillitt@hotmail.com";
const emptyForm = { name: "", email: "", message: "" };
export default function Contact() {
  const [form, setForm] = useState(emptyForm);
  const [state, setState] = useState("idle");
  const [copyState, setCopyState] = useState("");
  const configured = Boolean(
    import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY &&
    import.meta.env.VITE_APP_EMAILJS_SERVICE_ID &&
    import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
  );
  const update = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
    if (state !== "sending") setState("idle");
  };
  async function submit(event) {
    event.preventDefault();
    if (state === "sending") return;
    setState("sending");
    try {
      await emailjs.send(
        import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name.trim(),
          from_email: form.email.trim(),
          reply_to: form.email.trim(),
          message: form.message.trim(),
          to_name: "Sahil",
          to_email: email,
        },
        { publicKey: import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY },
      );
      setForm(emptyForm);
      setState("success");
    } catch {
      setState("error");
    }
  }
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopyState("Email address copied.");
    } catch {
      setCopyState(
        "Could not copy. Select the email address above or open it in your email app.",
      );
    }
  }
  return (
    <div className="page container">
      <header className="page-heading">
        <h1>Let’s get in touch.</h1>
        <p className="page-intro">
          Have a role, a project, or a question in mind? I’d be happy to hear
          from you.
        </p>
      </header>
      <div className="contact-layout">
        <section className="contact-details" aria-label="Contact details">
          <h2>Email me directly</h2>
          <a className="contact-email" href={`mailto:${email}`}>
            {email} <Arrow />
          </a>
          <button className="copy-button" onClick={copyEmail}>
            Copy email address
          </button>
          {copyState && (
            <p role="status" className="form-note">
              {copyState}
            </p>
          )}
          <div className="contact-social">
            <a
              className="text-link"
              href="https://github.com/slitt9"
              target="_blank"
              rel="noreferrer"
            >
              GitHub <Arrow />
            </a>
            <a
              className="text-link"
              href="https://www.linkedin.com/in/sahil-litt"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn <Arrow />
            </a>
          </div>
          <p className="muted">Based in Vancouver, British Columbia.</p>
        </section>
        {configured ? (
          <form className="contact-form" onSubmit={submit}>
            <h2>Or leave a message</h2>
            <label htmlFor="contact-name">Your name</label>
            <input
              id="contact-name"
              name="name"
              autoComplete="name"
              required
              maxLength={100}
              value={form.name}
              onChange={update}
              disabled={state === "sending"}
            />
            <label htmlFor="contact-email">Email address</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={254}
              value={form.email}
              onChange={update}
              disabled={state === "sending"}
            />
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              rows={6}
              required
              maxLength={5000}
              value={form.message}
              onChange={update}
              disabled={state === "sending"}
            />
            <button
              className="button"
              type="submit"
              disabled={state === "sending"}
            >
              {state === "sending" ? "Sending…" : "Send message"}
              <Arrow />
            </button>
            {state === "success" && (
              <p className="form-success" role="status">
                Message sent. Thanks for getting in touch!
              </p>
            )}
            {state === "error" && (
              <p className="form-error" role="alert">
                Your message could not be sent. Your draft is still here—try
                again, or <a href={`mailto:${email}`}>email me directly</a>.
              </p>
            )}
          </form>
        ) : (
          <section className="contact-alternative">
            <h2>A conversation starts here.</h2>
            <p>
              Email is the best way to reach me. Send a little context about
              what you’re working on or the opportunity you have in mind.
            </p>
            <a className="button" href={`mailto:${email}`}>
              Write an email <Arrow />
            </a>
          </section>
        )}
      </div>
    </div>
  );
}
