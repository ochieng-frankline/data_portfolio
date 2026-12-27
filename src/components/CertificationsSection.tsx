import { Award, CheckCircle2 } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import heroBg from "@/assets/hero-bg.jpg";

import certDataAnalytics from "@/assets/DATA ANALYTICS CERT.png";
import certPython from "@/assets/Python cert.png";
import certMachineLearning from "@/assets/MACHINE LEARNING CERT.png";
import certDataScience from "@/assets/DATA SCIENCE CERT.png";
import certAISafari from "@/assets/AI SAFARI CERT.jpg";
import computerScienceDegree from "@/assets/CT_.jpg";
import softWareEngineeringCert from "@/assets/SE_CERT.jpg";

const certifications = [
  {
    title: "Data Science",
    issuer: "ALX Africa",
    yearOfAward: "2026",
    category: "DATA SCIENCE",
    image: certDataScience,
    description:
      "Developed end-to-end data science capabilities, combining programming, statistical analysis, visualization, and predictive modelling.",
    details: [
      "Data cleaning and exploratory analysis",
      "Statistical analysis and visualization",
      "Predictive modelling and machine learning",
    ],
  },

  {
    title: "Data Analytics",
    issuer: "ALX Africa",
    yearOfAward: "2025",
    category: "DATA ANALYSIS",
    image: certDataAnalytics,
    description:
      "Developed practical expertise in extracting, analysing, and visualizing data to uncover business insights and support informed decision-making.",
    details: [
      "SQL and MySQL data querying",
      "Power BI dashboards and reporting",
      "Excel data cleaning and analysis",
    ],
  },
  {
    title: "Python Programming",
    issuer: "ALX Africa",
    yearOfAward: "2025",
    category: "PROGRAMMING",
    image: certPython,
    description:
      "Built a strong foundation in Python programming with practical applications in data manipulation, analysis, and automation.",
    details: [
      "Python, Pandas and NumPy",
      "Data manipulation and processing",
      "Scripting and workflow automation",
    ],
  },
  {
    title: "Machine Learning",
    issuer: "ALX Africa",
    yearOfAward: "2026",
    category: "ARTIFICIAL INTELLIGENCE",
    image: certMachineLearning,
    description:
      "Developed practical machine learning skills, applying predictive algorithms and statistical techniques to real-world datasets.",
    details: [
      "Supervised and unsupervised learning",
      "Model training and evaluation",
      "Feature engineering and Scikit-learn",
    ],
  },

  {
    title: "AI Safari",
    issuer: "Power Learn Project",
    yearOfAward: "4 Weeks",
    category: "ARTIFICIAL INTELLIGENCE",
    image: certAISafari,
    description:
      "Completed a four-week programme covering agentic frameworks, AI automation, prompt engineering, and AI ethics and governance.",
    details: [
      "Agentic Frameworks",
      "AI Automation",
      "Prompt Engineering",
      "AI Ethics and Governance",
    ],
  },
  {
    title: "Software Development",
    issuer: "Power Learn Project Academy",
    yearOfAward: "2024",
    category: "SOFTWARE DEVELOPMENT",
    image: softWareEngineeringCert,
    description:
      "Successfully completed a 16-week Software Development programme covering Python, Web Technologies, Database Management, Dart with Flutter, and Soft Skills, with specialisation in Web Development and Python Development.",
    details: [
      "Python Development",
      "Web Development",
      "Database Management",
      "Dart with Flutter",
    ],
  },
];

const Certifications = () => {
  return (
    <section
      id="certifications"
      className="relative isolate py-24 overflow-hidden scroll-mt-24"
    >
      {/* Shared Background Image */}
      <div
        className="absolute inset-0 -z-20"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      />

      {/* Theme-Aware Background Overlay */}
      <div className="absolute inset-0 -z-10 bg-white/85 dark:bg-[#0b1220]/85 transition-colors duration-300" />

      <div className="container mx-auto max-w-6xl px-4">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-400/30 bg-blue-100/80 dark:bg-slate-700/60 text-blue-700 dark:text-blue-300 text-sm font-medium mb-5">
            <Award size={16} />
            Academic and Professional Development
          </div>

          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-5 text-slate-900 dark:text-white">
            Certifications and <span className="gradient-text">Training</span>
          </h2>

          <p className="text-slate-700 dark:text-slate-300 text-base md:text-lg leading-relaxed">
            My academic background, professional certifications, and specialised
            technical training in Data Analytics, Data Science, Machine
            Learning, Python Programming, and Artificial Intelligence,
            complemented by practical experience in data analysis, predictive
            modelling, and software development.
          </p>

          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto rounded-full mt-6" />
        </div>

        {/* Certification and Academic Qualification Cards */}
        <div className="grid gap-8 md:grid-cols-2">
          {certifications.map((cert) => (
            <Card
              key={cert.title}
              className="group overflow-hidden border border-green-500/50 bg-white/95 dark:bg-[#111923]/95 text-slate-900 dark:text-white rounded-xl hover:border-green-400 transition-all duration-300"
            >
              {/* Full-Width Certificate Image */}
              <div
                className="relative w-full overflow-hidden bg-slate-100 dark:bg-[#182333]"
                onContextMenu={(e) => e.preventDefault()}
                onDragStart={(e) => e.preventDefault()}
              >
                <img
                  src={cert.image}
                  alt={`${cert.title} certificate`}
                  className="block w-full h-auto object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                  draggable={false}
                />
              </div>

              <CardHeader className="px-7 pt-6 pb-4">
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="text-sm font-semibold tracking-wider text-blue-600 dark:text-blue-400">
                    {cert.category}
                  </span>

                  <span className="text-sm text-slate-600 dark:text-slate-300 border border-slate-300 dark:border-slate-600 rounded-full px-3 py-1">
                    {cert.yearOfAward}
                  </span>
                </div>

                <CardTitle className="text-xl font-bold mb-2 text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {cert.title}
                </CardTitle>

                <CardDescription className="text-sm text-slate-600 dark:text-slate-400">
                  Issued by {cert.issuer}
                </CardDescription>
              </CardHeader>

              <CardContent className="px-7 pb-7 space-y-6">
                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {cert.description}
                </p>

                {/* Key Competencies */}
                <div className="border-t border-slate-300 dark:border-slate-700 pt-5">
                  <h4 className="text-xs uppercase tracking-wider font-semibold mb-4 text-slate-800 dark:text-slate-100">
                    Key Competencies
                  </h4>

                  <ul className="space-y-3">
                    {cert.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300"
                      >
                        <CheckCircle2
                          size={16}
                          className="text-blue-600 dark:text-blue-400 shrink-0"
                        />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Closing Statement */}
        <div className="mt-14 text-center">
          <p className="text-sm text-slate-700 dark:text-slate-300">
            Continuously expanding my technical knowledge through academic
            learning, professional development, and hands-on projects.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
