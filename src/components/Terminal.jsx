import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function TerminalUI() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([
    { cmd: "whoami", output: "M@ANISHITA BISWAS - Full Stack Developer" }
  ]);
  const [currentDir, setCurrentDir] = useState("~/portfolio");

  const handleCommand = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      const cmd = input.trim().toLowerCase();
      let output = "";

      if (cmd === "whoami") {
        output = "M@ANISHITA BISWAS - Full Stack Developer. I build highly scalable distributed systems.";
      } else if (cmd === "skills") {
        output = "Java | Spring Boot | React | Python | PostgreSQL | MySQL | MongoDB | Docker";
      } else if (cmd === "hire --status") {
        output = "Available. Email me at imanishita17@gmail.com ";
      } else if (cmd === "clear") {
        setHistory([]);
        setInput("");
        return;
      } else if (cmd === "help") {
        output = "Available commands: whoami, skills, hire --status, clear, help";
      } else if (cmd !== "") {
        output = `Command not found: ${cmd}. Type 'help' for available commands.`;
      }

      if (cmd !== "") {
        setHistory((prev) => [...prev, { cmd, output }]);
      }
      setInput("");
    }
  };

  useEffect(() => {
    // Only scroll if the user has actually interacted with the terminal (history > 1)
    if (history.length > 1) {
      const el = document.getElementById("terminal-bottom");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [history]);

  return (
    <section className="py-24 relative overflow-hidden flex flex-col items-center min-h-[60vh] justify-center bg-transparent">
      <div className="container mx-auto px-6 max-w-4xl relative z-10 w-full flex justify-center">

        <motion.div
          className="w-full max-w-3xl glass-card border border-white/10 rounded-xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
        >
          {/* Terminal Header */}
          <div className="bg-sec border-b border-white/10 flex items-center px-4 py-3">
            <div className="flex gap-2 mr-4">
              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
            </div>
            <div className="text-white/50 text-xs font-mono uppercase tracking-widest mx-auto flex-1 text-center -ml-8">
              Interactive Terminal
            </div>
          </div>

          {/* Terminal Body */}
          <div className="bg-black/40 backdrop-blur-md p-6 h-[400px] overflow-y-auto font-mono text-sm shadow-inner" id="terminal-body">
            <div className="mb-6 opacity-70">
              <p className="text-primary mb-1">Welcome to ManishitaOS (v1.0.0)</p>
              <p className="text-white/40">Type 'help' to see a list of available commands.</p>
            </div>

            {history.map((record, i) => (
              <div key={i} className="mb-4">
                <div className="flex text-white font-medium mb-1">
                  <span className="text-primary mr-2">➜</span>
                  <span className="text-accent">{currentDir}</span>
                  <span className="text-white/50 mx-2">$</span>
                  <span className="text-white/90">{record.cmd}</span>
                </div>
                {record.output && (
                  <div className="text-[#A1A1AA] mt-1 break-words">
                    <TypewriterText text={record.output} delay={0} />
                  </div>
                )}
              </div>
            ))}

            <div className="flex items-center text-white mt-4 relative">
              <span className="text-primary mr-2">➜</span>
              <span className="text-accent">{currentDir}</span>
              <span className="text-white/50 mx-2">$</span>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleCommand}
                className="flex-1 bg-transparent border-none outline-none text-white/90 font-mono focus:ring-0 ml-1"
                spellCheck="false"
                autoComplete="off"
              />
              <span className="absolute left-[calc(10ch+28px+(12px*input.length))] w-2 h-4 bg-primary/60 animate-[pulse_1s_infinite]" style={{ left: `calc(${currentDir.length}ch + 36px + ${input.length}ch)` }}></span>
            </div>
            <div id="terminal-bottom" className="h-4"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function TypewriterText({ text, delay }) {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    let i = 0;
    setDisplayedText("");

    // Quick typing effect
    const timer = setInterval(() => {
      if (i < text.length) {
        setDisplayedText((prev) => prev + text.charAt(i));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 15); // very fast typing
    return () => clearInterval(timer);
  }, [text]);

  return <span>{displayedText}</span>;
}
