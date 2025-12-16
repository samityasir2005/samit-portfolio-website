import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import profileImage from "../assets/IMG_2656.jpeg";

const ProfileModule = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const timeString = currentTime.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  const stats = [
    { label: "Projects", value: "10+", icon: "🚀" },
    { label: "Tech Stack", value: "15+", icon: "⚡" },
    { label: "Experience", value: "2+ Yrs", icon: "💼" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative glass rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden h-full flex flex-col"
    >
      {/* Background gradient accent */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500 rounded-full blur-3xl opacity-20"></div>

      <div className="relative z-10 flex-1 flex flex-col">
        {/* Profile Header */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            {/* Profile Image/Memoji */}
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden shadow-lg border-2 border-blue-400/30">
              <img 
                src={profileImage} 
                alt="Samit Yasir" 
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              {/* Status Indicator */}
              <div className="flex items-center gap-2 mb-2">
                <div className="relative">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <div className="absolute inset-0 w-2 h-2 bg-green-400 rounded-full animate-ping"></div>
                </div>
                <span className="text-xs text-green-400 font-medium">
                  Available
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold">Samit Yasir</h2>
            </div>
          </div>

          {/* Local Time */}
          <div className="text-right">
            <p className="text-xs text-gray-400">Ontario, CA</p>
            <p className="text-sm font-semibold text-blue-400">{timeString}</p>
          </div>
        </div>

        {/* Title & Description */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs text-blue-400 font-semibold uppercase tracking-wider">
              💻 Full Stack Developer
            </span>
          </div>
          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
            Computer Science @ Wilfrid Laurier University • Building scalable
            web apps & ML models
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-2 mb-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="bg-black/20 rounded-xl p-3 border border-white/5 text-center"
            >
              <div className="text-lg mb-1">{stat.icon}</div>
              <div className="text-base sm:text-lg font-bold text-blue-400">
                {stat.value}
              </div>
              <div className="text-xs text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Quick Links */}
        <div className="space-y-2 mt-auto">
          <motion.a
            href="https://github.com/samityasir2005"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ x: 5 }}
            className="flex items-center gap-3 px-4 py-2.5 bg-white/5 hover:bg-white/10 rounded-xl transition-all border border-white/10 group"
          >
            <span className="text-lg">📁</span>
            <div className="flex-1">
              <p className="text-sm font-medium">GitHub</p>
              <p className="text-xs text-gray-400">View repositories</p>
            </div>
            <span className="text-gray-400 group-hover:text-blue-400 transition-colors">
              →
            </span>
          </motion.a>
          <motion.a
            href="https://www.linkedin.com/in/samit-yasir/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ x: 5 }}
            className="flex items-center gap-3 px-4 py-2.5 bg-white/5 hover:bg-white/10 rounded-xl transition-all border border-white/10 group"
          >
            <span className="text-lg">💼</span>
            <div className="flex-1">
              <p className="text-sm font-medium">LinkedIn</p>
              <p className="text-xs text-gray-400">Let's connect</p>
            </div>
            <span className="text-gray-400 group-hover:text-blue-400 transition-colors">
              →
            </span>
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
};

export default ProfileModule;
