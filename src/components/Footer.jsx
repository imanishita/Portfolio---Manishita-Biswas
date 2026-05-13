export default function Footer() {
  return (
    <footer className="py-12 border-t border-white/5 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-xs font-mono text-txtMuted tracking-wider">
            Designed & built by <span className="text-golden/70">Manishita Biswas</span> © {new Date().getFullYear()}
          </p>

          <div className="flex items-center gap-6">
            {[
              { href: 'https://github.com/imanishita', label: 'GitHub' },
              { href: 'https://linkedin.com/in/imanishita', label: 'LinkedIn' },
              { href: 'https://leetcode.com/u/imanishita', label: 'LeetCode' },
            ].map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="text-xs font-mono text-txtMuted hover:text-golden transition-colors tracking-wider" data-cursor="pointer">
                {link.label}
              </a>
            ))}
          </div>

          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-xs font-mono text-txtMuted hover:text-golden transition-colors tracking-wider flex items-center gap-2" data-cursor="pointer">
            Back to top
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
          </button>
        </div>
      </div>
    </footer>
  );
}
