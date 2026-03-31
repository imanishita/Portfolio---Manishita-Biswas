import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const timelineProps = [
  { year: "Dec 2025 - Jan 2026", title: "Freelance Backend Developer", desc: "Developed scalable Spring Boot backend services with layered architecture and SOLID principles, building 10+ optimized REST APIs with PostgreSQL, JPA, and Hazelcast caching to improve performance and reduce latency." },
  { year: "Jul 2025", title: "Summer Trainee, Eastern Railway", desc: "Configured interlocking route logic using Invensys Rail software while analyzing communication protocols to enhance system safety, reliability, and validation workflows." },
  { year: "2024", title: "First Java Project", desc: 'Built my foundational logic structures. The "Hello World" that changed everything.' },
  { year: "2023", title: "Physics → Engineering", desc: "Started my journey realizing my passion goes beyond the physical world into the digital." },
];

export default function Journey() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end center"]
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={containerRef} id="journey" className="py-32 relative">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.h2
          className="text-4xl md:text-6xl font-heading text-txtHead mb-24 text-center tracking-wide"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          My Journey
        </motion.h2>

        <div className="relative">
          {/* Vertical Glowing Line — absolute relative to THIS wrapper */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px] bg-white/5 -translate-x-1/2 rounded-full overflow-hidden">
            <motion.div
              className="w-full bg-gradient-to-b from-primary via-glow to-primary shadow-[0_0_15px_rgba(176,58,72,0.8)] rounded-full"
              style={{ height: lineHeight }}
            />
          </div>

          <div className="space-y-24 md:space-y-32">
            {timelineProps.map((item, index) => {
              const isEven = index % 2 === 0;

              const CardContent = ({ className = "" }) => (
                <div className={`glass-panel p-8 ${className}`}>
                  <span className="text-primary font-mono text-sm tracking-widest mb-2 block">{item.year}</span>
                  <h3 className="text-2xl text-txtHead font-heading mb-4">{item.title}</h3>
                  <p className="text-txtSub leading-relaxed">{item.desc}</p>
                </div>
              );

              return (
                <div
                  key={index}
                  // Mobile: block, with node absolute-positioned over the line
                  // Desktop: 3-col grid → [left cards | 40px center col | right cards]
                  // The center of the 40px col = (wrapper_width - 40) / 2 + 20 = wrapper_width / 2
                  // That's exactly where left-1/2 puts the line ✓
                  className="group relative md:grid md:grid-cols-[1fr_40px_1fr] md:items-center"
                >
                  {/* ── LEFT CARD SLOT (desktop, even items only) ── */}
                  <div className="hidden md:flex md:col-start-1 md:justify-end md:pr-8">
                    {isEven && (
                      <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="w-full"
                      >
                        <CardContent />
                      </motion.div>
                    )}
                  </div>

                  {/* ── NODE (center col on desktop / absolute on mobile) ──
                      Mobile:
                        • Container is absolute, left-6 (24px from wrapper left)
                        • No -translate-x-1/2 on container — instead the dot itself
                          gets -translate-x-1/2 so its 16px width centers at 24px,
                          matching the line's 2px center (also ~24px).
                      Desktop:
                        • Container becomes a static grid item in col-start-2 (40px col)
                        • flex justify-center perfectly centers the dot within those 40px,
                          which mathematically = 50% of wrapper = same as the line ✓
                  */}
                  <div
                    className={[
                      // mobile
                      "absolute left-6 top-1/2 -translate-y-1/2 z-10",
                      // desktop overrides
                      "md:static md:col-start-2 md:translate-y-0",
                      "md:flex md:justify-center md:items-center md:h-full",
                    ].join(" ")}
                  >
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ delay: 0.2, type: "spring" }}
                      // -translate-x-1/2 centers the dot on mobile; md:translate-x-0 resets it on desktop (flex handles centering)
                      className="-translate-x-1/2 md:translate-x-0 w-4 h-4 rounded-full bg-base border-2 border-primary shadow-[0_0_10px_rgba(128,0,32,0.5)] group-hover:bg-primary transition-colors duration-300"
                    />
                  </div>

                  {/* ── RIGHT CARD SLOT ──
                      Mobile: all cards go here, with ml-12 to clear the line+node
                      Desktop: odd items only
                  */}
                  <div className="ml-12 md:ml-0 md:col-start-3 md:pl-8">
                    {/* Mobile card (all items) */}
                    <motion.div
                      initial={{ opacity: 0, x: 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className="md:hidden"
                    >
                      <CardContent />
                    </motion.div>

                    {/* Desktop card (odd items only) */}
                    {!isEven && (
                      <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="hidden md:block"
                      >
                        <CardContent />
                      </motion.div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}