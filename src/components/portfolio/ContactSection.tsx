import { motion } from "framer-motion";
import { Twitter, Linkedin, Github } from "lucide-react";

const ContactSection = () => {
  return (
    <section className="py-8 md:py-10">
      <div className="container-portfolio">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-heading">Contact</h2>
          <p className="text-muted-foreground mb-8">
            Let&apos;s build something great together.
          </p>

          {/* Contact card */}
          <div className="p-6 rounded-xl border border-border bg-card">
            <p className="text-muted-foreground mb-4">
              Prefer DMs? Reach me on X (Twitter) — I&apos;m quick to respond.
            </p>

            {/* Social buttons */}
            <div className="flex flex-wrap gap-3 mb-4">
              <a
                href="https://x.com/justajit33"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 border border-border rounded-lg hover:bg-accent transition-colors"
              >
                <Twitter size={16} />
                <span>@justajit33</span>
              </a>

              <a
                href="https://www.linkedin.com/in/ajit-kumar-481b6724a/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 border border-border rounded-lg hover:bg-accent transition-colors"
              >
                <Linkedin size={16} />
                <span>LinkedIn</span>
              </a>

              <a
                href="https://github.com/Ajit33"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 border border-border rounded-lg hover:bg-accent transition-colors"
              >
                <Github size={16} />
                <span>GitHub</span>
              </a>
            </div>

            {/* Email */}
            <p className="text-muted-foreground text-sm">
              Or email:{" "}
              <a
                href="mailto:ajitkumarpradhan595@gmail.com"
                className="text-foreground underline underline-offset-4 hover:no-underline"
              >
                ajitkumarpradhan595@gmail.com
              </a>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;

