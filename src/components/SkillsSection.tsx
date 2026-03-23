import { motion } from "framer-motion";

const skills = [
  { name: "React.js", level: 90 },
  { name: "JavaScript", level: 88 },
  { name: "HTML/CSS", level: 95 },
  { name: "Node.js", level: 80 },
  { name: "MongoDB", level: 78 },
  { name: "PostgreSQL", level: 75 },
  { name: "SQL", level: 80 },
  { name: "C / C++", level: 70 },
  { name: "ASP.NET", level: 65 },
  { name: "TailwindCSS", level: 90 },
  { name: "WordPress", level: 75 },
  { name: "Shopify", level: 70 },
  { name: "Figma", level: 72 },
  { name: "Firebase", level: 70 },
  { name: "Express.js", level: 78 },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="section-padding relative overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-primary font-body text-sm tracking-[0.3em] uppercase mb-3"
        >
          Tech Stack
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-display text-3xl md:text-5xl font-bold text-foreground mb-12"
        >
          Skills & Tools
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ scale: 1.03, y: -3 }}
              className="p-4 rounded-lg glow-border bg-card/50 group cursor-default"
            >
              <div className="flex justify-between items-center mb-2">
                <span className="font-body text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                  {skill.name}
                </span>
                <span className="text-xs text-muted-foreground font-body">{skill.level}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.05, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full"
                  style={{
                    background: "linear-gradient(90deg, hsl(175 80% 50%), hsl(280 70% 60%))",
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
