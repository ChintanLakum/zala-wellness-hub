import { useState } from "react";
import { MapPin, Phone, Mail, MessageCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { sendContactMessage, ContactFormData } from "@/api/contact.api";

const Contact = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    phone: "",
    subject: "", // new field
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.subject) {
      return toast.error("Please enter a subject");
    }
    setLoading(true);
    try {
      await sendContactMessage(formData);
      toast.success("Message sent successfully!");
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch (error: any) {
      toast.error(error.message || "Failed to send message");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-16 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-0.5 bg-accent" />
            <span className="text-accent font-medium tracking-widest text-sm uppercase">
              Get In Touch
            </span>
            <div className="w-12 h-0.5 bg-accent" />
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-4">
            Contact <span className="text-gradient-gold">Us</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Ready to begin your yoga journey? Reach out for training programs, workshops, or inquiries.
          </p>
        </div>

        {/* Contact Form */}
        <div className="bg-card rounded-2xl p-6 md:p-8 shadow-soft mb-10">
          <h3 className="text-xl font-serif font-semibold text-foreground mb-4 md:mb-6">
            Send a Message
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
            <Input
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Your Name"
              className="bg-background w-full"
            />
            <Input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Email Address"
              className="bg-background w-full"
            />
            <Input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Phone Number"
              className="bg-background w-full"
            />
            {/* Subject Field */}
            <Input
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
              placeholder="Subject"
              className="bg-background w-full"
            />
            <Textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              placeholder="How can we help you?"
              rows={5}
              className="bg-background w-full resize-none"
            />
            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold py-4 md:py-6 text-lg shadow-gold flex items-center justify-center gap-2"
            >
              {loading ? "Sending..." : (
                <>
                  <Send className="w-5 h-5" />
                  Send Message
                </>
              )}
            </Button>
          </form>
        </div>

        {/* Contact Info + Map + WhatsApp */}
        {/* ...rest of your contact info and map code remains unchanged */}
      </div>
    </section>
  );
};

export default Contact;
