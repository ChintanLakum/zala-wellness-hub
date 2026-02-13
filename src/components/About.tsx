import instructorImage from "@/assets/instructor-portrait.jpg";

const About = () => {
  return (
    <div id="about" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Column */}
          <div className="relative animate-slide-in-left">
            <div className="relative z-10">
              <img
                src={instructorImage}
                alt="Mr. Yuvrajsinh A Zala - Senior Yoga Instructor"
                className="w-full max-w-md mx-auto lg:mx-0 rounded-2xl shadow-elevated object-cover aspect-[3/4]"
              />
            </div>
            {/* Decorative frame */}
            <div className="absolute -bottom-6 -right-6 w-full h-full max-w-md mx-auto lg:mx-0 border-2 border-accent/30 rounded-2xl z-0" />
            {/* Experience badge */}
            <div className="absolute -top-4 -left-4 lg:left-auto lg:-right-8 bg-accent text-accent-foreground rounded-xl p-4 shadow-gold z-20">
              <p className="text-3xl font-serif font-bold">15+</p>
              <p className="text-sm font-medium">Years Experience</p>
            </div>
          </div>

          {/* Content Column */}
          <div className="animate-slide-in-right">
            {/* Section Label */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-0.5 bg-accent" />
              <span className="text-accent font-medium tracking-widest text-sm uppercase">
                About The Instructor
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-6 leading-tight">
              Career Objective &{" "}
              <span className="text-gradient-gold">Vision</span>
            </h2>

            {/* Name */}
            <h3 className="text-xl md:text-2xl font-serif font-semibold text-primary mb-6">
              Mr. Yuvrajsinh A Zala
            </h3>

            {/* Description */}
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Passionate and dedicated yoga instructor with 15+ years of
              experience guiding students toward physical, mental, and spiritual
              well-being. Committed to creating inclusive and supportive
              environments where individuals explore yoga, mindfulness, and
              holistic health.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Seeking to inspire balanced, disciplined, and fulfilling lives
              through authentic yoga practices, community wellness programs, and
              specialized training for armed forces, police, and educational
              institutions.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
              <div className="text-center">
                <p className="text-3xl md:text-4xl font-serif font-bold text-accent">
                  200+
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Teachers Trained
                </p>
              </div>
              <div className="text-center">
                <p className="text-3xl md:text-4xl font-serif font-bold text-accent">
                  8+
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Major Awards
                </p>
              </div>
              <div className="text-center">
                <p className="text-3xl md:text-4xl font-serif font-bold text-accent">
                  1000+
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Lives Impacted
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
