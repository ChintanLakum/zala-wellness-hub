import { Heart, GraduationCap, Users, Megaphone } from "lucide-react";

const activities = [
  {
    icon: Heart,
    title: "Corona Warrior Service",
    description:
      "Active community service during the COVID-19 pandemic, providing wellness support and yoga training to maintain physical and mental health during challenging times.",
  },
  {
    icon: GraduationCap,
    title: "SSP Jain College Training",
    description:
      "Conducted a comprehensive three-day yoga training program for students and faculty, promoting holistic wellness in educational institutions.",
  },
  {
    icon: Users,
    title: "Public Yoga Camps",
    description:
      "Regular free yoga camps for the community, making yoga accessible to people from all walks of life and promoting healthy living practices.",
  },
  {
    icon: Megaphone,
    title: "Awareness & Discipline Programs",
    description:
      "Conducting awareness drives and discipline training programs for schools, colleges, and community organizations to foster wellness culture.",
  },
];

const SocialActivities = () => {
  return (
    <section id="activities" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-0.5 bg-accent" />
            <span className="text-accent font-medium tracking-widest text-sm uppercase">
              Community Service
            </span>
            <div className="w-12 h-0.5 bg-accent" />
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-6">
            Social <span className="text-gradient-gold">Activities</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Dedicated to serving the community through yoga education, wellness
            programs, and social initiatives that transform lives.
          </p>
        </div>

        {/* Activities Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {activities.map((activity, index) => {
            const IconComponent = activity.icon;
            return (
              <div
                key={index}
                className="group bg-card rounded-2xl p-8 shadow-soft hover:shadow-elevated transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-sage flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <IconComponent className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-serif font-semibold text-foreground mb-3">
                  {activity.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {activity.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Quote */}
        <div className="mt-16 max-w-3xl mx-auto text-center">
          <blockquote className="text-xl md:text-2xl font-serif italic text-foreground/80 leading-relaxed">
            "Yoga is not just about touching your toes. It's about what you
            learn on the way down."
          </blockquote>
          <p className="mt-4 text-accent font-medium">— Jigar Gor</p>
        </div>
      </div>
    </section>
  );
};

export default SocialActivities;
