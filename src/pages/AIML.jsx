import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  BrainCircuit,
  Activity,
  Sparkles,
  CheckCircle2,
  Database,
  Code2,
  Lightbulb,
} from "lucide-react";
import { Link } from "react-router-dom";

const projects = [
  {
    number: "01",
    title: "NeuroTune",
    subtitle: "Student Mental Wellness Platform",
    status: "In Development",
    description:
      "A student-focused mental wellness platform designed to assess self-reported stress levels and suggest suitable activities such as music therapy and yoga. The project combines a questionnaire-based assessment with personalized recommendations.",
    technologies: [
      "Python",
      "Machine Learning",
      "React",
      "FastAPI",
      "MongoDB",
      "JavaScript",
    ],
    features: [
      "Questionnaire-based student stress assessment.",
      "Stress classification and recommendation workflow.",
      "Music therapy recommendations and playback interface.",
      "Yoga therapy recommendations and video interface.",
      "Student feedback collection after therapy activities.",
      "Student assessment history and personalized activity direction.",
    ],
    icon: BrainCircuit,
    accent: "text-purple-400",
    glow: "bg-purple-500/10",
  },
  {
    number: "02",
    title: "AI-Based Internship Recommendation Engine",
    subtitle: "PM Internship Scheme",
    status: "Prototype",
    description:
      "A recommendation prototype designed to help candidates discover relevant internship opportunities based on their education, skills, sector interests and location preferences.",
    technologies: [
      "Python",
      "FastAPI",
      "RapidFuzz",
      "Pandas",
      "Recommendation Logic",
      "Streamlit",
    ],
    features: [
      "Accepts candidate education and skill information.",
      "Matches candidate skills with internship requirements.",
      "Uses fuzzy matching to identify related skills.",
      "Considers sector interests and location preferences.",
      "Ranks suitable internship opportunities.",
      "Provides explanations for recommended opportunities.",
    ],
    icon: Sparkles,
    accent: "text-[#2DD4BF]",
    glow: "bg-teal-500/10",
  },
];

function AIML() {
  return (
    <main className="min-h-screen pt-28 pb-20">
      <div className="container-custom">

        {/* Back link */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-gray-400
          hover:text-[#2DD4BF] transition-colors text-sm mb-10"
        >
          <ArrowLeft size={17} />
          Back to Home
        </Link>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-16"
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="p-3 rounded-xl bg-purple-500/10">
              <BrainCircuit size={25} className="text-purple-400" />
            </div>

            <span className="text-purple-400 text-sm font-semibold
              uppercase tracking-[0.2em]">
              Intelligent Solutions
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-white">
            AI & Machine Learning{" "}
            <span className="gradient-text">Projects.</span>
          </h1>

          <p className="text-gray-400 mt-6 leading-relaxed">
            Exploring intelligent systems through machine learning,
            recommendation engines and practical applications
            that address real-world problems.
          </p>
        </motion.div>

        {/* Overview cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
          {[
            {
              icon: BrainCircuit,
              label: "AI & ML",
              value: "Intelligent Systems",
            },
            {
              icon: Activity,
              label: "Applications",
              value: "Real-world Problems",
            },
            {
              icon: Database,
              label: "Data Processing",
              value: "Python & Pandas",
            },
            {
              icon: Code2,
              label: "Development",
              value: "FastAPI & React",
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
                <Icon size={22} className="text-purple-400 mb-4" />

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

                      <p className="text-purple-400 text-sm mt-2">
                        {project.subtitle}
                      </p>
                    </div>
                  </div>

                  <span className="text-xs text-yellow-400
                    border border-yellow-400/20
                    bg-yellow-400/10 rounded-full
                    px-3 py-2 w-fit"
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

                {/* Project footer */}
                <div className="mt-9 pt-6 border-t border-white/10
                  flex items-center gap-3 text-gray-500 text-sm"
                >
                  <Lightbulb size={17} className={project.accent} />
                  <span>
                    Built to explore practical applications of AI and technology.
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-20">
          <p className="text-gray-400 mb-5">
            Explore my software development work.
          </p>

          <Link
            to="/projects/development"
            className="btn-primary inline-flex"
          >
            Explore Development Projects
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </main>
  );
}

export default AIML;