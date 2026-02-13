import { Facebook, Instagram, Youtube, Twitter } from "lucide-react";
import { useAuth } from "../context/authContext";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { admin } = useAuth();  
  const quickLinks = [
  { to: "/home", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/achievements", label: "Achievements" },
  { to: "/social-activities", label: "Activities" },
  { to: "/gallery", label: "Gallery" },
  {
    to: admin ? "/admin/messages" : "/contact",
    label: admin ? "Messages" : "Contact",
  },
];


  const socialLinks = [
    { icon: Facebook, to: "#", label: "Facebook" },
    { icon: Instagram, to: "https://www.instagram.com/zalavad_physical__academy/", label: "Instagram" },
    { icon: Youtube, to: "#", label: "Youtube" },
    { icon: Twitter, to: "#", label: "Twitter" },
  ];

  return (
    <footer className="bg-charcoal text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Logo & About */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-gradient-sage flex items-center justify-center">
                <svg
                  viewBox="0 0 40 40"
                  className="w-8 h-8 text-primary-foreground"
                  fill="currentColor"
                >
                  <path d="M20 5 C20 5 25 12 25 18 C25 22 22 25 20 25 C18 25 15 22 15 18 C15 12 20 5 20 5Z" />
                  <path
                    d="M10 15 C10 15 15 18 18 22 C20 25 19 29 17 30 C15 31 11 29 10 26 C8 21 10 15 10 15Z"
                    opacity="0.8"
                  />
                  <path
                    d="M30 15 C30 15 25 18 22 22 C20 25 21 29 23 30 C25 31 29 29 30 26 C32 21 30 15 30 15Z"
                    opacity="0.8"
                  />
                  <circle cx="20" cy="32" r="3" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold">
                  ZALAWAD PHYSICAL ACADEMY
                </h3>
                <p className="text-xs text-gold-light tracking-widest">
                  Discipline. Strength. Wellness.
                </p>
              </div>
            </div>
            <p className="text-primary-foreground/70 leading-relaxed max-w-md">
              Empowering individuals through authentic yoga practices,
              discipline training, and holistic wellness programs for over 15
              years. Join us on the path to physical, mental, and spiritual
              well-being.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-serif font-semibold mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-primary-foreground/70 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Contact */}
          <div>
            <h4 className="text-lg font-serif font-semibold mb-6">
              Connect With Us
            </h4>
            <div className="flex gap-4 mb-6">
              {socialLinks.map((social) => {
                const IconComponent = social.icon;
                return (
                  <Link
                    key={social.label}
                    to={social.to}
                    target={social.to !== "#" ? "_blank" : undefined}
                    rel={social.to !== "#" ? "noopener noreferrer" : undefined}
                    aria-label={social.label}
                    className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-accent hover:text-accent-foreground flex items-center justify-center transition-colors"
                  >
                    <IconComponent className="w-5 h-5" />
                  </Link>
                );
              })}
            </div>
            <p className="text-primary-foreground/70 text-sm">
              <strong>Phone:</strong>{" "}
              <Link to="tel:+919429652296" className="hover:text-accent">
                +91 9429652296
              </Link>
            </p>
            <p className="text-primary-foreground/70 text-sm mt-2">
              <strong>Email:</strong>{" "}
              <Link
                to="mailto:yuvrajsinh.yoga@gmail.com"
                className="hover:text-accent"
              >
                yuvrajsinh.yoga@gmail.com
              </Link>
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/10 text-center">
          <p className="text-primary-foreground/50 text-sm">
            © {currentYear} ZALAWAD PHYSICAL ACADEMY. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
