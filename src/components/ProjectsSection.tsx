import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "ERP System",
    description: "Complete enterprise resource planning system for managing orders, inventory, customers, procurement, invoicing and more with real-time dashboards.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "TailwindCSS"],
    color: "hsl(175 80% 50%)",
  },
  {
    title: "Job Recruitment Portal",
    description: "Custom HR recruitment portal with dynamic job listings, automated WhatsApp messaging, Firebase authentication, and responsive design.",
    tech: ["React.js", "Firebase", "ASP.NET", "JavaScript"],
    color: "hsl(280 70% 60%)",
  },
  {
    title: "E-commerce Platforms",
    description: "Multiple Shopify & WordPress e-commerce websites with optimized UI/UX, performance improvements, and seamless shopping experiences.",
    tech: ["Shopify", "WordPress", "CSS", "JavaScript"],
    color: "hsl(45 90% 55%)",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="section-padding relative overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-primary font-body text-sm tracking-[0.3em] uppercase mb-3"
        >
          Portfolio
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-display text-3xl md:text-5xl font-bold text-foreground mb-12"
        >
          Featured Projects
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8 }}
              className="group relative rounded-xl overflow-hidden glow-border bg-card/50"
            >
              {/* Top accent bar */}
              <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, ${project.color}, transparent)` }} />

              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-display text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex gap-2">
                    <a href="https://github.com/YASHTHAKUR2923" target="_blank" rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors">
                      <Github size={16} />
                    </a>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground font-body mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-body px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
