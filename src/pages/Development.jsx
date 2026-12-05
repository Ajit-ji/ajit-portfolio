import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Code2,
  Globe,
  Image,
  Layout,
  CheckCircle2,
  Smartphone,
  Layers,
} from "lucide-react";
import { Link } from "react-router-dom";

const projects = [
  {
    number: "01",
    title: "Image Search Engine",
    subtitle: "Web-Based Image Search Application",
    status: "Completed",
    description:
      "A frontend web application that provides an interface for searching and exploring images. Built to practice JavaScript, responsive UI development and API-based application workflows.",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
    ],
    features: [
      "Created a clean image-search interface.",
      "Implemented user input for image search queries.",
      "Displayed image results in a visual layout.",
      "Practiced JavaScript-based DOM interaction.",
      "Focused on a simple and user-friendly experience.",
    ],
    icon: Image,
    accent: "text-[#2DD4BF]",
    glow: "bg-teal-500/10",
  },
  {
    number: "02",
    title: "Zerodha Website Clone",
    subtitle: "Frontend Website Development",
    status: "Completed",
    description:
      "A frontend recreation of the Zerodha website, developed to practice webpage structure, styling, reusable UI sections and responsive web design.",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "Bootstrap",
    ],
    features: [
      "Recreated key sections of a financial services website.",
      "Practiced structured layouts and page composition.",
      "Used CSS to style navigation and content sections.",
      "Focused on consistent spacing and visual hierarchy.",
      "Built a frontend demonstration rather than a live trading platform.",
    ],
    icon: Layout,
    accent: "text-purple-400",
    glow: "bg-purple-500/10",
  },
];

function Development() {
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
            <div className="p-3 rounded-xl bg-teal-500/10">
              <Code2 size={25} className="text-[#2DD4BF]" />
            </div>

            <span className="text-[#2DD4BF] text-sm font-semibold
              uppercase tracking-[0.2em]">
              Development Work
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-white">
            Software Development{" "}
            <span className="gradient-text">Projects.</span>
          </h1>

          <p className="text-gray-400 mt-6 leading-relaxed">
            Building interactive web experiences with a focus
            on frontend development, responsive layouts and
            practical application design.
          </p>
        </motion.div>

        {/* Overview cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
          {[
            {
              icon: Code2,
              label: "Development",
              value: "Frontend Engineering",
            },
            {
              icon: Globe,
              label: "Web Technologies",
              value: "HTML, CSS & JavaScript",
            },
            {
              icon: Smartphone,
              label: "Design",
              value: "Responsive Interfaces",
            },
            {
              icon: Layers,
              label: "Focus",
              value: "UI & User Experience",
            },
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

                <p className="text-gray-500 text-xs">
                  {item.label}
                </p>

                <h3 className="text-white font-semibold mt-1">
                  {item.value}
                </h3>
              </motion.div>
            );
          })}
        </div>

        {/* Project cards */}
        <div className="space-y-10">
          {projects.map((project) => {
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
                {/* Project heading */}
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
                        {project.subtitle}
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

                {/* Description */}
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
                    Key Features & Implementation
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
              </motion.article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-20">
          <p className="text-gray-400 mb-5">
            Explore my data analytics work.
          </p>

          <Link
            to="/projects/data-analytics"
            className="btn-primary inline-flex"
          >
            Explore Data Analytics Projects
            <ArrowUpRight size={17} />
          </Link>
        </div>

      </div>
    </main>
  );
}

export default Development;