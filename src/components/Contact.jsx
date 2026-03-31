import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Globe, Code2 } from 'lucide-react';

const GithubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 8 18v4"></path>
  </svg>
);

const LinkedinIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

export default function Contact() {
  const [form, setForm] = useState({ email: '', message: '' });
  const [focused, setFocused] = useState(null);

  const handleSubmit = (e) => {
    // We let FormSubmit handle the actual redirect and submission natively
    // We just keep track or potentially run pre-submit animations
  };

  const socials = [
    { name: "Email", value: "imanishita17@gmail.com", href: "mailto:imanishita17@gmail.com", icon: <Mail size={18} /> },
    { name: "Phone", value: "+91-9475848984", href: "tel:+919475848984", icon: <Phone size={18} /> },
    { name: "LinkedIn", value: "linkedin.com/in/imanishita", href: "https://www.linkedin.com/in/imanishita/", icon: <LinkedinIcon /> },
    { name: "GitHub", value: "github.com/imanishita", href: "https://github.com/imanishita", icon: <GithubIcon /> },
    { name: "LeetCode", value: "leetcode.com/u/imanishita", href: "https://leetcode.com/u/imanishita/", icon: <Code2 size={18} /> },
  ];

  return (
    <section className="min-h-screen py-32 relative flex items-center justify-center overflow-hidden">
      {/* Background glow and subtle dots */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[100px] opacity-50" />
      </div>

      <div className="container mx-auto px-6 max-w-6xl relative z-10 w-full mb-12">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-primary font-mono text-xs uppercase tracking-[0.3em] font-semibold mb-3 block">Connect</span>
          <h2 className="text-5xl md:text-6xl font-heading text-txtHead mb-6">Let's build<br /><span className="italic font-light">something great.</span></h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24 items-start">

          {/* Social Links Side */}
          <motion.div
            className="flex flex-col justify-center space-y-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <div className="mb-4">
              <h3 className="text-2xl font-heading text-txtHead mb-2">Reach Out</h3>
              <p className="text-txtSub text-sm leading-relaxed">
                I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
              </p>
            </div>

            <div className="space-y-6">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-5 group w-max"
                >
                  <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    {social.icon}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-mono tracking-widest text-txtSub uppercase mb-1">{social.name}</span>
                    <span className="text-txtHead group-hover:text-glow transition-colors font-medium">{social.value}</span>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.form 
            action="https://formsubmit.co/imanishita17@gmail.com"
            method="POST"
            onSubmit={handleSubmit}
            className="glass-panel p-8 md:p-12 relative overflow-hidden group border-white/10"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* FormSubmit Configuration (Optional but recommended) */}
            <input type="hidden" name="_subject" value="New Portfolio Contact Received!" />
            <input type="hidden" name="_captcha" value="false" />

            {/* Subtle maroon glow behind form on focus */}
            <div className={`absolute -inset-1 bg-gradient-to-r from-primary to-glow opacity-0 blur-xl transition-opacity duration-1000 group-hover:opacity-10 pointer-events-none ${focused ? 'opacity-20 hidden md:block' : ''}`} />

            <div className="relative z-10 space-y-8">
              <div className="relative">
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  onFocus={() => setFocused('email')}
                  onBlur={() => setFocused(null)}
                  className="w-full bg-transparent border-b border-white/20 py-4 text-txtHead focus:outline-none focus:border-primary peer transition-colors placeholder-transparent font-light autocomplete-off"
                  placeholder="Email Address"
                />
                <label
                  htmlFor="email"
                  className={`absolute left-0 transition-all font-mono text-xs uppercase tracking-widest ${form.email || focused === 'email' ? '-top-4 text-[10px] text-primary' : 'top-4 text-white/40'}`}
                >
                  Email Address
                </label>
              </div>

              <div className="relative">
                <textarea
                  id="message"
                  name="message"
                  required
                  rows="4"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  onFocus={() => setFocused('msg')}
                  onBlur={() => setFocused(null)}
                  className="w-full bg-transparent border-b border-white/20 py-4 text-txtHead focus:outline-none focus:border-primary peer transition-colors placeholder-transparent resize-none font-light"
                  placeholder="Message"
                />
                <label
                  htmlFor="message"
                  className={`absolute left-0 transition-all font-mono text-xs uppercase tracking-widest ${form.message || focused === 'msg' ? '-top-4 text-[10px] text-primary' : 'top-4 text-white/40'}`}
                >
                  Message
                </label>
              </div>

              <button
                type="submit"
                className="magnetic w-full py-5 rounded-full bg-white/5 border border-white/10 hover:border-primary/50 text-white font-medium tracking-wide flex justify-between items-center px-8 relative overflow-hidden group transition-all duration-300"
              >
                <span className="relative z-10 group-hover:-translate-y-1 transition-transform font-mono uppercase text-xs tracking-[0.2em]">Send Request</span>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="relative z-10 group-hover:translate-x-2 transition-transform opacity-70 group-hover:opacity-100 group-hover:text-primary">
                  <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-glow/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </button>
            </div>
          </motion.form>
        </div>
      </div>

      <div className="absolute bottom-8 text-center w-full">
        <p className="text-xs uppercase font-mono tracking-widest text-white/30">
          Designed with intent.
        </p>
      </div>
    </section>
  );
}
