import { motion } from "framer-motion";
import { FaReact, FaNode, FaPython, FaGitAlt } from "react-icons/fa";
import { SiMongodb, SiPytorch } from "react-icons/si";

const SkillsModule = () => {
  const skills = [
    { name: "React", icon: FaReact, color: "#61DAFB" },
    { name: "Node.js", icon: FaNode, color: "#68A063" },
    { name: "Python", icon: FaPython, color: "#3776AB" },
    { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
    { name: "PyTorch", icon: SiPytorch, color: "#EE4C2C" },
    { name: "Git", icon: FaGitAlt, color: "#F05032" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="relative glass rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden h-full flex flex-col"
    >
      <div className="relative z-10 flex flex-col h-full">
        {/* Header */}
        <div className="mb-3">
          <h3 className="text-xl sm:text-2xl font-bold mb-1">Skills</h3>
          <p className="text-gray-400 text-xs sm:text-sm">Technologies I use</p>
        </div>

        {/* Skills Grid */}
        <div className="flex-1 flex items-center">
          <div className="grid grid-cols-3 gap-3 w-full">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                className="flex flex-col items-center gap-2 p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 transition-all cursor-pointer"
              >
                <skill.icon
                  className="text-3xl"
                  style={{ color: skill.color }}
                />
                <span className="text-xs font-medium text-gray-300 text-center">
                  {skill.name}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default SkillsModule;
