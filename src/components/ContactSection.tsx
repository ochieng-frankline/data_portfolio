import { useState, useEffect, useRef } from "react";

import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";

import {
  Mail,
  Phone,
  MapPin,
  Send,
  Linkedin,
  Github,
  MessageCircle,
} from "lucide-react";

import { useToast } from "@/hooks/use-toast";
import heroBg from "@/assets/hero-bg.jpg";

const ContactSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Contact information
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "oyoofrankline30@gmail.com",
      href: "mailto:oyoofrankline30@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+254 757 323 317",
      href: "tel:+254757323317",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Nairobi, Kenya",
      href: null,
    },
  ];

  // Social media profiles
  const socialLinks = [
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/frankline-oyoo-992189304/",
    },
    {
      icon: Github,
      label: "GitHub",
      href: "https://github.com/ochieng-frankline",
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      href: "https://wa.me/254757323317",
    },
  ];

  // Reveal contact elements as they enter the viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
          }
        });
      },
      { threshold: 0.1 },
    );

    const elements = sectionRef.current?.querySelectorAll(".scroll-reveal");

    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  // Handle form input changes
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Submit message using Formspree
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      toast({
        title: "Missing Information",
        description: "Please complete all required fields.",
        variant: "destructive",
      });

      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("https://formspree.io/f/xldalrjb", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          subject: formData.subject,
          message: formData.message,
          _replyto: formData.email,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      toast({
        title: "Message Sent!",
        description: "Thank you for reaching out. I'll get back to you soon.",
      });

      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error("Error sending email:", error);

      toast({
        title: "Error",
        description: "Failed to send your message. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative isolate py-20 px-4 overflow-hidden scroll-mt-24"
    >
      {/* Shared Hero Background Image */}
      <div
        className="absolute inset-0 -z-20"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      />

      {/* Light Mode Overlay */}
      <div className="absolute inset-0 -z-10 bg-white/65 dark:bg-transparent transition-colors duration-300" />

      {/* Dark Mode Overlay */}
      <div className="absolute inset-0 -z-10 bg-transparent dark:bg-[#0b1220]/65 transition-colors duration-300" />

      <div className="container mx-auto max-w-6xl">
        {/* Contact Section Introduction */}
        <div className="scroll-reveal text-center mb-14">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">
            Contact
          </span>

          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mt-3 mb-5 text-slate-900 dark:text-white">
            Get In <span className="gradient-text">Touch</span>
          </h2>

          <p className="text-base md:text-lg text-slate-700 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Have a data analytics project, collaboration opportunity, or
            professional inquiry? I'd be glad to connect and discuss
            opportunities involving data analysis, machine learning, and
            business intelligence.
          </p>
        </div>

        {/* Contact Information and Message Form */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12">
          {/* Contact Details */}
          <div className="scroll-reveal space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">
                Let's Connect
              </h3>

              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                I'm open to professional opportunities, collaborative projects,
                and discussions around data science and analytics. Feel free to
                reach out.
              </p>
            </div>

            {/* Contact Information Cards */}
            <div className="space-y-4">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;

                const content = (
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 shrink-0 bg-blue-500/10 border border-slate-200 dark:border-[#263449] rounded-lg flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                      <Icon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    </div>

                    <div className="min-w-0">
                      <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">
                        {info.label}
                      </p>

                      <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 break-words group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {info.value}
                      </p>
                    </div>
                  </div>
                );

                return (
                  <Card
                    key={index}
                    className="group bg-white/90 dark:bg-[#111923]/95 border border-green-500/50 text-slate-900 dark:text-white p-4 rounded-xl hover:border-green-400 transition-all duration-300"
                  >
                    {info.href ? <a href={info.href}>{content}</a> : content}
                  </Card>
                );
              })}
            </div>

            {/* Social Profiles */}
            <div>
              <h4 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                Connect With Me
              </h4>

              <div className="flex gap-3">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;

                  const button = (
                    <div className="w-12 h-12 bg-white/90 dark:bg-[#111923] border border-slate-200 dark:border-[#263449] rounded-lg flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-400 hover:-translate-y-1 transition-all duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                  );

                  return social.href ? (
                    <a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                    >
                      {button}
                    </a>
                  ) : (
                    <div
                      key={index}
                      aria-label={`${social.label} profile unavailable`}
                      title={`${social.label} profile unavailable`}
                    >
                      {button}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <Card className="scroll-reveal bg-white/95 dark:bg-[#111923]/95 border border-green-500/50 text-slate-900 dark:text-white rounded-xl p-6 md:p-8 shadow-xl shadow-black/10 hover:border-green-400 transition-all duration-300">
            <div className="mb-7">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
                Send Me a Message
              </h3>

              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Fill in the form below and share your inquiry.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name and Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <Label
                    htmlFor="name"
                    className="text-sm font-medium text-slate-800 dark:text-slate-200 mb-2 block"
                  >
                    Full Name *
                  </Label>

                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your full name"
                    className="h-11 bg-white dark:bg-[#0b1220] border-slate-300 dark:border-[#263449] text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus-visible:ring-blue-400 text-sm"
                    required
                  />
                </div>

                <div>
                  <Label
                    htmlFor="email"
                    className="text-sm font-medium text-slate-800 dark:text-slate-200 mb-2 block"
                  >
                    Email Address *
                  </Label>

                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Your email address"
                    className="h-11 bg-white dark:bg-[#0b1220] border-slate-300 dark:border-[#263449] text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus-visible:ring-blue-400 text-sm"
                    required
                  />
                </div>
              </div>

              {/* Phone and Subject */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <Label
                    htmlFor="phone"
                    className="text-sm font-medium text-slate-800 dark:text-slate-200 mb-2 block"
                  >
                    Phone Number
                  </Label>

                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Your phone number"
                    className="h-11 bg-white dark:bg-[#0b1220] border-slate-300 dark:border-[#263449] text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus-visible:ring-blue-400 text-sm"
                  />
                </div>

                <div>
                  <Label
                    htmlFor="subject"
                    className="text-sm font-medium text-slate-800 dark:text-slate-200 mb-2 block"
                  >
                    Subject
                  </Label>

                  <Input
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="Message subject"
                    className="h-11 bg-white dark:bg-[#0b1220] border-slate-300 dark:border-[#263449] text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus-visible:ring-blue-400 text-sm"
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <Label
                  htmlFor="message"
                  className="text-sm font-medium text-slate-800 dark:text-slate-200 mb-2 block"
                >
                  Message *
                </Label>

                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Write your message here..."
                  rows={6}
                  className="bg-white dark:bg-[#0b1220] border-slate-300 dark:border-[#263449] text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus-visible:ring-blue-400 text-sm leading-relaxed resize-none"
                  required
                />
              </div>

              {/* Form Submission */}
              <Button
                type="submit"
                variant="hero"
                size="lg"
                className="w-full text-sm font-semibold"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Send Message
                  </>
                )}
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
