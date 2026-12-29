import { useEffect, useRef } from "react";
import { Card } from "./ui/card";
import { Quote } from "lucide-react";

const TestimonialsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  const testimonials = [
    {
      name: "Brian Ngugi",
      initials: "BN",
      role: "Business Owner, Zuri Brands Limited",
      content:
        "Frankline demonstrated a clear understanding of data analysis and business reporting. His ability to organize complex datasets and present findings through clear visualizations made the information easier to interpret and use.",
      rating: 5,
    },
    {
      name: "Sujan Kumar C",
      initials: "SC",
      role: "Co-Founder & Program Coordinator, Future Interns",
      content:
        "Frankline demonstrated professionalism, attention to detail, and strong problem-solving skills. He applied learned concepts effectively, embraced feedback, and consistently showed commitment to delivering quality work.",
      rating: 5,
    },
    {
      name: "Baron Otieno",
      initials: "BO",
      role: "Business Consultant, Legacy Kenya",
      content:
        "Frankline has a practical approach to solving problems with data. His ability to explore datasets, identify meaningful patterns, and communicate findings through visual reports makes his analytical work valuable.",
      rating: 5,
    },
  ];

  // Reveal testimonial cards as they enter the viewport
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

    elements?.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="py-20 md:py-24 px-4 bg-slate-50 dark:bg-[#0b1220] text-slate-900 dark:text-white scroll-mt-24 transition-colors duration-300"
    >
      <div className="container mx-auto max-w-7xl">
        {/* Testimonials Section Introduction */}
        <div className="scroll-reveal text-center max-w-3xl mx-auto mb-14">
          <span className="text-sm font-semibold tracking-wider uppercase text-blue-600 dark:text-blue-400">
            Testimonials
          </span>

          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mt-3 mb-5 text-slate-900 dark:text-white">
            What People Say
          </h2>

          <p className="text-base md:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Feedback on my analytical approach, problem-solving skills, and
            ability to turn data into meaningful insights.
          </p>

          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-green-400 mx-auto rounded-full mt-6" />
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card
              key={testimonial.name}
              className="scroll-reveal bg-white dark:bg-[#111923] border border-green-500/50 text-slate-900 dark:text-white rounded-xl p-6 relative transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:shadow-xl hover:shadow-black/10 dark:hover:shadow-black/20"
              style={{
                animationDelay: `${index * 0.2}s`,
              }}
            >
              {/* Decorative Quotation Icon */}
              <Quote className="absolute top-5 right-5 w-8 h-8 text-blue-500/20 dark:text-blue-400/20" />

              {/* Reviewer Initials and Information */}
              <div className="flex items-center mb-5">
                <div className="w-12 h-12 rounded-full mr-4 flex items-center justify-center bg-green-50 dark:bg-[#0b1220] border border-green-400/30 text-green-600 dark:text-green-400 text-sm font-bold tracking-wide">
                  {testimonial.initials}
                </div>

                <div>
                  <h4 className="text-xl font-semibold text-slate-900 dark:text-white leading-snug">
                    {testimonial.name}
                  </h4>

                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                    {testimonial.role}
                  </p>
                </div>
              </div>

              {/* Green Rating Indicators */}
              <div
                className="flex items-center gap-2 mb-4"
                aria-label={`${testimonial.rating} out of 5 rating indicators`}
              >
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <span
                    key={i}
                    className="w-2 h-2 rounded-full bg-green-500 dark:bg-green-400"
                  />
                ))}
              </div>

              {/* Testimonial Content */}
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                "{testimonial.content}"
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
