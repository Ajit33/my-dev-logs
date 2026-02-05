import { motion } from "framer-motion";

const HeroSection = () => {
  return (
    <section className="min-h-[80vh] flex flex-col justify-center py-8 md:py-12">
      <div className="container-portfolio">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Avatar placeholder */}
          <div className="w-20 h-20 rounded-xl bg-muted mb-8 overflow-hidden border border-border">
            <img
              src="/profile.jpg" // place image in public/
              alt="Ajit Kumar Pradhan"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Main heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight leading-tight mb-6">
            I’m a Backend Engineer.
            <br />
            <span className="text-muted-foreground">
              I design systems that scale, stay secure, and perform under load.
            </span>
          </h1>

          {/* Bio */}
          <div className="space-y-4 max-w-2xl">
            <p className="text-lg text-muted-foreground">
              <span className="text-foreground font-medium">
                Ajit Kumar Pradhan
              </span>{" "}
              • Banpur, Odisha, India
            </p>

            <p className="text-muted-foreground leading-relaxed">
              Backend Developer with 1+ years of experience building secure and
              scalable systems using Node.js, PostgreSQL, Redis, and Prisma.
              Currently working at{" "}
              <span className="text-foreground font-medium">
                Performalytic Corp
              </span>
              , where I design high-throughput data pipelines and
              production-grade backend architectures.
              <br />
              <br />I care deeply about system reliability, clean abstractions,
              and solving real-world problems—whether it’s authentication
              hardening, database performance, or distributed data flows.
            </p>
          </div>

          {/* Social links */}
          <div className="flex gap-6 mt-8">
            <a
              href="https://github.com/Ajit33"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/ajit-kumar-481b6724a/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://leetcode.com/u/justajit/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              LeetCode
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
