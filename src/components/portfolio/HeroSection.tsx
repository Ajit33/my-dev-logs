import { motion } from "framer-motion";

const HeroSection = () => {
  return (
    <section className="min-h-[90vh] flex flex-col justify-center py-12 md:py-16">
      <div className="container-portfolio">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Avatar placeholder */}
          <div className="w-20 h-20 rounded-xl bg-muted mb-8 overflow-hidden border border-border">
            <div className="w-full h-full bg-gradient-to-br from-muted to-muted-foreground/20" />
          </div>

          {/* Main heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight leading-tight mb-6">
            I'm a Designer Engineer.
            <br />
            <span className="text-muted-foreground">A Developer who can Design.</span>
          </h1>

          {/* Bio */}
          <div className="space-y-4 max-w-2xl">
            <p className="text-lg text-muted-foreground">
              <span className="text-foreground font-medium">Your Name</span> • Based in Your Location
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Currently a Full Stack Developer at{" "}
              <a href="#" className="text-foreground link-underline font-medium">
                Company
              </a>
              . Previously freelancing for various national and international clients. 
              I'm passionate about building polished interfaces and crafting seamless 
              user experiences, with a philosophy that the best animations are those 
              that feel so natural they go entirely unnoticed.
            </p>
          </div>

          {/* Social links */}
          <div className="flex gap-6 mt-8">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Twitter
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
