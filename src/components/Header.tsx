import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "../context/authContext";
import { Link } from "react-router-dom";

const Header = () => {
  const { admin } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { to: "/home", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/achievements", label: "Achievements" },
    { to: "/social-activities", label: "Activities" },
    { to: "/gallery", label: "Gallery" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-card/95 backdrop-blur-md shadow-soft py-3"
          : "bg-dark py-5"
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/home" className="flex items-center gap-3">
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
          <div className="hidden sm:block">
            <h1 className="text-lg font-serif font-bold text-foreground leading-tight">
              ZALAWAD PHYSICAL ACADEMY
            </h1>
            <p className="text-xs text-accent font-medium tracking-widest">
              Discipline. Strength. Wellness.
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8 flex-1 justify-center">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-accent after:transition-all hover:after:w-full"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA Button only on large screens */}
        <div className="hidden lg:block">
          <Button
            asChild
            className="bg-accent hover:bg-accent/90 text-accent-foreground font-medium shadow-gold"
          >
            <Link to={admin ? "/admin/messages" : "/contact"}>
              {admin ? "Messages" : "Contact Now"}
            </Link>
          </Button>
        </div>

        {/* Hamburger for tablet & mobile */}
        <button
          className="lg:hidden p-2 text-foreground"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile / Tablet Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white backdrop-blur-md shadow-elevated animate-fade-up z-40">
          <nav className="container mx-auto px-4 py-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-base font-medium text-muted-foreground hover:text-primary py-2 border-b border-border"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Button
              asChild
              className="mt-4 bg-accent hover:bg-accent/90 text-accent-foreground w-full"
            >
              <Link
                to={admin ? "/admin/messages" : "/contact"}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {admin ? "Messages" : "Contact Now"}
              </Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
