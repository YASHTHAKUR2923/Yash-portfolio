import { motion } from "framer-motion";
import { MapPin, Phone, GraduationCap } from "lucide-react";

const AboutSection = () => {
  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section id="about" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-radial-glow opacity-50 pointer-events-none" />

      <motion.div
        className="max-w-5xl mx-auto relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.p variants={itemVariants} className="text-primary font-body text-sm tracking-[0.3em] uppercase mb-3">
          About Me
        </motion.p>
        <motion.h2 variants={itemVariants} className="font-display text-3xl md:text-5xl font-bold text-foreground mb-8">
          Who I Am
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div variants={itemVariants}>
            <p className="text-muted-foreground font-body leading-relaxed text-base md:text-lg mb-6">
              I'm a passionate and dedicated web developer who loves creating clean, responsive, and meaningful digital experiences. 
              I believe in learning every day, improving with every project, and staying humble throughout the journey.
            </p>
            <p className="text-muted-foreground font-body leading-relaxed text-base md:text-lg">
              Currently pursuing B.Sc. in Computer Science at DY Patil University, Pune — I blend academic knowledge with 
              real-world experience building ERP systems, recruitment portals, and e-commerce platforms.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-4">
            {[
              { icon: MapPin, label: "Location", value: "Pune, Maharashtra" },
              { icon: Phone, label: "Phone", value: "+91 8979584279" },
              { icon: GraduationCap, label: "Education", value: "B.Sc. Computer Science – DY Patil University" },
            ].map((item) => (
              <motion.div
                key={item.label}
                whileHover={{ x: 5 }}
                className="flex items-start gap-4 p-4 rounded-lg glow-border bg-card/50"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <item.icon size={18} className="text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-body">{item.label}</p>
                  <p className="text-foreground font-body font-medium">{item.value}</p>
                </div>
              </motion.div>
            ))}

            <motion.a
              href="https://www.coursera.org/account/accomplishments/verify/3TXLEMXV8QZF"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ x: 5 }}
              className="flex items-start gap-4 p-4 rounded-lg glow-border bg-card/50 group cursor-pointer block"
            >
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                <GraduationCap size={18} className="text-accent" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-body">Certification</p>
                <p className="text-foreground font-body font-medium group-hover:text-primary transition-colors">
                  Project Management – Microsoft
                </p>
              </div>
            </motion.a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default AboutSection;
