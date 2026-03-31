import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const projects = [
  {
    id: 1,
    title: "FitNovaAI",
    problem: "Tracking fitness goals and managing diet can be convoluted and fragmented across apps.",
    solution: "A full-stack fitness application that provides comprehensive tracking in one ecosystem.",
    impact: "Provides users with an all-in-one personalized coaching and tracking platform.",
    tech: ["Spring Boot", "Eureka Sever", "Gateway", "Firebase", "Rabbit MQ", "MySQL", "MongoDB", "Gemini API", "React", "Tailwind"],
    demo: "https://github.com/imanishita/FitNovaAI",
    github: "https://github.com/imanishita/FitNovaAI"
  },
  {
    id: 2,
    title: "Raindrop Analysis",
    problem: "Understanding tropical rainfall microphysics requires robust and reliable physical data processing.",
    solution: "Analyzed complex rainfall microphysics datasets using RD-80 disdrometer data.",
    impact: "Delivered key scientific insights into the size distribution of tropical region raindrops.",
    tech: ["Python", "Data Analysis", "Disdrometer Data"],
    demo: "https://github.com/imanishita/Raindrop-Size-Distribution-Analysis-at-a-Tropical-Region",
    github: "https://github.com/imanishita/Raindrop-Size-Distribution-Analysis-at-a-Tropical-Region"
  },
  {
    id: 3,
    title: "Breast Cancer Classification",
    problem: "Accurate tumor classification is critical for medical diagnosis and early patient treatment.",
    solution: "A machine learning project built with Logistic Regression to classify tumors from complex features.",
    impact: "Provides high-accuracy medical diagnosis aiding healthcare professionals.",
    tech: ["Python", "Scikit-learn", "Machine Learning"],
    demo: "https://github.com/imanishita/Breast-Cancer-Prediction",
    github: "https://github.com/imanishita/Breast-Cancer-Prediction"
  },
  {
    id: 4,
    title: "Regret Mail Scheduler",
    problem: "Need for organized mass outreach with an undo window for accidental sends.",
    solution: "An automated queue-based scheduling service to edit or cancel emails within 10 mins.",
    impact: "Achieved reliable delivery with a critical window to fix human mistakes.",
    tech: ["Java", "Spring Boot", "Cron"],
    demo: "https://regret-mail-scheduler-git-main-manishita-biswas-projects.vercel.app/",
    github: "https://github.com/imanishita/Regret-Mail-Scheduler"
  },
  {
    id: 5,
    title: "Banking System",
    problem: "Traditional banking concepts need solid simulation for digital backend architecture testing.",
    solution: "A command-line Java application managing basic banking ops securely.",
    impact: "Streamlines account creation, login, and robust terminal transactions.",
    tech: ["Java", "CLI", "OOP"],
    demo: "https://github.com/imanishita/Banking-System-Using-Java",
    github: "https://github.com/imanishita/Banking-System-Using-Java"
  },
  {
    id: 6,
    title: "Movie Search Page",
    problem: "Navigating huge movie databases is visually unappealing without a dedicated exploration UI.",
    solution: "A frontend project fetching external API data to display movie metrics instantly.",
    impact: "A sleek, responsive search experience giving users correct visual context quickly.",
    tech: ["React", "External API", "CSS"],
    demo: "https://imanishita.github.io/MovieSearchPage/",
    github: "https://github.com/imanishita/MovieSearchPage"
  }
];

