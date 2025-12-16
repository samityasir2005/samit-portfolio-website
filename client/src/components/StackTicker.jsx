import { motion } from "framer-motion";

const StackTicker = () => {
  const skills = [
    "React.js",
    "MongoDB",
    "C",
    "Python",
    "SQL",
    "Git",
    "Node.js",
    "Express.js",
    "PyTorch",
    "JavaScript",
    "Scikit-learn",
    "Firebase",
    "REST APIs",
    "HTML/CSS",
  ];

  // Duplicate the array to create seamless loop
  const doubledSkills = [...skills, ...skills];

  return (
    <div className="relative w-full overflow-hidden py-6 bg-black/20 border-t border-white/5">
      {/* Gradient overlays for fade effect */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#0f1729] to-transparent z-10"></div>
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#0f1729] to-transparent z-10"></div>

      {/* Scrolling container */}
      <motion.div
        className="flex gap-8 whitespace-nowrap"
        animate={{
          x: [0, -50 + "%"],
        }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 30,
            ease: "linear",
          },
        }}
      >
        {doubledSkills.map((skill, index) => (
          <div
            key={index}
            className="flex items-center gap-3 px-6 py-3 glass rounded-full border border-blue-500/20"
          >
            <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
            <span className="text-sm font-semibold text-white">{skill}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default StackTicker;
