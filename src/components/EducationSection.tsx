import { useEffect, useRef } from "react";
import { Card } from "./ui/card";

const EducationSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  const education = [
    // {
    //   year: "2022",
    //   title: "BSc. Environment and Natural Resources Management",
    //   institution: "Masinde Muliro University",
    //   description:
    //     "Developed knowledge in environmental management, natural resource conservation, research, data collection, analysis, and problem-solving. Strengthened analytical, critical-thinking, and decision-making skills through academic research and environmental studies.",
    //   color: "from-primary to-accent",
    // },
    {
      year: "2026",
      title: "Data Science and Machine Learning",
      institution: "African Leadership Experience (ALX Africa)",
      description:
        "Completed intensive 13-Month BootCamp training in Data Science, Analytics, Machine Learning, and Data Engineering, covering data pipelines, exploratory data analysis, statistical modelling, supervised and unsupervised learning, model evaluation, and data-driven business insights.",
      color: "from-secondary to-accent",
    },
    {
      year: "2024",
      title: "Software Engineering",
      institution: "Power Learn Project Academy",
      description:
        "Successfully completed an intensive 5-Month BootCamp program in Software Development covering Python, web technologies such React js, Node.js, and Express.js, database management along with essential soft skills. Specialized in web development and Python development, gaining practical experience in building scalable and efficient applications.",
      color: "from-secondary to-accent",
    },
    {
      year: "2026",
      title:
        "AI, Agentic Systems, Automation, Prompt Engineering and AI Governance",
      institution: "Power Learn Project Academy",
      description:
        "Completed practical training in AI, agentic frameworks, workflow automation, and prompt engineering. Gained skills in AI-powered solutions, AI ethics and governance, and applying generative AI tools to research, productivity, and problem-solving.",
      color: "from-accent to-primary",
    },
  ];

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

  return (
    <section ref={sectionRef} id="education" className="py-16 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="scroll-reveal text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-5">
            My <span className="gradient-text">Education</span>
          </h2>

          <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            A concise summary of the learning experiences that support my
            development career.
          </p>

          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mt-6" />
        </div>

        {/* Education Cards */}
        <div className="grid gap-6 lg:grid-cols-2">
          {education.map((item, index) => (
            <Card
              key={index}
              className="scroll-reveal glass p-6 border border-green-500/50 hover:border-green-400 transition-all duration-300"
              style={{
                animationDelay: `${index * 0.1}s`,
              }}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-muted-foreground">{item.year}</p>

                  <h3 className="text-xl font-semibold mt-2 leading-snug">
                    {item.title}
                  </h3>
                </div>

                <div
                  className={`w-3.5 h-3.5 shrink-0 rounded-full bg-gradient-to-r ${item.color}`}
                />
              </div>

              <p className="text-sm font-semibold text-primary mb-4">
                {item.institution}
              </p>

              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
