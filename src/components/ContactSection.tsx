"use client";

import { FormEvent, useState } from "react";
import { Check, Copy, Github, Linkedin, Mail, Send, Twitter, Globe } from "lucide-react";
import { PROFILE_INFO } from "@/data/portfolioData";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sentNote, setSentNote] = useState<string | null>(null);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    const subject = encodeURIComponent(`Portfolio Inquiry from ${senderEmail || "Visitor"}`);
    const body = encodeURIComponent(`From: ${senderEmail || "N/A"}\n\n${message}`);
    window.location.href = `mailto:${PROFILE_INFO.email}?subject=${subject}&body=${body}`;
    setSentNote("Opened your default mail client with the drafted message.");
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-sky-400">
          06 // Uplink &amp; Connect
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
          Connect With Me
        </h2>
        <p className="text-slate-400 text-sm mt-1">
          Open to AI Engineering roles, GenAI / LLM systems architecture, and production collaborations.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 space-y-4">
          <div className="glass-panel rounded-2xl p-6">
            <div className="font-mono text-xs text-slate-400 mb-2">DIRECT EMAIL</div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <a
                href={`mailto:${PROFILE_INFO.email}`}
                className="text-lg sm:text-xl font-semibold text-white hover:text-[#00ff9d] transition-colors inline-flex items-center gap-2"
              >
                <Mail className="w-5 h-5 text-[#00ff9d]" />
                {PROFILE_INFO.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 font-mono text-xs text-slate-200 hover:border-[#00ff9d]/60 cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#00ff9d]" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <a
              href={PROFILE_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel glass-panel-hover rounded-2xl p-5 flex items-center gap-3"
            >
              <Github className="w-5 h-5 text-white" />
              <div>
                <div className="text-sm font-semibold text-white">GitHub</div>
                <div className="font-mono text-xs text-slate-400">@deepakparagi</div>
              </div>
            </a>

            <a
              href={PROFILE_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel glass-panel-hover rounded-2xl p-5 flex items-center gap-3"
            >
              <Linkedin className="w-5 h-5 text-sky-400" />
              <div>
                <div className="text-sm font-semibold text-white">LinkedIn</div>
                <div className="font-mono text-xs text-slate-400">Deepak Paragi</div>
              </div>
            </a>

            <a
              href={PROFILE_INFO.twitterUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel glass-panel-hover rounded-2xl p-5 flex items-center gap-3"
            >
              <Twitter className="w-5 h-5 text-slate-200" />
              <div>
                <div className="text-sm font-semibold text-white">X (Twitter)</div>
                <div className="font-mono text-xs text-slate-400">@Deepak_Paragi</div>
              </div>
            </a>

            <a
              href={PROFILE_INFO.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel glass-panel-hover rounded-2xl p-5 flex items-center gap-3"
            >
              <Globe className="w-5 h-5 text-[#00ff9d]" />
              <div>
                <div className="text-sm font-semibold text-white">Portfolio</div>
                <div className="font-mono text-xs text-slate-400">deepcipher-portfolio</div>
              </div>
            </a>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="lg:col-span-6 glass-panel rounded-2xl p-6 space-y-4"
        >
          <div className="font-mono text-xs text-[#00ff9d]">SEND DIRECT MESSAGE</div>

          <div>
            <label htmlFor="contact-email" className="block font-mono text-xs text-slate-400 mb-1.5">
              Your Email
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={senderEmail}
              onChange={(e) => setSenderEmail(e.target.value)}
              placeholder="recruiter@company.com"
              className="w-full px-4 py-2.5 rounded-xl bg-[#070a12] border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#00ff9d]"
            />
          </div>

          <div>
            <label htmlFor="contact-message" className="block font-mono text-xs text-slate-400 mb-1.5">
              Message
            </label>
            <textarea
              id="contact-message"
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Let's discuss AI systems engineering, RAG pipelines, or full-stack roles..."
              className="w-full px-4 py-2.5 rounded-xl bg-[#070a12] border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#00ff9d]"
            />
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#00ff9d] text-slate-950 font-semibold text-sm hover:bg-[#34ffa8] transition-colors cursor-pointer"
          >
            <Send className="w-4 h-4" />
            Draft Email Dispatch
          </button>

          {sentNote && (
            <p className="font-mono text-xs text-[#00ff9d]">{sentNote}</p>
          )}
        </form>
      </div>
    </section>
  );
}
