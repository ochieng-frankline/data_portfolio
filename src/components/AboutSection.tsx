import { useEffect, useRef } from "react";
import { Card } from "./ui/card";

const AboutSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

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

  const aboutText = [
    "I’m a Data Science, Machine Learning, and Analytics professional skilled in Python, SQL, Excel, and Power BI. I specialize in data analysis, data visualization, statistical modeling, and predictive analytics, transforming complex datasets into actionable insights. Through hands-on projects, I apply data-driven techniques to solve real-world problems, uncover meaningful patterns, build predictive models, and support smarter business decisions. My focus is on combining analytical thinking, technical skills, and machine learning to develop practical, data-driven solutions.",
  ];

  return (
    <section ref={sectionRef} id="about" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Section Heading */}
        <div className="scroll-reveal text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-5">
            About <span className="gradient-text">Me</span>
          </h2>

          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* About Content */}
          <div className="scroll-reveal space-y-6">
            {aboutText.map((paragraph, index) => (
              <p
                key={index}
                className="text-sm md:text-lg text-muted-foreground leading-relaxed"
                style={{
                  animationDelay: `${index * 0.1}s`,
                }}
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Statistics Cards */}
          <div className="scroll-reveal grid grid-cols-2 gap-4">
            <Card className="glass p-6 text-center hover:shadow-lg transition-all duration-300">
              <div className="text-2xl font-bold gradient-text mb-2">8+</div>
              <div className="text-sm text-muted-foreground">
                Projects Completed
              </div>
            </Card>

            <Card className="glass p-6 text-center hover:shadow-lg transition-all duration-300">
              <div className="text-2xl font-bold gradient-text mb-2">1+</div>
              <div className="text-sm text-muted-foreground">
                Years Experience
              </div>
            </Card>

            <Card className="glass p-6 text-center hover:shadow-lg transition-all duration-300">
              <div className="text-2xl font-bold gradient-text mb-2">6</div>
              <div className="text-sm text-muted-foreground">Happy Clients</div>
            </Card>

            <Card className="glass p-6 text-center hover:shadow-lg transition-all duration-300">
              <div className="text-2xl font-bold gradient-text mb-2">100%</div>
              <div className="text-sm text-muted-foreground">Success Rate</div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
