import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Github, Linkedin, ArrowUpRight } from "lucide-react";

const ContactSection = () => {
  const links = [
    { icon: Mail, label: "Email", value: "tyash1864@gmail.com", href: "mailto:tyash1864@gmail.com" },
    { icon: Phone, label: "Phone", value: "+91 8979584279", href: "tel:+918979584279" },
    { icon: MapPin, label: "Location", value: "Pune, Maharashtra", href: "#" },
    { icon: Github, label: "GitHub", value: "YASHTHAKUR2923", href: "https://github.com/YASHTHAKUR2923" },
    { icon: Linkedin, label: "LinkedIn", value: "Yash Thakur", href: "https://www.linkedin.com/in/yash-thakur-836b34324/" },
  ];

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-radial-glow opacity-30 pointer-events-none" />

      <div className="max-w-3xl mx-auto relative z-10 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-primary font-body text-sm tracking-[0.3em] uppercase mb-3"
        >
          Get In Touch
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4"
        >
          Let's Work Together
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-muted-foreground font-body text-base md:text-lg mb-12 max-w-lg mx-auto"
        >
          I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
        </motion.p>

        <div className="grid sm:grid-cols-2 gap-4 max-w-xl mx-auto">
          {links.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * i, duration: 0.5 }}
              whileHover={{ scale: 1.03, y: -3 }}
              className="flex items-center gap-3 p-4 rounded-lg glow-border bg-card/50 group text-left"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <link.icon size={18} className="text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-muted-foreground font-body">{link.label}</p>
                <p className="text-sm text-foreground font-body font-medium truncate group-hover:text-primary transition-colors">
                  {link.value}
                </p>
              </div>
              <ArrowUpRight size={14} className="text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
