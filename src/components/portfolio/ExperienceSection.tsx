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
    company: "Performalytic Corp",
    role: "Backend Developer",
    period: "Mar 2025 — Present",
    description:
      "Designing and owning scalable backend systems and data pipelines. Built a 3-stage ETL pipeline (raw → silver → gold) using Node.js and Express, improving reporting accuracy by 15% and increasing ingestion throughput by 35%. Working extensively with PostgreSQL, Redis, and performance-critical workflows.",
    current: true,
  },
  {
    company: "Gram Tarang Inclusive Development Services",
    role: "Software Developer (Contract)",
    period: "Apr 2024 — Nov 2024",
    description:
      "Modernized a large-scale skill assessment platform by migrating from PHP to MERN. Delivered backend and frontend features for onboarding, batch management, payments, and certification automation, improving performance by 40% for 1000+ users and supporting daily workflows for 380+ training partners.",
  }
];


const ExperienceSection = () => {
  return (
    <section className="py-8 md:py-10">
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
