import { motion } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";

import ExpertiseButtons from "../components/ExpertiseButtons";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden pt-20 pb-16"
    >
      {/* Background glow */}
      <div
        className="absolute top-20 left-0 w-96 h-96
        bg-purple-600/10 blur-[120px] rounded-full
        pointer-events-none"
      />

      <div className="container-custom relative z-10">
        {/* Complete banner image */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="relative w-full max-w-[1500px] mx-auto"
        >
          <img
            src="/images/profile.png"
            alt="Ajit Prasad - Data Analyst and AI/ML Developer"
            className="w-full h-auto object-contain"
          />
        </motion.div>

        {/* Foreground introduction panel */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="relative z-20 max-w-4xl mx-auto -mt-8 md:-mt-14"
        >
          <div
            className="glass p-6 md:p-8
            shadow-[0_20px_80px_rgba(0,0,0,0.35)]"
          >
            {/* Headline */}
            <p
              className="text-[#2DD4BF] text-sm
              font-semibold tracking-widest uppercase"
            >
              Welcome to my portfolio
            </p>

            <h2
              className="text-2xl md:text-4xl
              font-bold text-white mt-3 tracking-tight"
            >
              Explore. Analyze. Build.{" "}
              <span className="gradient-text">Innovate.</span>
            </h2>

            {/* Introduction */}
            <p className="body-text mt-4 max-w-3xl">
              I'm a Computer Science and Engineering undergraduate
              specializing in Artificial Intelligence and Machine
              Learning. I enjoy transforming data into meaningful
              insights, developing intelligent solutions, and building
              applications that solve real-world problems.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-4 mt-7">
              <a href="#expertise" className="btn-primary">
                Explore My Projects
                <ArrowDown size={17} />
              </a>

              <a
                href="/Ajit_Prasad_Resume.pdf"
                download
                className="btn-outline"
              >
                <Download size={17} />
                Download Resume
              </a>
            </div>

            {/* Social links */}
            <div className="flex gap-6 mt-6">
              <a
                href="https://github.com/Ajit-ji"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-gray-400
                hover:text-[#2DD4BF] transition-colors"
              >
                GitHub ↗
              </a>

              <a
                href="https://www.linkedin.com/in/ajit-prasad-453155309"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-gray-400
                hover:text-[#2DD4BF] transition-colors"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
        </motion.div>

        {/* Three expertise cards */}
        <div className="mt-16">
          <ExpertiseButtons />
        </div>
      </div>
    </section>
  );
}

export default Hero;