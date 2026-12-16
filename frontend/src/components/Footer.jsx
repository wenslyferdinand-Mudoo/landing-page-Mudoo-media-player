import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import axios from "axios";
import { Mail, Send, MessageCircle, Instagram, Music2 } from "lucide-react";
import { useI18n } from "../i18n/LanguageContext";
import { toast } from "sonner";

const LOGO = "https://customer-assets.emergentagent.com/job_7a13c917-e4f1-451b-aedf-539ab9989b20/artifacts/8b1o08ol_logo.png";
// Relative URLs so the form works on:
//   - Emergent preview/dev   → Kubernetes ingress routes /api/* to FastAPI
//   - Vercel production     → /api/* routes to serverless functions (Resend)
const API = "/api";
const CONTACT_EMAIL = "mudooplayer.feedback@gmail.com";
const INSTAGRAM_URL = "https://www.instagram.com/mudooapp";
const WHATSAPP_URL = "https://chat.whatsapp.com/IdYkjCxklq3LoFOREbsl5W";

const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

const Footer = () => {
  const { t, locale } = useI18n();
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // contact form
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});

  const validateContact = () => {
    const errs = {};
    if (form.name.trim().length < 2) errs.name = t("contact.err_name");
    if (!isEmail(form.email.trim())) errs.email = t("contact.err_email");
    if (form.message.trim().length < 5) errs.message = t("contact.err_message");
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const submitNewsletter = async (e) => {
    e.preventDefault();
    if (!isEmail(email)) {
      toast.error(t("newsletter.invalid"));
      return;
    }
    setSubmitting(true);
    try {
      const res = await axios.post(`${API}/newsletter/subscribe`, {
        email: email.trim(),
        locale,
      });
      if (res.data?.message === "already_subscribed") {
        toast.success(t("newsletter.already"));
      } else {
        toast.success(t("newsletter.success"));
      }
      setEmail("");
    } catch (err) {
      console.error("[newsletter]", err?.response?.data || err);
      const code = err?.response?.data?.error;
      if (code === "invalid_email") toast.error(t("newsletter.invalid"));
      else toast.error(t("newsletter.error"));
    } finally {
      setSubmitting(false);
    }
  };

  const submitContact = async (e) => {
    e.preventDefault();
    if (!validateContact()) {
      toast.error(t("contact.error"));
      return;
    }
    setSending(true);
    try {
      await axios.post(`${API}/contact`, {
        name: form.name.trim(),
        email: form.email.trim(),
        message: form.message.trim(),
        locale,
      });
      toast.success(t("contact.success"));
      setForm({ name: "", email: "", message: "" });
      setFieldErrors({});
    } catch (err) {
      console.error("[contact]", err?.response?.data || err);
      const code = err?.response?.data?.error;
      if (code === "invalid_fields") toast.error(t("contact.error"));
      else if (code === "email_service_unavailable") toast.error(t("contact.svc_unavailable"));
      else if (code === "send_failed") toast.error(t("contact.send_failed"));
      else toast.error(t("contact.unknown_error"));
    } finally {
      setSending(false);
    }
  };

  const linkCols = [
    {
      title: t("footer.product"),
      links: [
        { label: t("nav.features"), href: "#features" },
        { label: t("nav.intelligence"), href: "#intelligence" },
        { label: t("nav.experience"), href: "#experience" },
        { label: t("nav.download"), href: "#download" },
      ],
    },
    {
      title: t("footer.company"),
      links: [
        { label: t("footer.about"), to: "/about" },
        { label: t("footer.contact"), href: "#contact" },
        { label: t("footer.faq"), href: "#faq" },
      ],
    },
    {
      title: t("footer.legal"),
      links: [
        { label: t("footer.privacy"), to: "/privacy" },
        { label: t("footer.terms"), to: "/terms" },
      ],
    },
  ];

  return (
    <footer
      data-testid="footer-root"
      className="relative pt-24 md:pt-28 pb-10 border-t border-white/5"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-500/40 to-transparent" />

      {/* Contact + Newsletter */}
      <div id="contact" className="max-w-7xl mx-auto px-6 md:px-10 mb-20 grid lg:grid-cols-2 gap-10">
        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-strong rounded-3xl p-7 md:p-9 relative overflow-hidden"
        >
          <div className="absolute -top-20 -right-20 w-56 h-56 rounded-full bg-purple-500/30 blur-3xl" />
          <h3 className="font-display text-2xl md:text-3xl font-semibold text-white tracking-tight">
            {t("newsletter.heading")}
          </h3>
          <p className="mt-3 text-slate-400 text-sm md:text-base max-w-md">
            {t("newsletter.sub")}
          </p>
          <form
            onSubmit={submitNewsletter}
            noValidate
            className="mt-6 flex flex-col sm:flex-row gap-3"
            data-testid="newsletter-form"
          >
            <div className="relative flex-1">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="email"
                required
                aria-label={t("newsletter.placeholder")}
                autoComplete="email"
                inputMode="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t("newsletter.placeholder")}
                data-testid="newsletter-email-input"
                className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-black/30 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-purple-400/60 transition-all"
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              data-testid="newsletter-submit-btn"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-black font-semibold hover:bg-slate-100 transition-all disabled:opacity-60 shadow-[0_0_30px_-10px_rgba(255,255,255,0.6)]"
            >
              <Send className="w-4 h-4" />
              {submitting ? "…" : t("newsletter.button")}
            </button>
          </form>
        </motion.div>

        {/* Contact */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="glass-strong rounded-3xl p-7 md:p-9 relative overflow-hidden"
        >
          <div className="absolute -top-20 -left-20 w-56 h-56 rounded-full bg-teal-500/30 blur-3xl" />
          <h3 className="font-display text-2xl md:text-3xl font-semibold text-white tracking-tight">
            {t("contact.heading")}
          </h3>
          <p className="mt-3 text-slate-400 text-sm md:text-base">{t("contact.sub")}</p>

          <form
            onSubmit={submitContact}
            noValidate
            className="mt-6 space-y-3"
            data-testid="contact-form"
          >
            <div className="grid sm:grid-cols-2 gap-3">
              <div className="flex flex-col">
                <input
                  type="text"
                  required
                  aria-label={t("contact.name_ph")}
                  autoComplete="name"
                  aria-describedby={fieldErrors.name ? "contact-name-err" : undefined}
                  value={form.name}
                  onChange={(e) => {
                    setForm((f) => ({ ...f, name: e.target.value }));
                    if (fieldErrors.name) setFieldErrors((p) => ({ ...p, name: undefined }));
                  }}
                  placeholder={t("contact.name_ph")}
                  data-testid="contact-name-input"
                  aria-invalid={!!fieldErrors.name}
                  className={`px-4 py-3 rounded-xl bg-black/30 border text-white placeholder-slate-500 focus:outline-none transition-all ${
                    fieldErrors.name
                      ? "border-red-400/60 focus:border-red-400"
                      : "border-white/10 focus:border-teal-400/60"
                  }`}
                />
                {fieldErrors.name && (
                  <span id="contact-name-err" data-testid="contact-name-err" className="mt-1 text-xs text-red-400">
                    {fieldErrors.name}
                  </span>
                )}
              </div>
              <div className="flex flex-col">
                <input
                  type="email"
                  required
                  aria-label={t("contact.email_ph")}
                  autoComplete="email"
                  inputMode="email"
                  aria-describedby={fieldErrors.email ? "contact-email-err" : undefined}
                  value={form.email}
                  onChange={(e) => {
                    setForm((f) => ({ ...f, email: e.target.value }));
                    if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: undefined }));
                  }}
                  placeholder={t("contact.email_ph")}
                  data-testid="contact-email-input"
                  aria-invalid={!!fieldErrors.email}
                  className={`px-4 py-3 rounded-xl bg-black/30 border text-white placeholder-slate-500 focus:outline-none transition-all ${
                    fieldErrors.email
                      ? "border-red-400/60 focus:border-red-400"
                      : "border-white/10 focus:border-teal-400/60"
                  }`}
                />
                {fieldErrors.email && (
                  <span id="contact-email-err" data-testid="contact-email-err" className="mt-1 text-xs text-red-400">
                    {fieldErrors.email}
                  </span>
                )}
              </div>
            </div>
            <div className="flex flex-col">
              <textarea
                required
                rows={4}
                aria-label={t("contact.message_ph")}
                aria-describedby={fieldErrors.message ? "contact-message-err" : undefined}
                value={form.message}
                onChange={(e) => {
                  setForm((f) => ({ ...f, message: e.target.value }));
                  if (fieldErrors.message) setFieldErrors((p) => ({ ...p, message: undefined }));
                }}
                placeholder={t("contact.message_ph")}
                data-testid="contact-message-input"
                aria-invalid={!!fieldErrors.message}
                className={`w-full px-4 py-3 rounded-xl bg-black/30 border text-white placeholder-slate-500 focus:outline-none transition-all resize-none ${
                  fieldErrors.message
                    ? "border-red-400/60 focus:border-red-400"
                    : "border-white/10 focus:border-teal-400/60"
                }`}
              />
              {fieldErrors.message && (
                <span id="contact-message-err" data-testid="contact-message-err" className="mt-1 text-xs text-red-400">
                  {fieldErrors.message}
                </span>
              )}
            </div>
            <button
              type="submit"
              disabled={sending}
              data-testid="contact-submit-btn"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-teal-400 to-purple-500 text-black font-semibold hover:opacity-90 transition-all disabled:opacity-60"
            >
              <Send className="w-4 h-4" />
              {sending ? t("contact.sending") : t("contact.button")}
            </button>
          </form>

          <div className="mt-5 text-xs text-slate-500">
            {t("contact.mail_link")}{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              data-testid="contact-mailto-link"
              className="text-teal-300 hover:text-teal-200 underline underline-offset-2"
            >
              {CONTACT_EMAIL}
            </a>
          </div>
        </motion.div>
      </div>

      {/* Bottom footer */}
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-[1.5fr_1fr_1fr_1fr] gap-10 pb-12">
          <div>
            <a href="#top" className="inline-flex items-center gap-2.5">
              <img src={LOGO} alt="Mudoo" className="w-10 h-10 rounded-lg drop-shadow-[0_0_16px_rgba(167,139,250,0.45)]" />
              <span className="font-display text-2xl font-semibold text-white">Mudoo</span>
            </a>
            <p className="mt-4 text-sm text-slate-400 max-w-sm leading-relaxed">
              {t("footer.tagline")}
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram @mudooapp"
                data-testid="social-instagram"
                className="w-9 h-9 glass rounded-lg flex items-center justify-center text-slate-300 hover:text-white hover:border-white/20 transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Beta Testers"
                data-testid="social-whatsapp"
                className="w-9 h-9 glass rounded-lg flex items-center justify-center text-slate-300 hover:text-white hover:border-white/20 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                aria-label="Email"
                data-testid="social-email"
                className="w-9 h-9 glass rounded-lg flex items-center justify-center text-slate-300 hover:text-white hover:border-white/20 transition-all"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="#download"
                aria-label="Music"
                data-testid="social-music"
                className="w-9 h-9 glass rounded-lg flex items-center justify-center text-slate-300 hover:text-white transition-all"
              >
                <Music2 className="w-4 h-4" />
              </a>
            </div>
          </div>

          {linkCols.map((col, i) => (
            <div key={i}>
              <div className="text-xs uppercase tracking-[0.25em] text-slate-500 font-semibold mb-4">
                {col.title}
              </div>
              <ul className="space-y-2.5">
                {col.links.map((l, k) => (
                  <li key={k}>
                    {l.to ? (
                      <Link
                        to={l.to}
                        data-testid={`footer-link-${l.to.slice(1)}`}
                        className="text-sm text-slate-300 hover:text-white transition-colors"
                      >
                        {l.label}
                      </Link>
                    ) : (
                      <a
                        href={l.href}
                        className="text-sm text-slate-300 hover:text-white transition-colors"
                      >
                        {l.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/5 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} Mudoo. {t("footer.copyright")}
          </p>
          <p className="text-xs text-slate-500">{t("footer.built")}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
