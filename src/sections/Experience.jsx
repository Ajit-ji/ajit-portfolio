import { motion } from "framer-motion";
import {
  Code2,
  Building2,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

const experiences = [
  {
    id: 1,
    company: "Apna College",
    role: "Assistant MERN Stack Tutor",
    type: "Internship",
    status: "Previous Experience",
    icon: Code2,
    color: "#2DD4BF",
    description:
      "Supported students in learning MERN stack development by explaining technical concepts, resolving coding doubts and guiding practical learning.",
    responsibilities: [
      "Assisted students with MongoDB, Express.js, React.js and Node.js.",
      "Explained JavaScript and full-stack development concepts.",
      "Resolved coding doubts and helped students understand technical problems.",
      "Supported practical learning and project guidance.",
    ],
    technologies: [
      "JavaScript",
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
  },
  {
    id: 2,
    company: "Cognizant",
    role: "Programmer Analyst Trainee",
    type: "Career Milestone",
    status: "Selected · LOI Accepted",
    icon: Building2,
    color: "#A78BFA",
    description:
      "Selected for the Cognizant GenC role under the AI & Data Analytics NPN program.",
    responsibilities: [
      "Selected for the Programmer Analyst Trainee designation.",
      "Accepted the Letter of Intent (LOI).",
      "Python programming track.",
    ],
    technologies: [
      "Python",
      "AI & Data Analytics",
    ],
    note:
      "Joining and employment have not yet started. This entry represents a selection milestone, not completed work experience.",
  },
];

function Experience() {
  return (
    <section
      id="experience"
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
            My professional journey
          </p>

          <h2 className="section-title mt-3">
            Experience &{" "}
            <span className="gradient-text">
              Career Journey.
            </span>
          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl
            text-sm md:text-base leading-relaxed"
          >
            My professional experience, learning journey
            and milestones as I grow in technology.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-5xl mx-auto">

          {/* Timeline line */}
          <div
            className="absolute left-5 md:left-6 top-8 bottom-12
            w-px bg-gradient-to-b
            from-[#2DD4BF] via-purple-500 to-transparent"
          />

          <div className="space-y-7 md:space-y-9">
            {experiences.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.12,
                  }}
                  className="relative pl-14 md:pl-16"
                >
                  {/* Timeline icon */}
                  <div
                    className="absolute left-0 top-6
                    w-10 h-10 md:w-12 md:h-12
                    rounded-full bg-[#111318]
                    border border-white/10
                    flex items-center justify-center z-10"
                  >
                    <Icon
                      size={20}
                      style={{ color: item.color }}
                    />
                  </div>

                  {/* Experience card */}
                  <motion.article
                    whileHover={{ y: -3 }}
                    className="glass p-6 md:p-8 lg:p-9
                      transition-all duration-300
                      hover:border-white/20"
                  >
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row
                      sm:items-start sm:justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <p
                          className="text-sm font-semibold"
                          style={{ color: item.color }}
                        >
                          {item.company}
                        </p>

                        <h3 className="text-xl md:text-2xl
                          font-bold text-white mt-2"
                        >
                          {item.role}
                        </h3>

                        <p className="text-gray-500 text-sm mt-2">
                          {item.type}
                        </p>
                      </div>

                      <span
                        className="px-3 py-2 rounded-full
                        bg-white/[0.05] border border-white/10
                        text-xs font-medium w-fit shrink-0"
                        style={{ color: item.color }}
                      >
                        {item.status}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-gray-400 text-sm
                      leading-relaxed mt-6 max-w-3xl"
                    >
                      {item.description}
                    </p>

                    {/* Responsibilities */}
                    <div className="mt-7">
                      <h4 className="text-white text-sm
                        font-semibold mb-4"
                      >
                        {item.id === 1
                          ? "Key Responsibilities"
                          : "Selection Details"}
                      </h4>

                      <div className="grid md:grid-cols-2 gap-x-8 gap-y-4">
                        {item.responsibilities.map((responsibility) => (
                          <div
                            key={responsibility}
                            className="flex items-start gap-3"
                          >
                            <CheckCircle2
                              size={17}
                              className="mt-0.5 shrink-0"
                              style={{ color: item.color }}
                            />

                            <p className="text-gray-400 text-sm
                              leading-relaxed"
                            >
                              {responsibility}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Technology tags */}
                    <div className="mt-7">
                      <p className="text-gray-500 text-xs
                        uppercase tracking-widest mb-3"
                      >
                        Technologies / Focus
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {item.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-2 rounded-lg
                              bg-white/[0.04]
                              border border-white/10
                              text-gray-300 text-xs"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Cognizant status note */}
                    {item.note && (
                      <div className="mt-6 p-4 md:p-5 rounded-xl
                        bg-purple-500/[0.06]
                        border border-purple-400/15"
                      >
                        <p className="text-purple-300 text-xs
                          leading-relaxed"
                        >
                          {item.note}
                        </p>
                      </div>
                    )}

                    {/* Card footer */}
                    <div className="flex items-center
                      justify-between mt-7 pt-5
                      border-t border-white/10"
                    >
                      <span className="text-gray-500 text-xs">
                        {item.company}
                      </span>

                      <ArrowUpRight
                        size={18}
                        style={{ color: item.color }}
                      />
                    </div>
                  </motion.article>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}

export default Experience;