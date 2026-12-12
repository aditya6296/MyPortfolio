"use client";
import { motion } from "framer-motion";
import { useState, FormEvent } from "react";
import SectionWrapper from "./SectionWrapper";
import SectionHeading from "./SectionHeading";
import {
  FiSend,
  FiMail,
  FiMapPin,
  FiCheckCircle,
  FiAlertCircle,
  FiLoader,
} from "react-icons/fi";
import { FaLinkedin, FaGithub } from "react-icons/fa";

const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "";
const CONTACT_EMAIL = "adittyakumar721@gmail.com";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  // Fallback when the form service is unavailable: hand the message to the
  // visitor's own mail app so it still reaches me.
  const openMailApp = () => {
    const subject = `New message from ${formData.name} via Portfolio`;
    const body = `${formData.message}\n\n— ${formData.name} (${formData.email})`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!WEB3FORMS_KEY) {
      openMailApp();
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          name: formData.name,
          email: formData.email,
          message: formData.message,
          from_name: "Portfolio Contact Form",
          subject: `New message from ${formData.name} via Portfolio`,
        }),
      });

      const data = await res.json();

      if (data.success) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setErrorMessage(data.message || "");
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <SectionWrapper id="contact" className="bg-background-secondary">
      <SectionHeading
        title="Get In Touch"
        subtitle="A role, a project, or a question about anything on this site"
      />

      <div className="grid lg:grid-cols-5 gap-12">
        {/* Contact Info */}
        <motion.div
          className="lg:col-span-2 space-y-8"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-foreground-muted text-lg leading-relaxed">
            The fastest way to reach me is email. If you&apos;d like a walkthrough
            of the HR Portal&apos;s architecture, say so — I&apos;m happy to go
            through it on a call.
          </p>

          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-accent-glow text-accent">
                <FiMail size={20} />
              </div>
              <div>
                <p className="text-sm text-foreground-muted">Email</p>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-foreground font-medium hover:text-accent transition-colors"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-accent-glow text-accent">
                <FiMapPin size={20} />
              </div>
              <div>
                <p className="text-sm text-foreground-muted">Location</p>
                <p className="text-foreground font-medium">India</p>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex gap-3 pt-2">
            <a
              href="https://www.linkedin.com/in/aditya-kumar-26a163255/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl border border-border hover:border-accent/50 text-foreground-muted hover:text-accent transition-all duration-300 hover:-translate-y-0.5"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={20} />
            </a>
            <a
              href="https://github.com/aditya6296"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl border border-border hover:border-accent/50 text-foreground-muted hover:text-accent transition-all duration-300 hover:-translate-y-0.5"
              aria-label="GitHub"
            >
              <FaGithub size={20} />
            </a>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          className="lg:col-span-3"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <form
            onSubmit={handleSubmit}
            className="space-y-5 p-6 sm:p-8 rounded-2xl border border-border bg-background-card"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-foreground mb-2"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Your name"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-background border border-border text-foreground placeholder:text-foreground-muted/50 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/25 transition-all"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-foreground mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="your@email.com"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-background border border-border text-foreground placeholder:text-foreground-muted/50 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/25 transition-all"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-foreground mb-2"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                placeholder="What would you like to talk about?"
                rows={5}
                required
                className="w-full px-4 py-3 rounded-xl bg-background border border-border text-foreground placeholder:text-foreground-muted/50 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/25 transition-all resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={status === "loading"}
              className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-accent hover:bg-accent-light text-white font-medium transition-all duration-300 shadow-lg shadow-accent/25 hover:shadow-accent/40 hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
            >
              {status === "loading" ? (
                <>
                  Sending...
                  <FiLoader size={16} className="animate-spin" />
                </>
              ) : (
                <>
                  Send Message
                  <FiSend
                    size={16}
                    className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </>
              )}
            </button>

            {/* Status Messages */}
            {status === "success" && (
              <motion.div
                className="flex items-center gap-2 text-green-400 text-sm"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <FiCheckCircle />
                Message sent successfully! I&apos;ll get back to you soon.
              </motion.div>
            )}
            {status === "error" && (
              <motion.div
                className="flex items-center gap-2 text-red-400 text-sm"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <FiAlertCircle className="shrink-0" />
                <span>
                  {errorMessage || "Something went wrong."}{" "}
                  <button
                    type="button"
                    onClick={openMailApp}
                    className="underline hover:text-red-300"
                  >
                    Send it by email instead
                  </button>
                </span>
              </motion.div>
            )}
          </form>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
