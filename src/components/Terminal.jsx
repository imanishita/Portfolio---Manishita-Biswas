import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';

const commands = {
  help: `Available commands:\n  help, about, skills, projects, resume,\n  contact, github, linkedin, coffee, clear`,
  about: `Hi! I'm Manishita Biswas 👋\nBackend Engineer & ML Explorer\nBuilding scalable systems and intelligent applications.`,
  skills: `Languages: Java, Python, JavaScript, TypeScript\nBackend: Spring Boot, REST APIs, Microservices\nFrontend: React, Tailwind CSS, Framer Motion\nDatabases: PostgreSQL, MySQL, MongoDB, Redis\nDevOps: Docker, AWS, Git, RabbitMQ, Kafka`,
  projects: `[01] FitNovaAI — AI Fitness Platform\n[02] Raindrop Analysis — Rainfall Microphysics\n[03] Zoorvyn — Financial Dashboard\n[04] Cancer Classifier — ML Classification\n[05] Banking System — Terminal Banking`,
  resume: '📄 Resume: https://drive.google.com/file/d/1SCZgkKF43Kg4xbnwrFDwJxvjZj6uuviq/view?usp=drivesdk',
  contact: `Email: imanishita17@gmail.com\nLinkedIn: linkedin.com/in/imanishita\nGitHub: github.com/imanishita\nLeetCode: leetcode.com/u/imanishita`,
  github: '🔗 https://github.com/imanishita',
  linkedin: '🔗 https://linkedin.com/in/imanishita',
  coffee: '☕ Current fuel level: dangerously low. Send coffee immediately.',
};

export default function TerminalUI() {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([{ cmd: 'whoami', output: 'MAANISHITA BISWAS — Backend Engineer & ML Explorer' }]);
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const inputRef = useRef(null);
  const bottomRef = useRef(null);
  const dir = '~/portfolio';

  const handleKey = useCallback((e) => {
    if (e.key === 'ArrowUp') { e.preventDefault(); if (cmdHistory.length) { const ni = historyIdx < cmdHistory.length - 1 ? historyIdx + 1 : historyIdx; setHistoryIdx(ni); setInput(cmdHistory[cmdHistory.length - 1 - ni] || ''); } return; }
    if (e.key === 'ArrowDown') { e.preventDefault(); if (historyIdx > 0) { const ni = historyIdx - 1; setHistoryIdx(ni); setInput(cmdHistory[cmdHistory.length - 1 - ni] || ''); } else { setHistoryIdx(-1); setInput(''); } return; }
    if (e.key === 'Tab') { e.preventDefault(); const m = Object.keys(commands).find(c => c.startsWith(input.toLowerCase())); if (m) setInput(m); return; }
    if (e.key !== 'Enter') return;
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === 'clear') { setHistory([]); setInput(''); setCmdHistory(p => [...p, cmd]); setHistoryIdx(-1); return; }
    const output = commands[cmd] || `Command not found: '${cmd}'. Type 'help'.`;
    setHistory(p => [...p, { cmd: input.trim(), output }]);
    setCmdHistory(p => [...p, cmd]);
    setHistoryIdx(-1);
    setInput('');
  }, [input, cmdHistory, historyIdx]);

  useEffect(() => { if (history.length > 1) bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, [history]);

  return (
    <section id="terminal" className="py-32 relative">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div className="rounded-2xl overflow-hidden border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.5)]" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.8 }}>
          {/* Header */}
          <div className="bg-[#0a1628] border-b border-white/10 flex items-center px-5 py-3.5">
            <div className="flex gap-2 mr-4"><div className="w-3 h-3 rounded-full bg-red-500/80" /><div className="w-3 h-3 rounded-full bg-yellow-500/80" /><div className="w-3 h-3 rounded-full bg-emerald-500/80" /></div>
            <div className="text-white/40 text-xs font-mono uppercase tracking-[0.2em] mx-auto text-center">manishita@portfolio — bash</div>
          </div>
          {/* Body */}
          <div className="bg-[#030712]/90 backdrop-blur-md p-6 h-[420px] overflow-y-auto font-mono text-sm custom-scrollbar" onClick={() => inputRef.current?.focus()}>
            <div className="mb-6 opacity-60"><p className="text-emerald-400 mb-1">ManishitaOS v2.0.0</p><p className="text-white/30">Type 'help' to see available commands.</p></div>
            {history.map((r, i) => (
              <div key={i} className="mb-4">
                <div className="flex text-white mb-1"><span className="text-emerald-400 mr-2">➜</span><span className="text-golden/70">{dir}</span><span className="text-white/30 mx-2">$</span><span className="text-white/90">{r.cmd}</span></div>
                {r.output && <div className="text-txtSub mt-1 whitespace-pre-wrap leading-relaxed pl-4 border-l border-white/5"><TypewriterText text={r.output} /></div>}
              </div>
            ))}
            <div className="flex items-center text-white mt-4"><span className="text-emerald-400 mr-2">➜</span><span className="text-golden/70">{dir}</span><span className="text-white/30 mx-2">$</span>
              <input ref={inputRef} type="text" value={input} onChange={e => setInput(e.target.value)} onKeyDown={handleKey} className="flex-1 bg-transparent border-none outline-none text-white/90 font-mono focus:ring-0 caret-emerald-400" spellCheck="false" autoComplete="off" aria-label="Terminal input" />
            </div>
            <div ref={bottomRef} className="h-4" />
          </div>
        </motion.div>
        <p className="text-center text-xs text-txtMuted font-mono mt-4 tracking-wider">Try: help, about, skills, projects, coffee</p>
      </div>
    </section>
  );
}

function TypewriterText({ text }) {
  const [displayed, setDisplayed] = useState('');
  useEffect(() => { let i = 0; setDisplayed(''); const t = setInterval(() => { if (i < text.length) { setDisplayed(p => p + text.charAt(i)); i++; } else clearInterval(t); }, 8); return () => clearInterval(t); }, [text]);
  return <span>{displayed}</span>;
}
