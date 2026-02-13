import { Award, Medal, Star, Trophy, Users, Heart, Shield, Crown } from "lucide-react";

const achievements = [
  {
    year: "2023",
    title: "Honoured by the Brigadier of the Golden Katar Gunners Regiment",
    description: "Indian Army – 9th World Yoga Day celebration",
    icon: Shield,
  },
  {
    year: "2021",
    title: "Certified by DIET College",
    description: "Training 200+ teachers in yoga and wellness practices",
    icon: Users,
  },
  {
    year: "2021",
    title: "Certified Yoga Instructor – 51 Lakhs Surya Namaskar Event",
    description: "Fit India Movement national initiative",
    icon: Star,
  },
  {
    year: "2020",
    title: "Certificate of Commendation from Dhrangadhra Taluka Police",
    description: "Fight Corona community service recognition",
    icon: Heart,
  },
  {
    year: "2020",
    title: "Recognized by AYUSH Minister Mahendrabhai Munjpara",
    description: "For outstanding contributions to yoga and wellness",
    icon: Crown,
  },
  {
    year: "2019",
    title: "World Record Contribution in Tadasana",
    description: "Part of the historic world record attempt",
    icon: Trophy,
  },
  {
    year: "2015",
    title: "Honoured by Patanjali Yogpeeth & Indian Swabhiman Trust",
    description: "International Yoga Day celebration",
    icon: Award,
  },
  {
    year: "2010",
    title: "First-Place Award by Gujarat Arya Veer Dal",
    description: "Recognition for excellence in yoga practice and teaching",
    icon: Medal,
  },
];

const Achievements = () => {
  return (
    <div id="achievements" className="py-20 md:py-28 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-0.5 bg-accent" />
            <span className="text-accent font-medium tracking-widest text-sm uppercase">
              Recognition & Honours
            </span>
            <div className="w-12 h-0.5 bg-accent" />
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-6">
            Achievements & <span className="text-gradient-gold">Milestones</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            A journey marked by dedication, recognition, and service to the
            community through yoga and wellness.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-1/2" />

          {achievements.map((achievement, index) => {
            const IconComponent = achievement.icon;
            const isEven = index % 2 === 0;

            return (
              <div
                key={index}
                className={`relative flex items-center mb-8 md:mb-12 ${
                  isEven ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-accent rounded-full md:-translate-x-1/2 z-10 shadow-gold" />

                {/* Content Card */}
                <div
                  className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${
                    isEven ? "md:pr-8 md:text-right" : "md:pl-8 md:text-left"
                  }`}
                >
                  <div className="bg-card rounded-xl p-6 shadow-soft hover:shadow-elevated transition-shadow duration-300 group">
                    <div
                      className={`flex items-center gap-3 mb-3 ${
                        isEven ? "md:flex-row-reverse" : ""
                      }`}
                    >
                      <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                        <IconComponent className="w-5 h-5 text-accent" />
                      </div>
                      <span className="text-sm font-bold text-accent">
                        {achievement.year}
                      </span>
                    </div>
                    <h3 className="text-lg font-serif font-semibold text-foreground mb-2">
                      {achievement.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {achievement.description}
                    </p>
                  </div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block md:w-[calc(50%-2rem)]" />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Achievements;
