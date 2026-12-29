import {
  ExternalLink,
  Github,
  BarChart3,
  TrendingUp,
  Users,
  Sprout,
  Headset,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import heroBg from "@/assets/hero-bg.jpg";

// Portfolio projects and their analytical tools
const projects = [
  {
    title: "E-commerce Sales Performance and Customer Behaviour Analysis",
    description:
      "Analyzed e-commerce sales data using Excel, MySQL, and Power BI to examine revenue trends, product performance, customer behaviour, marketing channels, and refunds.",
    highlights: [
      "Prepared and cleaned six datasets",
      "Queried sales and customer data using MySQL",
      "Built an interactive Power BI dashboard",
    ],
    technologies: ["Excel", "MySQL", "Power BI", "Data Analysis"],
    github:
      "https://github.com/ochieng-frankline/ecommerce-sales-performance-customer-behaviour-analysis",
    icon: BarChart3,
  },
  {
    title: "Sales and Demand Forecasting Model",
    description:
      "Developed a sales forecasting model using historical sales data, trend analysis, seasonality, and time-based features to evaluate future sales patterns.",
    highlights: [
      "Compared baseline and seasonal forecasting models",
      "Applied chronological train-test splitting",
      "Reduced MAE by approximately 11.4%",
    ],
    technologies: ["Python", "Pandas", "Scikit-learn", "Machine Learning"],
    github: "https://github.com/Oyoo-Frankline/Sales-Demand-Forecasting-Model",
    icon: TrendingUp,
  },
  {
    title: "Marketing Campaign Performance Dashboard",
    description:
      "Analyzed marketing campaign data to evaluate campaign performance, customer segmentation, and subscription trends using Python, SQL, and Power BI.",
    highlights: [
      "Explored campaign performance indicators",
      "Analyzed customer segments and subscription trends",
      "Developed interactive Power BI visualizations",
    ],
    technologies: ["Python", "MySQL", "Power BI", "DAX", "Pandas"],
    github:
      "https://github.com/Oyoo-Frankline/Marketing-Campaign-Analytics-and-Dashboard",
    icon: Users,
  },
  {
    title: "Customer Churn Analysis Dashboard",
    description:
      "Explored customer data to identify churn patterns and retention factors through data preparation, SQL analysis, and Power BI dashboards.",
    highlights: [
      "Analyzed customer churn patterns",
      "Developed retention-focused KPIs",
      "Visualized customer behaviour and churn indicators",
    ],
    technologies: ["Python", "SQL", "Power BI", "DAX"],
    github: "https://github.com/Oyoo-Frankline/Customer_Retention_Analysis",
    icon: BarChart3,
  },
  {
    title: "Support Ticket Classification and Prioritization",
    description:
      "Built a machine learning model to classify customer support tickets and predict their priority using natural language processing techniques.",
    highlights: [
      "Applied TF-IDF text vectorization",
      "Trained a Logistic Regression classifier",
      "Evaluated performance using classification metrics",
    ],
    technologies: ["Python", "Pandas", "Scikit-learn", "NLTK", "NLP"],
    github:
      "https://github.com/Oyoo-Frankline/Support-Ticket-Classification-Model",
    icon: Headset,
  },
  {
    title: "Crop Yield Prediction Model",
    description:
      "Developed a machine learning model to predict crop yield using agricultural and environmental variables, including rainfall, temperature, fertilizer, and pesticide usage.",
    highlights: [
      "Performed exploratory data analysis",
      "Applied Multiple Linear Regression",
      "Evaluated model performance using MSE, RMSE, and R²",
    ],
    technologies: ["Python", "Pandas", "Scikit-learn", "Machine Learning"],
    github: "https://github.com/Oyoo-Frankline/Crop_Yield_Prediction_Model",
    icon: Sprout,
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative isolate py-20 md:py-24 px-4 overflow-hidden scroll-mt-24"
    >
      {/* Background Image */}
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

      <div className="container mx-auto max-w-7xl">
        {/* Projects Section Introduction */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">
            Portfolio
          </span>

          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mt-3 mb-5 text-slate-900 dark:text-white">
            Featured Projects
          </h2>

          <p className="text-base md:text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
            A selection of practical projects showcasing my work in data
            analysis, business intelligence, machine learning, and predictive
            analytics.
          </p>
        </div>

        {/* Portfolio Project Collection */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
          {projects.map((project) => {
            const Icon = project.icon;

            return (
              <Card
                key={project.title}
                className="group flex flex-col bg-white/95 dark:bg-[#111923]/95 border border-green-500/50 text-slate-900 dark:text-white rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:border-blue-400 hover:shadow-xl hover:shadow-blue-950/20"
              >
                {/* Project Title and Description */}
                <CardHeader className="pb-3">
                  <div className="w-12 h-12 rounded-lg bg-blue-500/10 border border-slate-200 dark:border-[#263449] flex items-center justify-center mb-4 group-hover:bg-blue-500/20 transition-colors duration-300">
                    <Icon className="w-6 h-6 text-blue-600 dark:text-blue-400 group-hover:!text-green-500 transition-colors duration-300" />
                  </div>

                  <CardTitle className="text-xl font-semibold leading-snug text-slate-900 dark:text-white">
                    {project.title}
                  </CardTitle>

                  <CardDescription className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-2">
                    {project.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="flex flex-col flex-1">
                  {/* Main Project Contributions */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-100 mb-3">
                      Key Highlights
                    </h4>

                    <ul className="space-y-2">
                      {project.highlights.map((highlight, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
                        >
                          <span className="text-blue-600 dark:text-blue-400 mt-0.5 shrink-0">
                            •
                          </span>

                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies and Analytical Tools */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="text-xs font-medium px-3 py-1.5 rounded-full bg-slate-100 dark:bg-[#0b1220] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-[#263449] hover:border-blue-400/60 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  {/* Project Repository Link */}
                  <div className="mt-auto pt-4 border-t border-slate-200 dark:border-[#263449]">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400 px-3 py-2 rounded-lg transition-all duration-300 hover:!bg-green-500 hover:!text-black"
                    >
                      <Github className="w-4 h-4" />
                      View on GitHub
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Link to Complete Project Repository Collection */}
        <div className="text-center mt-14">
          <a
            href="https://github.com/Oyoo-Frankline"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white/90 dark:bg-[#111923] border border-slate-200 dark:border-[#263449] text-slate-900 dark:text-white text-sm font-semibold transition-all duration-300 hover:!bg-green-500 hover:!text-black hover:!border-green-500"
          >
            <Github className="w-5 h-5" />
            Explore All Projects
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
