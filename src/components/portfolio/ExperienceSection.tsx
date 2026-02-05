import { motion } from "framer-motion";

interface Experience {
  company: string;
  role: string;
  period: string;
  description: string;
  current?: boolean;
}

const experiences: Experience[] = [
  {
    company: "Company Name",
    role: "Senior Full Stack Developer",
    period: "2023 — Present",
    description:
      "Leading development of core product features, implementing scalable solutions, and mentoring junior developers.",
    current: true,
  },
  {
    company: "Previous Company",
    role: "Full Stack Developer",
    period: "2021 — 2023",
    description:
      "Built and maintained multiple client-facing applications using React, Node.js, and PostgreSQL.",
  },
  {
    company: "Freelance",
    role: "Frontend Developer",
    period: "2019 — 2021",
    description:
      "Worked with various national and international clients to deliver high-quality web applications.",
  },
];

const ExperienceSection = () => {
  return (
    <section className="py-12 md:py-16">
      <div className="container-portfolio">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-heading">Experience</h2>

          <div className="space-y-0">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                className="group py-6 border-b border-border first:pt-0 last:border-b-0"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 md:gap-8">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-lg font-medium">{exp.company}</h3>
                      {exp.current && (
                        <span className="px-2 py-0.5 text-xs bg-foreground text-background rounded-full">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="text-muted-foreground mb-2">{exp.role}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed max-w-xl">
                      {exp.description}
                    </p>
                  </div>
                  <p className="text-sm text-muted-foreground md:text-right whitespace-nowrap">
                    {exp.period}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceSection;
