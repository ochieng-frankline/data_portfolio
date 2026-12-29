import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { ChevronDown, Mail, FileText, FolderOpen } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  const [typedText, setTypedText] = useState("");

  const fullText =
    "I'm a Data Analyst and Data Scientist specializing in transforming complex data into actionable insights, building predictive models, and developing data-driven solutions that support smarter decision-making.";

  useEffect(() => {
    let index = 0;

    const timer = setInterval(() => {
      if (index < fullText.length) {
        setTypedText(fullText.slice(0, index + 1));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 50);

    return () => clearInterval(timer);
  }, []);

  const scrollToContact = () => {
    window.location.href = "mailto:oyoofrankline30@gmail.com";
  };

  const scrollToProjects = () => {
    const element = document.getElementById("projects");

    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToAbout = () => {
    const element = document.getElementById("about");

    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="absolute inset-0 bg-background/80" />
      </div>

      {/* Animated background overlay */}
      <div className="absolute inset-0 animated-bg opacity-50" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="mb-8 animate-float">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-5">
            I am <span className="gradient-text">Frankline</span>
          </h1>

          <div className="h-32 md:h-24 flex items-center justify-center">
            <p className="text-sm md:text-lg text-muted-foreground max-w-3xl leading-relaxed px-4">
              {typedText}
              <span className="animate-pulse">|</span>
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          {/* View Projects */}
          <Button
            variant="glass"
            size="lg"
            type="button"
            onClick={scrollToProjects}
            className="text-sm px-8 hover:bg-green-500 hover:text-white hover:border-green-500 transition-all duration-300"
          >
            <FolderOpen className="mr-2" size={16} />
            View Projects
          </Button>

          {/* Hire Me */}
          <Button
            variant="hero"
            size="lg"
            onClick={scrollToContact}
            className="text-sm px-8"
          >
            <Mail className="mr-2" size={16} />
            Hire Me
          </Button>

          {/* Download Resume */}
          <Button
            variant="glass"
            size="lg"
            type="button"
            className="text-sm px-8 hover:bg-green-500 hover:text-white hover:border-green-500 transition-all duration-300"
          >
            <FileText className="mr-2" size={16} />
            Download Resume
          </Button>
        </div>

        {/* Scroll Indicator */}
        <div className="animate-bounce cursor-pointer" onClick={scrollToAbout}>
          <ChevronDown
            size={32}
            className="mx-auto text-muted-foreground hover:text-primary transition-colors"
          />
        </div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-primary rounded-full opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${3 + Math.random() * 4}s ease-in-out infinite ${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
