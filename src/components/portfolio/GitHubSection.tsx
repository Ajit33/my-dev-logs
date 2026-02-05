import { motion } from "framer-motion";
import { useMemo, useState, useEffect } from "react";

// Types
interface GitHubUser {
  public_repos: number;
  followers: number;
}

interface GitHubRepo {
  stargazers_count: number;
}

interface GitHubEvent {
  type: string;
  created_at: string;
}

interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

interface WakaTimeResponse {
  data: Array<{
    grand_total: {
      hours: number;
      minutes: number;
    };
  }>;
}

const GitHubSection = () => {
  const [contributions, setContributions] = useState<number[][]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [repositories, setRepositories] = useState(0);
  const [stars, setStars] = useState(0);
  const [followers, setFollowers] = useState(0);
  const [todayHours, setTodayHours] = useState("--");

  useEffect(() => {
    fetchGitHubData();
  }, []);

  const fetchGitHubData = async () => {
    try {
      const username = import.meta.env.VITE_GITHUB_USERNAME || "Ajit33";

      const contribRes = await fetch(
        `https://github-contributions-api.jogruber.de/v4/${username}`
      );
      const contribData = await contribRes.json();
      
      // Sort contributions by date
      const sortedContributions = [...contribData.contributions].sort(
        (a: ContributionDay, b: ContributionDay) => new Date(a.date).getTime() - new Date(b.date).getTime()
      );
      
      // Calculate date range: last 12 months from today (changed from 9 to 12)
      const endDate = new Date(); // Today
      const startDate = new Date(endDate);
      startDate.setMonth(endDate.getMonth() - 12);
      
      // Adjust to start on Sunday
      const dayOfWeek = startDate.getDay();
      if (dayOfWeek !== 0) {
        startDate.setDate(startDate.getDate() - dayOfWeek);
      }
      
      // Calculate number of weeks between start and end
      const millisecondsPerWeek = 7 * 24 * 60 * 60 * 1000;
      const totalWeeks = Math.ceil((endDate.getTime() - startDate.getTime()) / millisecondsPerWeek);
      
      // Create a map of all contributions by date
      const dayMap = new Map<string, number>();
      sortedContributions.forEach((day: ContributionDay) => {
        dayMap.set(day.date, day.level);
      });
      
      // Build weeks for the 12-month period
      const weeks: number[][] = [];
      let currentDate = new Date(startDate);
      
      for (let weekIndex = 0; weekIndex < totalWeeks; weekIndex++) {
        const week: number[] = [];
        
        for (let dayIndex = 0; dayIndex < 7; dayIndex++) {
          // Only add data if we haven't exceeded today's date
          if (currentDate <= endDate) {
            const dateString = currentDate.toISOString().split('T')[0];
            const level = dayMap.get(dateString) || 0;
            week.push(level);
          } else {
            week.push(0); // Fill remaining days with empty
          }
          
          currentDate.setDate(currentDate.getDate() + 1);
        }
        
        weeks.push(week);
      }
      
      setContributions(weeks);
      
      // Calculate total contributions for displayed period
      const total = sortedContributions
        .filter((day: ContributionDay) => {
          const date = new Date(day.date);
          return date >= startDate && date <= endDate;
        })
        .reduce((sum: number, day: ContributionDay) => sum + day.count, 0);
      setTotalCount(total);

      // Fetch user stats
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${username}`),
        fetch(`https://api.github.com/users/${username}/repos?per_page=100`)
      ]);

      const userData: GitHubUser = await userRes.json();
      const reposData: GitHubRepo[] = await reposRes.json();

      setRepositories(userData.public_repos);
      setFollowers(userData.followers);
      
      const totalStars = reposData.reduce(
        (sum: number, repo: GitHubRepo) => sum + repo.stargazers_count, 
        0
      );
      setStars(totalStars);

      // WakaTime or fallback
      const WAKATIME_API_KEY = import.meta.env.VITE_WAKATIME_API_KEY;
      if (WAKATIME_API_KEY) {
        const wakaRes = await fetch(
          'https://wakatime.com/api/v1/users/current/summaries?range=Today',
          { headers: { Authorization: `Bearer ${WAKATIME_API_KEY}` } }
        );
           console.log(wakaRes)
        if (wakaRes.ok) {
          const wakaData: WakaTimeResponse = await wakaRes.json();
          const todayData = wakaData.data?.[0];
          if (todayData?.grand_total) {
            const hours = todayData.grand_total.hours || 0;
            const minutes = todayData.grand_total.minutes || 0;
            setTodayHours((hours + minutes / 60).toFixed(1));
            return;
          }
        }
      }

      const eventsRes = await fetch(`https://api.github.com/users/${username}/events/public`);
      if (eventsRes.ok) {
        const events: GitHubEvent[] = await eventsRes.json();
        const today = new Date().toISOString().split('T')[0];
        const todayEvents = events.filter((e: GitHubEvent) => 
          new Date(e.created_at).toISOString().split('T')[0] === today && 
          e.type === 'PushEvent'
        );
        const estimated = Math.min(todayEvents.length * 0.5, 12);
        setTodayHours(estimated > 0 ? estimated.toFixed(1) : "0");
      }
    } catch (error) {
      console.error("Error fetching GitHub data:", error);
      setTodayHours("0");
    }
  };

  const getContributionColor = (level: number) => {
    switch (level) {
      case 0: return "bg-contribution-empty";
      case 1: return "bg-contribution-low";
      case 2: return "bg-contribution-medium";
      case 3: return "bg-contribution-high";
      case 4: return "bg-contribution-max";
      default: return "bg-contribution-empty";
    }
  };

  const months = useMemo(() => {
    if (contributions.length === 0) return [];
    
    const labels: { name: string; position: number }[] = [];
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    
    // Start date: 12 months ago (changed from 9 to 12)
    const endDate = new Date();
    const startDate = new Date(endDate);
    startDate.setMonth(endDate.getMonth() - 12);
    
    // Adjust to Sunday
    const dayOfWeek = startDate.getDay();
    if (dayOfWeek !== 0) {
      startDate.setDate(startDate.getDate() - dayOfWeek);
    }
    
    let lastMonth = -1;
    
    for (let week = 0; week < contributions.length; week++) {
      const weekDate = new Date(startDate);
      weekDate.setDate(startDate.getDate() + (week * 7));
      const month = weekDate.getMonth();
      
      if (month !== lastMonth) {
        labels.push({ name: monthNames[month], position: week });
        lastMonth = month;
      }
    }
    
    return labels;
  }, [contributions]);

  return (
    <section className="py-8 md:py-10">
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
            <span className="text-foreground font-medium">{todayHours} hours</span> coded today
          </p>

          {/* Contribution graph */}
          <div className="overflow-x-auto pb-4">
            {/* Month labels */}
            <div className="relative mb-3" style={{ height: "20px" }}>
              <div className="flex" style={{ width: `${contributions.length * 15}px` }}>
                {months.map((month, i) => (
                  <span
                    key={`${month.name}-${i}`}
                    className="absolute text-xs text-muted-foreground"
                    style={{ left: `${month.position * 15}px` }}
                  >
                    {month.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Heatmap grid */}
            <div className="flex gap-1">
              {contributions.map((week, weekIndex) => (
                <div key={weekIndex} className="flex flex-col gap-1">
                  {week.map((day, dayIndex) => (
                    <motion.div
                      key={`${weekIndex}-${dayIndex}`}
                      className={`w-[11px] h-[11px] rounded-sm ${getContributionColor(day)}`}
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

            {/* Contribution count and legend */}
            <div className="flex items-center justify-between mt-4">
              <div className="text-sm text-muted-foreground">
                <span className="text-foreground font-medium">{totalCount.toLocaleString()}</span> contributions in the last year
              </div>
              
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span>Less</span>
                <div className="flex gap-1">
                  {[0, 1, 2, 3, 4].map((level) => (
                    <div
                      key={level}
                      className={`w-[11px] h-[11px] rounded-sm ${getContributionColor(level)}`}
                    />
                  ))}
                </div>
                <span>More</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default GitHubSection;