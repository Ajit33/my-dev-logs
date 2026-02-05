import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

interface Project {
  title: string;
  description: string;
  tech: string[];
  github?: string;
  live?: string;
}

const projects: Project[] = [
  {
    title: "SentinelAuth",
    description:
      "A security-first authentication system designed for production environments. Implements layered defenses including IP-based and identity-based rate limiting, Redis-backed brute-force protection, account lockouts with TTL recovery, and a clean auth pipeline separating verification, telemetry, and token issuance.",
    tech: ["Node.js", "Express", "TypeScript", "Redis", "JWT"],
    github: "https://github.com/Ajit33/SentinelAuth",
  },
  {
    title: "CalScheduler",
    description:
      "A full-stack scheduling platform with OAuth-based authentication and conflict-free meeting booking. Features a custom calendar system integrated with Nylas APIs for real-time event syncing, cancellations, and email notifications, backed by secure server-side validation and transactional workflows.",
    tech: ["Next.js", "PostgreSQL", "Prisma", "Nylas", "Zod"],
    github: "https://github.com/Ajit33/CalScheduler",
  },
  {
    title: "Muzuly",
    description:
      "A real-time collaborative music streaming platform with synchronized playback and chat using Socket.io. Includes role-based access control for users and admins, scalable backend APIs for playlists and libraries, and persistent real-time state management.",
    tech: ["MERN", "Socket.io", "MongoDB", "WebSockets"],
    github: "https://github.com/Ajit33/Muzuly",
  }
];

const ProjectsSection = () => {
  return (
    <section className="py-8 md:py-10">
      <div className="container-portfolio">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-heading">Projects</h2>

          <div className="grid gap-6 md:gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                className="group p-6 rounded-lg border border-border bg-card hover:bg-accent transition-colors duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-medium mb-2 font-serif">{project.title}</h3>
                    <p className="text-muted-foreground mb-4 max-w-xl">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 text-xs bg-secondary text-secondary-foreground rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-foreground transition-colors"
                        aria-label="View on GitHub"
                      >
                        <Github size={20} />
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-foreground transition-colors"
                        aria-label="View live site"
                      >
                        <ExternalLink size={20} />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
