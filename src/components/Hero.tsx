import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-yoga.jpg";
import { useAuth } from "../context/authContext";
const Hero = () => {
  const { admin } = useAuth();
  return (
    <div
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Yoga session at sunrise"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/60 via-charcoal/40 to-charcoal/70" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-32 h-32 border border-gold-light/30 rounded-full animate-float opacity-50" />
      <div className="absolute bottom-32 left-10 w-24 h-24 border border-gold-light/20 rounded-full animate-float delay-300 opacity-40" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-card/20 backdrop-blur-sm border border-gold-light/30 rounded-full px-5 py-2 mb-8 animate-fade-up">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-sm font-medium text-primary-foreground/90 tracking-wide">
              15+ Years of Excellence
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif font-bold text-primary-foreground leading-tight mb-6 animate-fade-up delay-100">
            Cultivating{" "}
            <span className="text-gradient-gold">Strength</span>,{" "}
            <br className="hidden sm:block" />
            Discipline & <span className="text-gradient-gold">Wellness</span>
            <br />
            Through Yoga
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-10 animate-fade-up delay-200 font-light leading-relaxed">
            15+ years of experience guiding physical, mental, and spiritual
            well-being through authentic yoga practices and holistic training.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up delay-300">
            <Button
              asChild
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-6 text-lg shadow-gold"
            >
              <a
                href={admin ? "/admin/messages" : "/contact"}
              >
                {admin ? "Messages" : "Contact Now"}
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10 font-medium px-8 py-6 text-lg bg-transparent"
            >
              <a href="#achievements">View Achievements</a>
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary-foreground/40 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-primary-foreground/60 rounded-full" />
        </div>
      </div>
    </div>
  );
};

export default Hero;
