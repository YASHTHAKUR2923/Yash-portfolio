import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    company: "Marque Impex Pvt. Ltd.",
    role: "Full Stack Developer",
    period: "October 2024 – Present",
    projects: [
      {
        name: "ERP System",
        tech: "React.js, Node.js, Express.js, MongoDB, Material-UI, TailwindCSS",
        points: [
          "Built a complete ERP system for orders, inventory, and customer data",
          "Designed dashboard with real-time data visualizations",
          "Implemented role-based authentication",
          "Optimized database performance and query speeds",
        ],
      },
      {
        name: "Job Recruitment Portal",
        tech: "HTML, CSS, JavaScript, React.js, Firebase, ASP.NET",
        points: [
          "Developed a custom recruitment portal for HR workflow",
          "Dynamic job listing system for posting & managing openings",
          "Automated WhatsApp messaging for confirmations",
          "Firebase login for secure authentication",
        ],
      },
    ],
  },
  {
    company: "Mopwna Cling",
    role: "Web Developer",
    period: "March 2025 – May 2025",
    projects: [
      {
        name: "E-commerce Platforms",
        tech: "Shopify, WordPress",
        points: [
          "Developed and managed Shopify & WordPress e-commerce websites",
          "Improved UI/UX and overall performance",
        ],
      },
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="section-padding relative overflow-hidden">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-10"
        style={{ background: "radial-gradient(circle, hsl(280 70% 60% / 0.4), transparent)" }} />

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-primary font-body text-sm tracking-[0.3em] uppercase mb-3"
        >
          Career
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-display text-3xl md:text-5xl font-bold text-foreground mb-12"
        >
          Experience
        </motion.h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-6 top-0 bottom-0 w-px bg-border" />

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative pl-12 md:pl-16"
              >
                {/* Timeline dot */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 + 0.3, type: "spring", stiffness: 200 }}
                  className="absolute left-1.5 md:left-3.5 top-1 w-5 h-5 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center"
                >
                  <div className="w-2 h-2 rounded-full bg-primary" />
                </motion.div>

                <div className="flex items-center gap-3 mb-1">
                  <Briefcase size={16} className="text-primary" />
                  <h3 className="font-display text-xl font-bold text-foreground">{exp.company}</h3>
                </div>
                <p className="text-primary font-body text-sm mb-1">{exp.role}</p>
                <p className="text-muted-foreground font-body text-xs mb-4">{exp.period}</p>

                <div className="space-y-4">
                  {exp.projects.map((proj) => (
                    <motion.div
                      key={proj.name}
                      whileHover={{ x: 5 }}
                      className="p-4 rounded-lg glow-border bg-card/50"
                    >
                      <h4 className="font-display text-base font-semibold text-foreground mb-1">{proj.name}</h4>
                      <p className="text-xs text-primary/70 font-body mb-3">{proj.tech}</p>
                      <ul className="space-y-1.5">
                        {proj.points.map((point, pi) => (
                          <li key={pi} className="text-sm text-muted-foreground font-body flex items-start gap-2">
                            <span className="text-primary mt-1.5 flex-shrink-0">▹</span>
                            {point}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
