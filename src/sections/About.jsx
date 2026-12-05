
import { motion } from "framer-motion";
import {
  GraduationCap,
  ChartNoAxesCombined,
  BrainCircuit,
  Code2,
  Lightbulb,
  Target,
} from "lucide-react";

const focusAreas = [
  {
    icon: ChartNoAxesCombined,
    title: "Data Analytics",
    description:
      "Exploring data, identifying patterns and turning information into actionable insights.",
    color: "#2DD4BF",
  },
  {
    icon: BrainCircuit,
    title: "AI & Machine Learning",
    description:
      "Developing intelligent solutions using machine learning and data-driven approaches.",
    color: "#A78BFA",
  },
  {
    icon: Code2,
    title: "Software Development",
    description:
      "Building responsive applications and practical solutions using modern technologies.",
    color: "#60A5FA",
  },
];

function About() {
  return (
    <section
      id="about"
      className="section-padding relative overflow-hidden"
    >
      <div className="container-custom">

        {/* SECTION HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="text-[#2DD4BF] text-sm
            font-semibold tracking-[0.2em] uppercase">
            Get to know me
          </p>

          <h2 className="section-title mt-4">
            About <span className="gradient-text">Me.</span>
          </h2>

          <p className="text-gray-500 mt-3 max-w-xl">
            A little about my journey, interests and what drives me.
          </p>
        </motion.div>

        {/* ABOUT CONTENT */}
        <div className="grid lg:grid-cols-5 gap-8">

          {/* LEFT: INTRODUCTION */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-3 glass p-7 md:p-10"
          >
            <span className="text-[#2DD4BF] text-sm font-medium">
              WHO I AM
            </span>

            <h3 className="text-2xl md:text-3xl
              font-bold text-white mt-5 leading-snug">
              Curious mind. Analytical thinking.
              <span className="gradient-text">
                {" "}Practical solutions.
              </span>
            </h3>

            <div className="space-y-5 mt-7 body-text">
              <p>
                I'm a Computer Science and Engineering undergraduate
                specializing in Artificial Intelligence and Machine
                Learning at Techno Main Salt Lake.
              </p>

              <p>
                I'm passionate about working at the intersection
                of data analytics, artificial intelligence and
                software development. I enjoy exploring datasets,
                discovering meaningful patterns, building intelligent
                solutions and developing applications that solve
                practical problems.
              </p>

              <p>
                Through academic and personal projects, I've worked
                with Python, SQL, Power BI, machine learning
                technologies and modern web development tools.
              </p>

              <p>
                I'm continuously improving my technical and
                problem-solving skills while exploring opportunities
                to turn ideas into useful, real-world solutions.
              </p>
            </div>

            {/* PERSONAL APPROACH */}
            <div className="grid sm:grid-cols-2 gap-4 mt-9">

              <div className="flex items-start gap-3">
                <Lightbulb
                  size={23}
                  className="text-[#2DD4BF] shrink-0"
                />

                <div>
                  <h4 className="text-white font-semibold text-sm">
                    Continuous Learning
                  </h4>
                  <p className="text-gray-500 text-xs mt-1">
                    Always exploring new technologies and ideas.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Target
                  size={23}
                  className="text-purple-400 shrink-0"
                />

                <div>
                  <h4 className="text-white font-semibold text-sm">
                    Problem Solving
                  </h4>
                  <p className="text-gray-500 text-xs mt-1">
                    Focused on practical and meaningful solutions.
                  </p>
                </div>
              </div>

            </div>
          </motion.div>

          {/* RIGHT: EDUCATION */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-2 flex flex-col gap-5"
          >

            <div className="glass p-7 flex-1">

              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-purple-500/10">
                  <GraduationCap
                    size={25}
                    className="text-purple-400"
                  />
                </div>

                <span className="text-gray-400 text-sm font-medium">
                  EDUCATION
                </span>
              </div>

              <h3 className="text-xl font-bold text-white mt-6">
                B.Tech in Computer Science
              </h3>

              <p className="text-purple-400 text-sm mt-2">
                Artificial Intelligence & Machine Learning
              </p>

              <p className="text-gray-400 text-sm mt-4">
                Techno Main Salt Lake
              </p>

              <p className="text-gray-500 text-xs mt-2">
                2023 – 2027
              </p>

            </div>

            <div className="glass p-7">

              <span className="text-[#2DD4BF] text-sm font-medium">
                MY PROFESSIONAL INTERESTS
              </span>

              <h3 className="text-xl font-bold text-white mt-4">
                Three domains. One goal.
              </h3>

              <p className="text-gray-400 text-sm leading-relaxed mt-3">
                Combining analytical thinking, intelligent
                technologies and software development to create
                useful solutions.
              </p>

              <div className="flex flex-wrap gap-2 mt-5">
                {["Data", "AI / ML", "Development"].map((item) => (
                  <span
                    key={item}
                    className="px-3 py-2 rounded-full
                      bg-white/5 border border-white/10
                      text-gray-300 text-xs"
                  >
                    {item}
                  </span>
                ))}
              </div>

            </div>

          </motion.div>

        </div>

        {/* THREE FOCUS AREAS */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20"
        >

          <div className="mb-8">
            <p className="text-[#2DD4BF] text-sm font-semibold
              tracking-widest uppercase">
              What I work on
            </p>

            <h3 className="text-2xl md:text-3xl
              font-bold text-white mt-3">
              Areas of <span className="gradient-text">Interest</span>
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-5">

            {focusAreas.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  whileHover={{ y: -6 }}
                  className="glass p-6
                    transition-colors duration-300
                    hover:border-white/20"
                >
                  <Icon
                    size={30}
                    style={{ color: item.color }}
                  />

                  <h4 className="text-white text-lg
                    font-semibold mt-5">
                    {item.title}
                  </h4>

                  <p className="text-gray-400 text-sm
                    leading-relaxed mt-3">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}

          </div>

        </motion.div>

      </div>
    </section>
  );
}

export default About;
