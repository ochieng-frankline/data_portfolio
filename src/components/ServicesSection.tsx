import {
  BarChart3,
  Database,
  TrendingUp,
  PieChart,
  LineChart,
  Brain,
  Code2,
  Search,
  Workflow,
  Target,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const Services = () => {
  const services = [
    {
      icon: <BarChart3 className="w-10 h-10 text-accent" />,
      title: "Data Analysis",
      description:
        "Transform raw datasets into meaningful insights by identifying patterns, trends, relationships, and opportunities that support informed decisions.",
      features: [
        "Exploratory Data Analysis (EDA)",
        "Data Cleaning and Preparation",
        "Statistical Analysis",
        "Trend and Performance Analysis",
      ],
    },
    {
      icon: <PieChart className="w-10 h-10 text-accent" />,
      title: "Business Intelligence",
      description:
        "Develop interactive dashboards and analytical reports that help businesses monitor performance and make data-informed decisions.",
      features: [
        "Power BI Dashboards",
        "DAX Measures and Calculations",
        "KPI Monitoring",
        "Business Performance Reporting",
      ],
    },
    {
      icon: <Database className="w-10 h-10 text-accent" />,
      title: "SQL & Database Analytics",
      description:
        "Extract, manipulate, and analyse structured data using SQL to uncover business insights and support analytical workflows.",
      features: [
        "Advanced SQL Queries",
        "MySQL Database Management",
        "Data Extraction and Transformation",
        "Joins, CTEs and Window Functions",
      ],
    },
    {
      icon: <Brain className="w-10 h-10 text-accent" />,
      title: "Machine Learning",
      description:
        "Apply machine learning algorithms to historical data to identify patterns, make predictions, and solve real-world problems.",
      features: [
        "Predictive Modelling",
        "Classification and Regression",
        "Feature Engineering",
        "Model Training and Evaluation",
      ],
    },
    {
      icon: <LineChart className="w-10 h-10 text-accent" />,
      title: "Data Visualization",
      description:
        "Translate complex analytical findings into clear, compelling visualizations that communicate insights effectively.",
      features: [
        "Interactive Data Visualizations",
        "Statistical Charts and Graphs",
        "Dashboard Development",
        "Data Storytelling",
      ],
    },
    {
      icon: <Code2 className="w-10 h-10 text-accent" />,
      title: "Python for Data Science",
      description:
        "Leverage Python and its data science ecosystem to automate analytical tasks, process datasets, and develop data-driven solutions.",
      features: [
        "Python Programming",
        "Pandas and NumPy",
        "Data Processing and Automation",
        "Scikit-learn Modelling",
      ],
    },
  ];

  return (
    <section
      id="services"
      className="py-24 bg-background relative overflow-hidden"
    >
      <div className="container mx-auto max-w-7xl px-4">
        {/* Section Introduction */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 text-primary text-sm font-medium mb-5">
            <Workflow size={16} />
            Technical Expertise
          </div>

          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-5">
            What I <span className="gradient-text">Do</span>
          </h2>

          <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
            I combine data analytics, programming, statistical methods, and
            machine learning to transform complex datasets into actionable
            insights and practical solutions.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card
              key={service.title}
              className="group relative overflow-hidden border border-green-500/50 bg-card hover:border-green-400 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <CardHeader className="p-6">
                <div className="flex items-center justify-between mb-5">
                  <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                    {service.icon}
                  </div>

                  <span className="text-sm font-semibold text-muted-foreground/50">
                    0{index + 1}
                  </span>
                </div>

                <CardTitle className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {service.title}
                </CardTitle>

                <CardDescription className="text-sm leading-relaxed min-h-[80px]">
                  {service.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="px-6 pb-6">
                <div className="border-t border-border/60 pt-5">
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-foreground mb-4">
                    Core Capabilities
                  </h4>

                  <ul className="space-y-3">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-3 text-sm text-muted-foreground"
                      >
                        <CheckCircle2
                          size={16}
                          className="text-accent shrink-0"
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Closing Statement */}
        <div className="mt-16 text-center max-w-2xl mx-auto">
          <p className="text-muted-foreground leading-relaxed">
            {/* From data extraction and preparation to advanced analytics and
                predictive modelling, I enjoy building solutions that turn data into
                meaningful results. */}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Services;
