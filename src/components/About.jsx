import { motion } from "framer-motion";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { textVariant } from "../utils/motion";
import workspace from "../assets/tech/OIP.jpg";

// import workspace from "../assets/workspace.png";

const About = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>INTRODUCTION</p>
        <h2 className={styles.sectionHeadText}>About Me.</h2>
      </motion.div>

      <div className="mt-12 grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Side */}
        <motion.div
          variants={textVariant(0.2)}
          className="space-y-8"
        >
          <p className="text-secondary text-[18px] leading-[34px]">
            Hi, I'm{" "}
            <span className="text-white font-semibold">
              Ashita Gupta
            </span>
            , a final-year Computer Engineering student at{" "}
            <span className="text-white font-semibold">
              VIT Vellore
            </span>{" "}
            and Placement Coordinator with a passion for building
            intelligent software systems.
          </p>

          <p className="text-secondary text-[18px] leading-[34px]">
            I specialize in{" "}
            <span className="text-white font-medium">
              AI/ML
            </span>
            ,{" "}
            <span className="text-white font-medium">
              Generative AI
            </span>
            ,{" "}
            <span className="text-white font-medium">
              RAG Systems
            </span>{" "}
            and{" "}
            <span className="text-white font-medium">
              Full-Stack Development
            </span>
            . I enjoy creating scalable applications powered by LLMs,
            modern backend technologies, and cloud platforms.
          </p>

          <p className="text-secondary text-[18px] leading-[34px]">
            My toolkit includes{" "}
            <span className="text-white">
              Java, Spring Boot, Python, React,
              LangChain, Ollama, ChromaDB, AWS, and MySQL
            </span>
            . I'm always excited to build products that solve
            real-world problems using AI.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href="#work"
              className="bg-[#915EFF] hover:bg-[#7c4dff] transition-all duration-300 text-white px-6 py-3 rounded-xl font-medium"
            >
              View Projects
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="border border-white/20 hover:border-[#915EFF] transition-all duration-300 px-6 py-3 rounded-xl text-white"
            >
              Download Resume
            </a>
          </div>
        </motion.div>

        {/* Right Side */}
       <motion.div
  initial={{ opacity: 0, x: 40 }}
  whileInView={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.8 }}
  className="hidden lg:flex justify-center"
>
  <div className="relative w-[500px] h-[350px] rounded-3xl overflow-hidden border border-[#915EFF]/30 bg-[#111827] shadow-[0_0_40px_rgba(145,94,255,0.25)] hover:shadow-[0_0_60px_rgba(145,94,255,0.4)] transition-all duration-500">

    <img
      src={workspace}
      alt="Developer Workspace"
      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
    />

    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

  </div>
</motion.div>

      </div>
    </>
  );
};

export default SectionWrapper(About, "about");