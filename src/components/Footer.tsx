import { motion } from "framer-motion";

const Footer = () => (
  <footer className="border-t border-border py-8 px-6">
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4"
    >
      <p className="font-display text-lg font-bold text-gradient-primary">YT.</p>
      <p className="text-sm text-muted-foreground font-body">
        © {new Date().getFullYear()} Yash Thakur. All rights reserved.
      </p>
    </motion.div>
  </footer>
);

export default Footer;
