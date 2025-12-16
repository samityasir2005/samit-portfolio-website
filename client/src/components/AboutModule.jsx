import { motion } from "framer-motion";

const AboutModule = () => {
  const education = [
    {
      degree: "Bachelor of Computer Science",
      school: "Wilfrid Laurier University",
      period: "2023 - 2027",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative glass rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden h-full flex flex-col"
    >
      <div className="relative z-10 h-full flex flex-col">
        {/* Header */}
        <div className="mb-6">
          <h3 className="text-xl sm:text-2xl font-bold mb-1">About Me</h3>
          <p className="text-gray-400 text-xs sm:text-sm">
            Who I am and what I do
          </p>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto space-y-4">
          <p className="text-sm text-gray-300 leading-relaxed">
            Passionate Full Stack Developer and Computer Science student
            specializing in building scalable web applications and machine
            learning models. I love turning complex problems into elegant,
            user-friendly solutions.
          </p>
          <p className="text-sm text-gray-300 leading-relaxed">
            Currently focused on modern web technologies including React,
            Node.js, and cloud platforms, while exploring AI/ML applications
            with PyTorch and Python.
          </p>

          {/* Education */}
          <div className="bg-black/20 rounded-xl p-4 border border-white/5">
            <h4 className="font-semibold text-sm mb-3">Education</h4>
            {education.map((edu, index) => (
              <div key={index}>
                <div className="flex items-start justify-between mb-1">
                  <div>
                    <p className="font-medium text-sm">{edu.degree}</p>
                    <p className="text-xs text-gray-400">{edu.school}</p>
                  </div>
                  <span className="text-xs text-blue-400 font-medium">
                    {edu.period}
                  </span>
                </div>
                <p className="text-xs text-gray-300 mt-1">{edu.gpa}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default AboutModule;
