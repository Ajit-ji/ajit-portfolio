
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  BarChart3,
  BrainCircuit,
  Code2,
  FolderCode,
} from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Food Delivery Business Analytics Dashboard",
    category: "Data Analytics",
    status: "Completed",
    description:
      "An industry-oriented business analytics project focused on food delivery operations, data transformation, data modeling and interactive business intelligence reporting.",
    technologies: [
      "Power BI",
      "Power Query",
      "Data Modeling",
      "DAX",
    ],
    highlight:
      "Interactive dashboard with business performance KPIs and visual insights.",
    color: "#2DD4BF",
    icon: BarChart3,
  },
  {
    id: 2,
    title: "Customer Churn Analysis",
    category: "Data Analytics",
    status: "Completed",
    description:
      "An end-to-end data analytics project investigating customer churn, retention patterns, revenue loss and customer lifetime value.",
    technologies: [
      "Python",
      "SQL",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
    ],
    highlight:
      "Identified a 28.6% churn rate and analyzed revenue loss and retention trends.",
    color: "#2DD4BF",
    icon: BarChart3,
  },
  {
    id: 3,
    title: "NeuroTune",
    category: "AI / ML",
    status: "In Development",
    description:
      "A student mental wellness platform combining questionnaire-based stress assessment with personalized music and yoga recommendations.",
    technologies: [
      "Python",
      "Machine Learning",
      "React",
      "FastAPI",
      "MongoDB",
    ],
    highlight:
      "Combines stress assessment, personalized recommendations and wellness activities.",
    color: "#A78BFA",
    icon: BrainCircuit,
  },
  {
    id: 4,
    title: "AI-Based Internship Recommendation Engine",
    category: "AI / ML",
    status: "Project Prototype",
    description:
      "A recommendation system designed to suggest relevant internships based on candidate education, skills, sector interests and location preferences.",
    technologies: [
      "Python",
      "FastAPI",
      "RapidFuzz",
      "Recommendation Logic",
    ],
    highlight:
      "Uses fuzzy skill matching, sector matching and location preferences.",
    color: "#A78BFA",
    icon: BrainCircuit,
  },
  {
    id: 5,
    title: "Image Search Engine",
    category: "Development",
    status: "Project",
    description:
      "A web application project focused on searching and displaying image results through a simple user interface.",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
    ],
    highlight:
      "Frontend project focused on search interaction and image presentation.",
    color: "#60A5FA",
    icon: Code2,
  },
  {
    id: 6,
    title: "Zerodha Website Clone",
    category: "Development",
    status: "Project",
    description:
      "A website recreation inspired by an online stock trading platform, focused on frontend layout and interface development.",
    technologies: [
      "Web Development",
      "Frontend",
    ],
    highlight:
      "Recreated a trading-platform-inspired web interface.",
    color: "#60A5FA",
    icon: Code2,
  },
];

const filters = [
  "All Projects",
  "Data Analytics",
  "AI / ML",
  "Development",
];

function Projects() {
  const [activeFilter, setActiveFilter] = useState("All Projects");

  const filteredProjects =
    activeFilter === "All Projects"
      ? projects
      : projects.filter(
          (project) => project.category === activeFilter
        );

  return (
    <section
      id="projects"
      className="section-padding relative overflow-hidden"
    >
      <div className="container-custom">

        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="text-[#2DD4BF] text-sm font-semibold
            tracking-[0.2em] uppercase">
            My work & creations
          </p>

          <h2 className="section-title mt-4">
            Featured <span className="gradient-text">Projects.</span>
          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl
            text-sm md:text-base leading-relaxed">
            A collection of projects where I apply analytical
            thinking, machine learning and software development
            to solve practical problems.
          </p>
        </motion.div>

        {/* FILTER BUTTONS */}
        <div className="flex flex-wrap gap-3 mb-10">

          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2.5 rounded-full text-sm
                font-medium border transition-all duration-300
                ${
                  activeFilter === filter
                    ? "bg-[#20BFA9] text-white border-[#20BFA9]"
                    : "bg-white/[0.03] text-gray-400 border-white/10 hover:border-[#2DD4BF] hover:text-white"
                }`}
            >
              {filter}
            </button>
          ))}

        </div>

        {/* PROJECT COUNT */}
        <p className="text-gray-500 text-xs mb-6">
          Showing {filteredProjects.length} projects
        </p>

        {/* PROJECT GRID */}
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >

          <AnimatePresence mode="popLayout">

            {filteredProjects.map((project) => {
              const Icon = project.icon;

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="glass p-6 flex flex-col
                    hover:border-white/25
                    transition-all duration-300
                    group"
                >

                  {/* CARD TOP */}
                  <div className="flex items-center
                    justify-between"
                  >

                    <div
                      className="p-3 rounded-xl"
                      style={{
                        backgroundColor: `${project.color}15`,
                      }}
                    >
                      <Icon
                        size={25}
                        style={{ color: project.color }}
                      />
                    </div>

                    <span className="text-gray-500 text-xs">
                      PROJECT / 0{project.id}
                    </span>

                  </div>

                  {/* CATEGORY */}
                  <p
                    className="text-xs font-semibold mt-6"
                    style={{ color: project.color }}
                  >
                    {project.category}
                  </p>

                  {/* TITLE */}
                  <h3 className="text-white text-xl
                    font-bold mt-2 leading-snug"
                  >
                    {project.title}
                  </h3>

                  {/* STATUS */}
                  <div className="mt-3">
                    <span className="inline-flex px-3 py-1
                      rounded-full bg-white/[0.05]
                      border border-white/10
                      text-gray-400 text-xs"
                    >
                      {project.status}
                    </span>
                  </div>

                  {/* DESCRIPTION */}
                  <p className="text-gray-400 text-sm
                    leading-relaxed mt-5"
                  >
                    {project.description}
                  </p>

                  {/* HIGHLIGHT */}
                  <div className="mt-5 p-3 rounded-xl
                    bg-white/[0.03] border border-white/[0.06]"
                  >
                    <p className="text-gray-300 text-xs
                      leading-relaxed"
                    >
                      <span style={{ color: project.color }}>
                        Key highlight:{" "}
                      </span>
                      {project.highlight}
                    </p>
                  </div>

                  {/* TECHNOLOGIES */}
                  <div className="mt-6">
                    <p className="text-gray-500 text-xs
                      uppercase tracking-widest mb-3"
                    >
                      Tech Stack
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1.5
                            rounded-md bg-white/[0.04]
                            border border-white/10
                            text-gray-400 text-xs"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* BOTTOM */}
                  <div className="flex items-center
                    justify-between mt-auto pt-6 mt-6
                    border-t border-white/10"
                  >
                    <span className="text-gray-500 text-xs">
                      Ajit Prasad
                    </span>

                    <ArrowUpRight
                      size={19}
                      className="text-gray-500
                        group-hover:text-[#2DD4BF]
                        transition-colors"
                    />
                  </div>

                </motion.article>
              );
            })}

          </AnimatePresence>

        </motion.div>

        {/* BOTTOM MESSAGE */}
        <div className="mt-14 text-center">
          <FolderCode
            size={30}
            className="text-[#2DD4BF] mx-auto mb-4"
          />

          <p className="text-gray-400 text-sm">
            Every project is an opportunity to learn,
            experiment and build something meaningful.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Projects;
