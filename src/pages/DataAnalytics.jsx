import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  BarChart3,
  Database,
  TrendingUp,
  Users,
  CheckCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";

const projects = [
  {
    number: "01",
    title: "Food Delivery Business Analytics Dashboard",
    category: "Business Intelligence",
    status: "Completed",
    description:
      "An industry-oriented Power BI dashboard designed to analyze food delivery business performance across customers, restaurants, orders and delivery operations.",
    technologies: [
      "Power BI",
      "Power Query",
      "DAX",
      "Data Modeling",
      "Data Visualization",
    ],
    features: [
      "Built an interactive multi-page dashboard.",
      "Created Executive Overview, Customer Analytics, Restaurant Performance and Delivery Insights pages.",
      "Performed data cleaning and transformation using Power Query.",
      "Built a relational data model using Orders, Customers, Restaurants and Date tables.",
      "Developed KPIs for revenue growth, YTD performance, repeat customers, restaurant ratings and revenue per restaurant.",
    ],
    icon: BarChart3,
    accent: "text-[#2DD4BF]",
    glow: "bg-teal-500/10",
  },
  {
    number: "02",
    title: "Customer Churn Analysis",
    category: "Data Analytics",
    status: "Completed",
    description:
      "An end-to-end analysis of customer subscription data to understand churn behaviour, retention patterns and revenue impact using Python, SQL and Excel.",
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "SQLite",
      "Matplotlib",
      "Seaborn",
      "Excel",
    ],
    features: [
      "Cleaned and transformed customer data using Pandas.",
      "Performed exploratory data analysis to identify churn patterns.",
      "Analyzed churn across subscription plans, locations and customer tenure.",
      "Identified higher churn among basic-plan and monthly subscribers.",
      "Created an interactive Excel dashboard to present business insights.",
    ],
    metrics: [
      { label: "Churn Rate", value: "28.6%" },
      { label: "Retention Rate", value: "71.4%" },
      { label: "Revenue Loss", value: "18%" },
    ],
    icon: TrendingUp,
    accent: "text-purple-400",
    glow: "bg-purple-500/10",
  },
];

function DataAnalytics() {
  return (
    <main className="min-h-screen pt-28 pb-20">
      <div className="container-custom">

        {/* Back navigation */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-gray-400
          hover:text-[#2DD4BF] transition-colors text-sm mb-10"
        >
          <ArrowLeft size={17} />
          Back to Home
        </Link>

        {/* Page heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-16"
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="p-3 rounded-xl bg-[#2DD4BF]/10">
              <BarChart3 size={25} className="text-[#2DD4BF]" />
            </div>

            <span className="text-[#2DD4BF] text-sm font-semibold
              uppercase tracking-[0.2em]">
              My Work
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-white">
            Data Analytics{" "}
            <span className="gradient-text">Projects.</span>
          </h1>

          <p className="text-gray-400 mt-6 leading-relaxed">
            Turning raw data into meaningful insights through
            data cleaning, exploratory analysis, SQL and
            interactive business intelligence dashboards.
          </p>
        </motion.div>

        {/* Skills overview */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
          {[
            { icon: Database, label: "Data Processing", value: "Python & SQL" },
            { icon: BarChart3, label: "Visualization", value: "Power BI & Excel" },
            { icon: TrendingUp, label: "Analysis", value: "EDA & Insights" },
            { icon: Users, label: "Business Focus", value: "Customer Analytics" },
          ].map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass p-5"
              >
                <Icon size={22} className="text-[#2DD4BF] mb-4" />
                <p className="text-gray-500 text-xs">{item.label}</p>
                <h3 className="text-white font-semibold mt-1">
                  {item.value}
                </h3>
              </motion.div>
            );
          })}
        </div>

        {/* Project cards */}
        <div className="space-y-10">
          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.article
                key={project.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="glass p-6 md:p-9"
              >
                <div className="flex flex-col md:flex-row
                  md:items-start justify-between gap-5"
                >
                  <div className="flex items-start gap-4">
                    <div className={`p-4 rounded-2xl ${project.glow}`}>
                      <Icon size={28} className={project.accent} />
                    </div>

                    <div>
                      <p className="text-gray-500 text-xs tracking-widest">
                        PROJECT {project.number}
                      </p>

                      <h2 className="text-xl md:text-2xl
                        font-bold text-white mt-2"
                      >
                        {project.title}
                      </h2>

                      <p className="text-[#2DD4BF] text-sm mt-2">
                        {project.category}
                      </p>
                    </div>
                  </div>

                  <span className="text-xs text-green-400
                    border border-green-400/20 bg-green-400/10
                    rounded-full px-3 py-2 w-fit"
                  >
                    {project.status}
                  </span>
                </div>

                <p className="text-gray-400 leading-relaxed mt-7">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mt-7">
                  <h3 className="text-white font-semibold text-sm mb-3">
                    Technologies Used
                  </h3>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs text-gray-300
                        bg-white/[0.05] border border-white/10
                        rounded-lg px-3 py-2"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div className="mt-8">
                  <h3 className="text-white font-semibold text-sm mb-4">
                    Key Work & Contributions
                  </h3>

                  <div className="grid md:grid-cols-2 gap-4">
                    {project.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-start gap-3"
                      >
                        <CheckCircle2
                          size={17}
                          className="text-[#2DD4BF] shrink-0 mt-0.5"
                        />
                        <p className="text-gray-400 text-sm leading-relaxed">
                          {feature}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Metrics */}
                {project.metrics && (
                  <div className="grid grid-cols-1 sm:grid-cols-3
                    gap-4 mt-9 pt-7 border-t border-white/10"
                  >
                    {project.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="bg-white/[0.03] rounded-xl p-5"
                      >
                        <p className="text-gray-500 text-xs">
                          {metric.label}
                        </p>
                        <p className="text-2xl font-bold
                          text-white mt-2"
                        >
                          {metric.value}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-20">
          <p className="text-gray-400 mb-5">
            Interested in my other areas of work?
          </p>

          <Link
            to="/projects/ai-ml"
            className="btn-primary inline-flex"
          >
            Explore AI & ML Projects
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </main>
  );
}

export default DataAnalytics;