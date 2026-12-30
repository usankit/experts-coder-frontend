import { useEffect, useState } from "react";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { api } from "../api";
import { contact, faqs, services, socials } from "../content";
import { Section } from "./Section";
import { SocialLink } from "./Social";

const MAX_DESCRIPTION_WORDS = 1000;
const EMPTY = { full_name: "", email: "", phone: "", service: "", description: "" };

export default function Contact({ preset, onPresetUsed }) {
  const whatsappDigits = (contact.whatsapp || contact.phone).replace(/\D/g, "");

  return (
    <Section
      id="contact"
      nav="Contact"
      kicker="Contact"
      title="Let's talk about your project."
      lead="Tell us what you want to build. We'll help you find the right next step."
    >
      <div className="contact-grid">
        <div className="contact-aside">
          <div className="contact-aside-intro">
            <p className="kicker">Start a conversation</p>
            <h3>Talk with our team.</h3>
            <p>Share your goals and we will help clarify the scope, approach, and next steps.</p>
          </div>
          <a className="contact-line" href={`mailto:${contact.email}`}>
            <span className="contact-icon"><Mail size={18} aria-hidden="true" /></span>
            <span><small>Email</small>{contact.email}</span>
          </a>
          {contact.phone
            ? (
              <a className="contact-line" href={`tel:${contact.phone}`}>
                <span className="contact-icon"><Phone size={18} aria-hidden="true" /></span>
                <span><small>Phone</small>{contact.phone}</span>
              </a>
            )
            : (
              <p className="contact-line">
                <span className="contact-icon"><Phone size={18} aria-hidden="true" /></span>
                <span><small>Phone</small>Available on request</span>
              </p>
            )}
          {whatsappDigits
            ? (
              <a className="contact-line" href={`https://wa.me/${whatsappDigits}`} target="_blank" rel="noreferrer">
                <span className="contact-icon"><MessageCircle size={18} aria-hidden="true" /></span>
                <span><small>WhatsApp</small>Message us</span>
              </a>
            )
            : (
              <p className="contact-line">
                <span className="contact-icon"><MessageCircle size={18} aria-hidden="true" /></span>
                <span><small>WhatsApp</small>Add a number in contact settings</span>
              </p>
            )}
          {contact.location && <p className="where">{contact.location}</p>}
          <div className="socials" aria-label="Social media">
            {socials.map((item) => (
              <SocialLink key={item.name} item={item} />
            ))}
          </div>
          <p className="fine">Your details are only used to respond to your enquiry.</p>
        </div>

        <EnquiryForm preset={preset} onPresetUsed={onPresetUsed} />
      </div>

      <div className="faq">
        <h3>FAQs</h3>
        {faqs.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

export function EnquiryForm({ preset, onPresetUsed, idp = "", title, button = "Send Message" }) {
  const [fields, setFields] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [state, setState] = useState("idle");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    if (!preset) return;
    setFields((current) => ({ ...current, service: preset }));
    setErrors((current) => ({ ...current, service: undefined }));
    onPresetUsed?.();
  }, [preset, onPresetUsed]);

  function update(event) {
    const { name, value } = event.target;
    setFields((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  }

  async function submit(event) {
    event.preventDefault();
    const next = validate(fields);
    setErrors(next);
    if (Object.keys(next).length) {
      setState("error");
      setMsg("Please correct the highlighted fields.");
      return;
    }

    setState("busy");
    setMsg("");
    try {
      await api("/api/contact", {
        full_name: fields.full_name.trim(),
        email: fields.email.trim(),
        phone: fields.phone.trim(),
        service: fields.service,
        description: fields.description.trim(),
        website: event.target.website.value,
      });
      setFields(EMPTY);
      event.target.reset();
      setState("done");
    } catch (error) {
      setMsg(error.message);
      setState("error");
    }
  }

  return (
        <form className="glow form" id={`${idp}contact-form`} noValidate onSubmit={submit}>
          {title && <h2 className="form-title">{title}</h2>}
          <div className="form-grid">
            <Field idp={idp} label="Name" name="full_name" value={fields.full_name} error={errors.full_name} onChange={update} autoComplete="name" maxLength={80} required />
            <Field idp={idp} label="Email" name="email" type="email" value={fields.email} error={errors.email} onChange={update} autoComplete="email" required />
            <Field idp={idp} label="Phone" name="phone" type="tel" value={fields.phone} error={errors.phone} onChange={update} autoComplete="tel" maxLength={40} />
            <label className={errors.service ? "invalid" : undefined}>
              <span>Service</span>
              <select id={`${idp}service`} name="service" value={fields.service} onChange={update} aria-invalid={!!errors.service} required>
                <option value="">Select a service</option>
                {services.map((service) => <option key={service.title} value={service.title}>{service.title}</option>)}
              </select>
              {errors.service && <small id={`${idp}err-service`}>{errors.service}</small>}
            </label>
          </div>
          <label className={errors.description ? "invalid" : undefined}>
            <span>Project Details</span>
            <textarea
              name="description"
              value={fields.description}
              onChange={update}
              rows={5}
              aria-invalid={!!errors.description}
              aria-describedby={`${idp}description-count${errors.description ? ` ${idp}err-description` : ""}`}
            />
            <small id={`${idp}description-count`} aria-live="polite">
              {countWords(fields.description)} / {MAX_DESCRIPTION_WORDS} words
            </small>
            {errors.description && <small id={`${idp}err-description`}>{errors.description}</small>}
          </label>
          <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <button className="btn btn-primary" type="submit" disabled={state === "busy"}>
            {state === "busy" ? "Sending..." : button}
          </button>
          {state === "done" && (
            <p role="status" className="ok">Thank you for contacting Experts Coder. Your enquiry has been received.</p>
          )}
          {state === "error" && <p role="alert" className="err">{msg}</p>}
        </form>
  );
}

function Field({ idp = "", label, name, error, required, ...props }) {
  return (
    <label className={error ? "invalid" : undefined}>
      <span>{label}{required ? <abbr title="required"> *</abbr> : null}</span>
      <input name={name} aria-invalid={!!error} aria-describedby={error ? `${idp}err-${name}` : undefined} required={required} {...props} />
      {error && <small id={`${idp}err-${name}`}>{error}</small>}
    </label>
  );
}

function validate(fields) {
  const errors = {};
  const name = fields.full_name.trim();
  if (!name || name.length > 80) errors.full_name = "Enter your name, up to 80 characters.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) errors.email = "Enter a valid email address.";
  const phone = fields.phone.trim();
  if (phone && !/^[+0-9()\-\s]{7,40}$/.test(phone)) errors.phone = "Enter a valid phone number, or leave this blank.";
  if (!services.some((service) => service.title === fields.service)) errors.service = "Choose a service.";
  if (countWords(fields.description) > MAX_DESCRIPTION_WORDS) {
    errors.description = `Project details must be ${MAX_DESCRIPTION_WORDS} words or fewer.`;
  }
  return errors;
}

function countWords(value) {
  return value.trim() ? value.trim().split(/\s+/).length : 0;
}

