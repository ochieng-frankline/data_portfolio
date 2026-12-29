import { useEffect, useRef, useState } from "react";

import { Card } from "./ui/card";
import heroBg from "@/assets/hero-bg.jpg";

import {
  Database,
  BarChart3,
  ChartColumn,
  BrainCircuit,
  Workflow,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import powerBiIcon from "../assets/icons8-power-bi-2021-48.png";
import pandasIcon from "../assets/icons8-pandas-48.png";
import numpyIcon from "../assets/icons8-numpy-48.png";
import excelIcon from "../assets/icons8-excel-48.png";
import scikitIcon from "../assets/scikit-learn.png";
import mongoIcon from "../assets/icons8-mongodb-48.png";
import mysqlIcon from "../assets/icons8-mysql-48 - Copy.png";
import pythonIcon from "../assets/icons8-python-48.png";
import gitIcon from "../assets/icons8-git-48.png";
import matplotlibIcon from "../assets/Matplotlib.png";
import anacondaIcon from "../assets/Anaconda.png";
import dockerIcon from "../assets/Docker.png";
import azureIcon from "../assets/Azure.png";
import gitHubIcon from "../assets/icons8-github-48.png";
import gitLabIcon from "../assets/GitLab.png";
import vsCodeIcon from "../assets/Visual Studio Code (VS Code).png";
import jupyterIcon from "../assets/Jupyter.png";
import seabornIcon from "../assets/seaborn.png";
import awsIcon from "../assets/AWS.png";
import pytorchIcon from "../assets/PyTorch.png";
import plotlyIcon from "../assets/Ploty.png";
import nltkIcon from "../assets/nltk.png";

type Skill = {
  name: string;
  category: string;
  color: string;
  icon?: string;
  Icon?: LucideIcon;
};

const SkillsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  const skills: Skill[] = [
    // Programming Languages
    {
      name: "Python",
      category: "Programming",
      color: "from-yellow-400 to-orange-400",
      icon: pythonIcon,
    },
    {
      name: "SQL",
      category: "Programming",
      color: "from-blue-500 to-cyan-400",
      Icon: Database,
    },

    // Data Analysis & Processing
    {
      name: "Microsoft Excel",
      category: "Data Analysis",
      color: "from-yellow-400 to-orange-400",
      icon: excelIcon,
    },
    {
      name: "Pandas",
      category: "Data Processing",
      color: "from-blue-600 to-cyan-400",
      icon: pandasIcon,
    },
    {
      name: "NumPy",
      category: "Data Processing",
      color: "from-cyan-500 to-blue-400",
      icon: numpyIcon,
    },

    // Databases
    {
      name: "MySQL",
      category: "Databases",
      color: "from-orange-500 to-red-400",
      icon: mysqlIcon,
    },
    {
      name: "MongoDB",
      category: "Databases",
      color: "from-green-600 to-green-400",
      icon: mongoIcon,
    },

    // Business Intelligence & Visualization
    {
      name: "Microsoft Power BI",
      category: "Business Intelligence",
      color: "from-yellow-400 to-orange-400",
      icon: powerBiIcon,
    },
    {
      name: "Matplotlib",
      category: "Data Visualization",
      color: "from-blue-500 to-cyan-400",
      icon: matplotlibIcon,
    },
    {
      name: "Seaborn",
      category: "Data Visualization",
      color: "from-cyan-500 to-blue-400",
      icon: seabornIcon,
    },
    {
      name: "Plotly",
      category: "Data Visualization",
      color: "from-purple-500 to-blue-400",
      icon: plotlyIcon,
    },

    // Machine Learning
    {
      name: "Scikit-learn",
      category: "Machine Learning",
      color: "from-green-500 to-emerald-400",
      icon: scikitIcon,
    },
    {
      name: "PyTorch",
      category: "Machine Learning",
      color: "from-emerald-500 to-teal-400",
      icon: pytorchIcon,
    },
    {
      name: "NLTK",
      category: "Machine Learning",
      color: "from-teal-500 to-cyan-400",
      icon: nltkIcon,
    },
    // {
    //   name: "Model Evaluation",
    //   category: "Machine Learning",
    //   color: "from-blue-500 to-indigo-400",
    //   Icon: BarChart3,
    // },

    // Tools & Development Environments
    {
      name: "Jupyter Notebook / Lab",
      category: "Development Tools",
      color: "from-orange-500 to-amber-400",
      icon: jupyterIcon,
    },
    {
      name: "Visual Studio Code",
      category: "Development Tools",
      color: "from-blue-500 to-cyan-400",
      icon: vsCodeIcon,
    },
    {
      name: "Anaconda / Conda",
      category: "Development Tools",
      color: "from-green-500 to-emerald-400",
      icon: anacondaIcon,
    },
    {
      name: "Docker",
      category: "Development Tools",
      color: "from-blue-500 to-cyan-400",
      icon: dockerIcon,
    },

    // Cloud Platforms
    {
      name: "AWS",
      category: "Cloud Platforms",
      color: "from-blue-500 to-cyan-400",
      icon: awsIcon,
    },

    // Version Control
    {
      name: "Git",
      category: "Version Control",
      color: "from-orange-500 to-red-400",
      icon: gitIcon,
    },
    {
      name: "GitHub",
      category: "Version Control",
      color: "from-gray-500 to-gray-300",
      icon: gitHubIcon,
    },
    {
      name: "GitLab",
      category: "Version Control",
      color: "from-orange-500 to-red-400",
      icon: gitLabIcon,
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.15 },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative isolate overflow-hidden py-20 px-4 scroll-mt-24"
    >
      {/* Shared Hero Background - Same as Contact Section */}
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

      {/* Section Content */}
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-5 text-slate-900 dark:text-white">
            Skills & <span className="gradient-text">Tools</span>
          </h2>

          <p className="text-slate-700 dark:text-slate-300 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Technical skills, programming languages, data science libraries,
            analytical tools, and development environments I use to analyze
            data, build predictive models, and solve real-world problems.
          </p>

          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto rounded-full mt-6" />
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => {
            const SkillIcon = skill.Icon;

            return (
              <Card
                key={skill.name}
                className="bg-white/90 dark:bg-[#11141c]/95 border border-slate-200 dark:border-[#263449] rounded-2xl p-6 shadow-lg shadow-slate-900/5 dark:shadow-black/20 hover:shadow-xl hover:border-blue-400 dark:hover:border-slate-500 transition-all duration-300"
                style={{
                  animationDelay: `${index * 0.1}s`,
                }}
              >
                {/* Skill Icon and Name */}
                <div className="flex items-center gap-3 mb-5 min-h-10">
                  {skill.icon ? (
                    <img
                      src={skill.icon}
                      alt={`${skill.name} icon`}
                      className="w-9 h-9 object-contain shrink-0"
                    />
                  ) : (
                    SkillIcon && (
                      <SkillIcon
                        size={32}
                        strokeWidth={1.8}
                        className="text-blue-600 dark:text-blue-400 shrink-0"
                      />
                    )
                  )}

                  <div className="min-w-0">
                    <h3 className="font-semibold text-sm text-slate-800 dark:text-slate-100">
                      {skill.name}
                    </h3>

                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                      {skill.category}
                    </p>
                  </div>
                </div>

                {/* Animated Progress Bar */}
                <div className="w-full h-2.5 bg-slate-200 dark:bg-[#202633] rounded-full overflow-hidden">
                  <div
                    className={`h-full w-full rounded-full bg-gradient-to-r ${skill.color} transition-transform duration-[1800ms] ease-out`}
                    style={{
                      transform: isVisible ? "scaleX(1)" : "scaleX(0)",
                      transformOrigin: "left",
                      transitionDelay: `${index * 120}ms`,
                    }}
                  />
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
