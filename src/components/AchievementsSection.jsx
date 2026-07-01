import { Award, Code, Trophy, Users, Star } from "lucide-react";

const achievements = [
  {
    title: "Flipkart Grid 7.0 Qualifier",
    description: "Round 2 Qualifier in Flipkart Grid 7.0, competing at a national level in robotics, machine learning, or software engineering challenges.",
    icon: Trophy,
    color: "text-amber-500",
    bg: "bg-amber-500/10",
  },
  {
    title: "16th Rank in Sarthi'25 National Hackathon",
    description: "Ranked 16th out of hundreds of participants in the prestigious Sarthi'25 National Hackathon, designing scalable tech solutions.",
    icon: Award,
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
  },
  {
    title: "Top Performer in MLAlrieena ML Challenge",
    description: "Recognized as a Top Performer in the MLAlrieena Machine Learning Challenge, building and tuning high-accuracy predictive models.",
    icon: Star,
    color: "text-purple-500",
    bg: "bg-purple-500/10",
  },
  {
    title: "Active IEEE Student Branch Member",
    description: "Contributing to technical research, organizing campus workshops, and collaborating on academic projects via the IEEE Student Branch.",
    icon: Users,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  {
    title: "Built Multiple AI & Full Stack Projects",
    description: "Successfully engineered various computer vision applications, full-stack websites, and real-time visualization dashboards.",
    icon: Code,
    color: "text-cyan-500",
    bg: "bg-cyan-500/10",
  },
];

export const AchievementsSection = () => {
  return (
    <section id="achievements" className="py-24 px-4 relative bg-secondary/10">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Achievements &amp; <span className="text-primary">Experience</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Highlights of my competitive coding, hackathons, academic participation, and technical milestones.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {achievements.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="group bg-card rounded-lg p-6 shadow-xs border border-border/40 card-hover flex flex-col items-start text-left"
              >
                <div className={`p-3 rounded-full ${item.bg} ${item.color} mb-4`}>
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
