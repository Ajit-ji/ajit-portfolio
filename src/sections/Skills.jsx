import { motion } from "framer-motion";
import {
  ChartNoAxesCombined,
  BrainCircuit,
  Code2,
  Terminal,
  ArrowUpRight,
} from "lucide-react";

const skillGroups = [
  {
    id: "analytics",
    number: "01",
    title: "Data Analytics & BI",
    subtitle: "Turning data into actionable insights",
    description:
      "Working with data cleaning, exploration, visualization and business intelligence.",
    icon: ChartNoAxesCombined,
    color: "#2DD4BF",
    background: "bg-[#10201E]",
    skills: [
      "Python",
      "SQL",
      "Excel",
      "Power BI",
      "NumPy",
      "Pandas",
      "Matplotlib",
      "Seaborn",
    ],
  },
  {
    id: "aiml",
    number: "02",
    title: "AI & Machine Learning",
    subtitle: "Building intelligent solutions",
    description:
      "Exploring machine learning, recommendation systems and AI-powered applications.",
    icon: BrainCircuit,
    color: "#A78BFA",
    background: "bg-[#1C1627]",
    skills: [
      "Scikit-learn",
      "TensorFlow",
      "Keras",
      "NLP",
      "Recommendation Systems",
      "OpenCV",
      "MediaPipe",
    ],
  },
  {
    id: "development",
    number: "03",
    title: "Web Development",
    subtitle: "Creating practical applications",
    description:
      "Building responsive interfaces, backend services and full-stack applications.",
    icon: Code2,
    color: "#60A5FA",
    background: "bg-[#121D2C]",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "FastAPI",
      "MongoDB",
      "Mongoose",
    ],
  },
  {
    id: "tools",
    number: "04",
    title: "Programming & Tools",
    subtitle: "Development and problem solving",
    description:
      "Using programming languages and development tools to build and manage projects.",
    icon: Terminal,
    color: "#C084FC",
    background: "bg-[#1B1922]",
    skills: [
      "C++",
      "Python",
      "Git",
      "GitHub",
      "VS Code",
      "Jupyter Notebook",
      "REST APIs",
    ],
  },
];

function Skills() {
  return (
    <section
      id="skills"
      className="section-padding relative overflow-hidden"
    >
      <div className="container-custom">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-10 md:mb-12"
        >
          <p className="text-[#2DD4BF] text-xs md:text-sm font-semibold
            tracking-[0.2em] uppercase"
          >
            My technical toolkit
          </p>

          <h2 className="section-title mt-3">
            Skills & <span className="gradient-text">Technologies.</span>
          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl
            text-sm md:text-base leading-relaxed"
          >
            A collection of technologies, programming languages
            and tools I've worked with across data analytics,
            artificial intelligence and software development.
          </p>
        </motion.div>

        {/* Skill cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.article
                key={group.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                whileHover={{ y: -4 }}
                className="glass min-w-0 p-6 md:p-7 lg:p-8
                  flex flex-col transition-all duration-300
                  hover:border-white/20"
              >
                {/* Card heading */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4 min-w-0">
                    <div className={`p-3 rounded-xl shrink-0 ${group.background}`}>
                      <Icon
                        size={25}
                        style={{ color: group.color }}
                      />
                    </div>

                    <div className="min-w-0">
                      <p className="text-gray-500 text-[11px]
                        tracking-[0.15em]"
                      >
                        {group.number} / CATEGORY
                      </p>

                      <h3 className="text-white font-bold
                        text-base md:text-lg mt-1"
                      >
                        {group.title}
                      </h3>
                    </div>
                  </div>

                  <ArrowUpRight
                    size={20}
                    className="shrink-0"
                    style={{ color: group.color }}
                  />
                </div>

                {/* Description */}
                <div className="mt-6">
                  <p className="text-gray-300 text-sm font-medium">
                    {group.subtitle}
                  </p>

                  <p className="text-gray-500 text-sm
                    leading-relaxed mt-2"
                  >
                    {group.description}
                  </p>
                </div>

                {/* Divider */}
                <div className="border-t border-white/10 my-6" />

                {/* Skills */}
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-2 rounded-lg
                        bg-white/[0.04]
                        border border-white/10
                        text-gray-300 text-xs md:text-sm
                        hover:border-white/30
                        hover:text-white transition-all duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom message */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-8 md:mt-10 text-center"
        >
          <p className="text-gray-500 text-sm">
            Always learning. Always building.
            <span className="text-[#2DD4BF]">
              {" "}Always improving.
            </span>
          </p>
        </motion.div>

      </div>
    </section>
  );
}

export default Skills;