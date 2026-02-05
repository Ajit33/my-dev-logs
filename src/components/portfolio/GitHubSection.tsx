import { motion } from "framer-motion";
import { useMemo } from "react";

const GitHubSection = () => {
  // Generate mock contribution data for the heatmap
  const contributions = useMemo(() => {
    const weeks = 52;
    const days = 7;
    const data: number[][] = [];

    for (let w = 0; w < weeks; w++) {
      const week: number[] = [];
      for (let d = 0; d < days; d++) {
        // Generate random contribution levels (0-4)
        const random = Math.random();
        if (random < 0.3) week.push(0);
        else if (random < 0.5) week.push(1);
        else if (random < 0.7) week.push(2);
        else if (random < 0.9) week.push(3);
        else week.push(4);
      }
      data.push(week);
    }
    return data;
  }, []);

  const getContributionColor = (level: number) => {
    switch (level) {
      case 0:
        return "bg-contribution-empty";
      case 1:
        return "bg-contribution-low";
      case 2:
        return "bg-contribution-medium";
      case 3:
        return "bg-contribution-high";
      case 4:
        return "bg-contribution-max";
      default:
        return "bg-contribution-empty";
    }
  };

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  return (
    <section className="py-12 md:py-16">
      <div className="container-portfolio">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-heading">GitHub</h2>

          {/* Coding hours today */}
          <p className="text-muted-foreground mb-6">
            <span className="text-foreground font-medium">2.5 hours</span> coded today
          </p>

          {/* Contribution graph */}
          <div className="overflow-x-auto pb-4">
            {/* Month labels */}
            <div className="flex gap-1 mb-2 ml-0">
              {months.map((month, i) => (
                <span
                  key={month}
                  className="text-xs text-muted-foreground"
                  style={{ width: `${100 / 12}%`, minWidth: "40px" }}
                >
                  {month}
                </span>
              ))}
            </div>

            {/* Heatmap grid */}
            <div className="flex gap-[3px]">
              {contributions.map((week, weekIndex) => (
                <div key={weekIndex} className="flex flex-col gap-[3px]">
                  {week.map((day, dayIndex) => (
                    <motion.div
                      key={`${weekIndex}-${dayIndex}`}
                      className={`w-3 h-3 rounded-sm ${getContributionColor(day)}`}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.2,
                        delay: weekIndex * 0.01 + dayIndex * 0.005,
                      }}
                    />
                  ))}
                </div>
              ))}
            </div>

            {/* Legend */}
            <div className="flex items-center gap-2 mt-4 text-xs text-muted-foreground">
              <span>Less</span>
              <div className="flex gap-1">
                {[0, 1, 2, 3, 4].map((level) => (
                  <div
                    key={level}
                    className={`w-3 h-3 rounded-sm ${getContributionColor(level)}`}
                  />
                ))}
              </div>
              <span>More</span>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8 pt-8 border-t border-border">
            <div>
              <p className="text-2xl md:text-3xl font-semibold font-serif">1,247</p>
              <p className="text-sm text-muted-foreground">Contributions</p>
            </div>
            <div>
              <p className="text-2xl md:text-3xl font-semibold font-serif">42</p>
              <p className="text-sm text-muted-foreground">Repositories</p>
            </div>
            <div>
              <p className="text-2xl md:text-3xl font-semibold font-serif">156</p>
              <p className="text-sm text-muted-foreground">Stars Earned</p>
            </div>
            <div>
              <p className="text-2xl md:text-3xl font-semibold font-serif">89</p>
              <p className="text-sm text-muted-foreground">Followers</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default GitHubSection;
