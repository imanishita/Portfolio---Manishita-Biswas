import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Code2, Send, ArrowRight } from 'lucide-react';
import SectionHeading from './SectionHeading';

/* Brand icons not in lucide — minimal SVG components */
const GithubIcon = (props) => (
  <svg width={props.size || 17} height={props.size || 17} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={props.strokeWidth || 1.5} strokeLinecap="round" strokeLinejoin="round" className={props.className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);
const LinkedinIcon = (props) => (
  <svg width={props.size || 17} height={props.size || 17} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={props.strokeWidth || 1.5} strokeLinecap="round" strokeLinejoin="round" className={props.className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" />
  </svg>
);

const socials = [
  { name: 'Email', value: 'imanishita17@gmail.com', href: 'mailto:imanishita17@gmail.com', icon: Mail },
  { name: 'GitHub', value: 'github.com/imanishita', href: 'https://github.com/imanishita', icon: GithubIcon },
  { name: 'LinkedIn', value: 'linkedin.com/in/imanishita', href: 'https://linkedin.com/in/imanishita', icon: LinkedinIcon },
  { name: 'LeetCode', value: 'leetcode.com/u/imanishita', href: 'https://leetcode.com/u/imanishita', icon: Code2 },
];

export default function Contact() {
  const [form, setForm] = useState({ email: '', message: '' });
  const [focused, setFocused] = useState(null);

  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <SectionHeading label="Transmit" title="Secure" highlight="Communications" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-heading font-semibold text-txtHead mb-3">Open Channel</h3>
              <p className="text-txtSub text-sm leading-relaxed">
                Always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
              </p>
            </div>

            <div className="space-y-4">
              {socials.map((s, i) => {
                const Icon = s.icon;
                return (
                  <motion.a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 group p-3 -mx-3 rounded-xl hover:bg-white/[0.03] transition-all duration-300"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.5 }}
                    data-cursor="pointer"
                  >
                    {/* Glass icon circle */}
                    <div className="w-11 h-11 rounded-full border border-white/10 flex items-center justify-center group-hover:border-golden/40 group-hover:shadow-[0_0_20px_rgba(229,149,0,0.15)] transition-all duration-400 bg-white/[0.02]">
                      <Icon size={17} strokeWidth={1.5} className="text-txtSub group-hover:text-golden transition-colors duration-300" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[10px] font-mono tracking-[0.2em] text-txtMuted uppercase">{s.name}</span>
                      <span className="text-sm text-txtHead/90 group-hover:text-golden transition-colors duration-300 font-light">{s.value}</span>
                    </div>
                    {/* Hover arrow */}
                    <ArrowRight size={14} className="ml-auto text-transparent group-hover:text-golden/50 transition-all duration-300 group-hover:translate-x-1" />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            action="https://formsubmit.co/imanishita17@gmail.com"
            method="POST"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass-panel-strong p-8 md:p-10 relative overflow-hidden group"
          >
            <input type="hidden" name="_subject" value="New Portfolio Contact!" />
            <input type="hidden" name="_captcha" value="false" />

            {/* Cursor-following light effect */}
            <div
              className={`absolute -inset-px rounded-2xl transition-opacity duration-700 pointer-events-none ${
                focused ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                background: 'conic-gradient(from 180deg, rgba(229,149,0,0.1), transparent 60%, rgba(132,0,50,0.08), transparent)',
              }}
            />

            {/* Border shimmer */}
            <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
              <motion.div
                className="absolute -inset-full"
                style={{
                  background: 'conic-gradient(from 0deg, transparent 0%, rgba(229,149,0,0.15) 10%, transparent 20%)',
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              />
            </div>

            <div className="relative z-10 space-y-8">
              {/* Terminal-style header */}
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400/60 animate-pulse" />
                <span className="text-[10px] font-mono tracking-[0.2em] text-txtMuted uppercase">Encrypted Channel Open</span>
              </div>

              {/* Email */}
              <div className="relative">
                <input
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  onFocus={() => setFocused('email')}
                  onBlur={() => setFocused(null)}
                  className="w-full bg-transparent border-b border-white/10 py-4 text-txtHead focus:outline-none focus:border-golden peer transition-all duration-500 font-light placeholder-transparent"
                  placeholder="Email"
                  id="contact-email"
                />
                <label
                  htmlFor="contact-email"
                  className={`absolute left-0 transition-all duration-300 font-mono text-xs uppercase tracking-widest ${
                    form.email || focused === 'email'
                      ? '-top-4 text-[10px] text-golden'
                      : 'top-4 text-white/25'
                  }`}
                >
                  Your Email
                </label>
                {/* Focus glow line */}
                <motion.div
                  className="absolute bottom-0 left-0 h-[1px] bg-golden"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: focused === 'email' ? 1 : 0 }}
                  transition={{ duration: 0.4 }}
                  style={{ transformOrigin: 'left' }}
                />
              </div>

              {/* Message */}
              <div className="relative">
                <textarea
                  name="message"
                  required
                  rows="4"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  onFocus={() => setFocused('msg')}
                  onBlur={() => setFocused(null)}
                  className="w-full bg-transparent border-b border-white/10 py-4 text-txtHead focus:outline-none focus:border-golden peer transition-all duration-500 resize-none font-light placeholder-transparent"
                  placeholder="Message"
                  id="contact-message"
                />
                <label
                  htmlFor="contact-message"
                  className={`absolute left-0 transition-all duration-300 font-mono text-xs uppercase tracking-widest ${
                    form.message || focused === 'msg'
                      ? '-top-4 text-[10px] text-golden'
                      : 'top-4 text-white/25'
                  }`}
                >
                  Transmission
                </label>
                <motion.div
                  className="absolute bottom-0 left-0 h-[1px] bg-golden"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: focused === 'msg' ? 1 : 0 }}
                  transition={{ duration: 0.4 }}
                  style={{ transformOrigin: 'left' }}
                />
              </div>

              <button
                type="submit"
                className="magnetic w-full py-4 rounded-full bg-white/[0.03] border border-white/10 hover:border-golden/40 text-white font-mono text-xs tracking-[0.2em] uppercase flex justify-between items-center px-8 relative overflow-hidden group/btn transition-all duration-500 hover:shadow-[0_0_30px_rgba(229,149,0,0.1)]"
                data-cursor="pointer"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <Send size={14} strokeWidth={1.5} className="group-hover/btn:text-golden transition-colors" />
                  Transmit
                </span>
                <ArrowRight size={16} className="relative z-10 group-hover/btn:translate-x-1 group-hover/btn:text-golden transition-all" />
                <div className="absolute inset-0 bg-gradient-to-r from-golden/5 to-amaranth/5 opacity-0 group-hover/btn:opacity-100 transition-opacity pointer-events-none" />
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