export default function Projects() {
  const containerRef = useRef(null);

  return (
    <section className="relative py-32 bg-base overflow-hidden" ref={containerRef}>
      <div className="container mx-auto px-6 max-w-7xl">
        
        <div className="mb-32 text-center md:text-left flex flex-col md:flex-row md:items-end md:justify-between gap-8 z-10 relative">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl lg:text-7xl font-heading text-txtHead tracking-wide break-words inline-block"
          >
            Digital <br/><span className="text-primary italic">Craftsmanship.</span>
          </motion.h2>
          
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="hidden md:flex flex-col items-end gap-2 text-txtSub font-mono text-sm tracking-widest uppercase"
          >
            <span>Explore my Work</span>
            <div className="w-24 h-[1px] bg-primary/30" />
          </motion.div>
        </div>

        <div className="relative w-full pb-[10vh] space-y-12 md:space-y-32">
          {projects.map((project, idx) => {
            // Calculate dynamic top value. Starts at 12vh and cascades down 30px each card.
            const offsetPx = idx * 30;
            const topVal = `calc(12vh + ${offsetPx}px)`;
            // Scaling logic based on scroll index could be applied, but sheer sticky performs perfectly gracefully on mobile.
            return (
              <div
                key={project.id}
                className="w-full sticky"
                style={{ top: topVal, zIndex: 10 + idx }}
              >
                <motion.div 
                  className="w-full flex-col group"
                  initial={{ opacity: 0, scale: 0.95, y: 50 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ margin: "-100px", once: true }}
                  transition={{ duration: 0.7, delay: 0.1 }}
                >
                  {/* 
                    Shadow beneath each card to create depth as they stack over one another 
                  */}
                <div className="w-full md:w-[90%] xl:w-[85%] mx-auto shadow-[0_-20px_50px_rgba(0,0,0,0.6)] rounded-[32px] overflow-hidden">
                  <div className="glass-panel w-full bg-[#0B0B0F]/90 backdrop-blur-2xl border border-white/10 relative overflow-hidden flex flex-col lg:flex-row gap-8 lg:gap-16 p-8 md:p-14 transition-colors duration-500 hover:border-primary/40">
                    
                    {/* Background Massive Numbers Watermark */}
                    <span className="absolute -right-8 -top-16 text-[250px] font-heading font-black opacity-[0.03] text-white select-none pointer-events-none z-0">
                      0{project.id}
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-0" />

                    {/* Left Column: Details */}
                    <div className="relative z-10 flex-1 flex flex-col justify-between">
                      <div className="mb-10">
                        <span className="text-primary font-mono text-lg md:text-xl font-light mb-2 block tracking-widest">
                          Project 0{project.id}
                        </span>
                        <h3 className="text-3xl md:text-5xl font-heading text-txtHead">{project.title}</h3>
                      </div>
                      
                      <div className="space-y-8 mb-10 border-l px-6 border-white/10 group-hover:border-primary/40 transition-colors">
                        <div>
                          <span className="text-txtSub uppercase font-mono text-[10px] md:text-xs tracking-[0.2em] block mb-2">The Problem</span>
                          <p className="text-txtHead/80 leading-relaxed font-light text-sm md:text-base">{project.problem}</p>
                        </div>
                        <div>
                          <span className="text-primary uppercase font-mono text-[10px] md:text-xs tracking-[0.2em] block mb-2">The Solution</span>
                          <p className="text-white leading-relaxed text-sm md:text-base">{project.solution}</p>
                        </div>
                        <div>
                          <span className="text-glow uppercase font-mono text-[10px] md:text-xs tracking-[0.2em] block mb-2">Impact</span>
                          <p className="font-medium leading-relaxed text-sm md:text-base">{project.impact}</p>
                        </div>
                      </div>

                      <div className="flex gap-4 max-w-sm mt-auto">
                        <a href={project.demo} target="_blank" rel="noreferrer" className="magnetic flex-1 py-4 bg-white text-sm font-semibold rounded-full hover:bg-white/90 transition-colors text-center text-black tracking-wide">
                          Live Demo
                        </a>
                        <a href={project.github} target="_blank" rel="noreferrer" className="magnetic flex-1 py-4 border border-white/20 text-white text-sm font-medium rounded-full hover:bg-white/5 hover:border-white/40 transition-colors text-center tracking-wide">
                          Source Code
                        </a>
                      </div>
                    </div>

                    {/* Right Column: Tech Stack & Graphic elements */}
                    <div className="relative z-10 lg:w-[35%] flex flex-col justify-end">
                      <div className="bg-black/50 border border-white/5 rounded-2xl p-6 md:p-8 backdrop-blur-sm relative overflow-hidden group-hover:border-primary/20 transition-colors">
                        <h4 className="text-white/60 font-mono text-xs uppercase tracking-[0.2em] mb-6">Technologies Used</h4>
                        <div className="flex flex-wrap gap-2.5 custom-scrollbar">
                          {project.tech.map(tech => (
                            <span key={tech} className="px-3.5 py-1.5 bg-white-5 border border-white/10 rounded-full text-xs font-mono text-txtSub group-hover:text-white transition-colors duration-300">
                              {tech}
                            </span>
                          ))}
                        </div>
                        
                        {/* Decorative UI element inside tech card */}
                        <div className="absolute right-0 bottom-0 w-32 h-32 bg-primary/20 blur-[60px] pointer-events-none group-hover:bg-glow/20 transition-colors" />
                      </div>
                    </div>

                  </div>
                </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
