import { motion } from "framer-motion";

const ExperienceModule = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="relative glass rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden h-full flex flex-col"
    >
      <div className="relative z-10 flex flex-col h-full">
        {/* Header */}
        <div className="mb-3">
          <h3 className="text-xl sm:text-2xl font-bold mb-1">Experience</h3>
          <p className="text-gray-400 text-xs sm:text-sm">
            Professional work history
          </p>
        </div>

        {/* Experience Item */}
        <div className="flex-1">
          <div className="bg-black/20 rounded-xl p-3 border border-white/5">
            <div className="mb-2">
              <h4 className="font-semibold text-sm mb-1">
                Co-Founder & Full Stack Developer
              </h4>
              <p className="text-xs text-gray-400 mb-1">Turtle Sales</p>
              <p className="text-xs text-blue-400 font-medium">
                June 2024 - Present
              </p>
            </div>

            <p className="text-xs text-gray-300 mb-2 leading-relaxed">
              Built MERN stack platform for sales team tracking and analytics.
            </p>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-1.5 mb-2">
              {["MongoDB", "Express", "React", "Node.js"].map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/30 rounded-full text-xs font-medium text-emerald-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Link to site */}
            <a
              href="https://turtlesales.ca"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs text-blue-400 hover:text-blue-300 transition-colors"
            >
              <span>Visit Live Site</span>
              <span>→</span>
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ExperienceModule;
