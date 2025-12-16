import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const TurtleSalesModule = () => {
  const [currentView, setCurrentView] = useState(0);

  const views = [
    {
      title: "Sales Dashboard",
      emoji: "📊",
      color: "from-emerald-500 to-emerald-700",
    },
    {
      title: "Team Leaderboard",
      emoji: "🏆",
      color: "from-blue-500 to-blue-700",
    },
    {
      title: "Time Tracker",
      emoji: "⏱️",
      color: "from-purple-500 to-purple-700",
    },
    { title: "Analytics", emoji: "📈", color: "from-orange-500 to-orange-700" },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentView((prev) => (prev + 1) % views.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="relative glass rounded-3xl p-8 shadow-2xl overflow-hidden h-full"
    >
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500 rounded-full blur-3xl opacity-20"></div>

      <div className="relative z-10 h-full flex flex-col">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
            <span className="text-xs text-emerald-400 font-semibold uppercase tracking-wider">
              Co-Founded
            </span>
          </div>
          <h3 className="text-xl font-bold mb-2">Turtle Sales</h3>
          <p className="text-gray-300 text-xs">
            MERN Stack Progress Monitoring Platform
          </p>
          <a
            href="https://turtlesales.ca"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300 mt-2 transition-colors"
          >
            <span>Visit Live Site</span>
            <span>→</span>
          </a>
        </div>

        {/* Phone Container */}
        <div className="flex-1 flex items-center justify-center">
          <div className="relative w-48 h-80 bg-black rounded-[2.5rem] border-4 border-gray-700 shadow-2xl overflow-hidden">
            {/* Phone Notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-7 bg-black rounded-b-3xl z-20"></div>

            {/* Scrolling Content */}
            <div className="relative h-full overflow-hidden bg-gradient-to-b from-gray-900 to-black">
              {views.map((view, index) => (
                <motion.div
                  key={index}
                  initial={false}
                  animate={{
                    y: `${(index - currentView) * 100}%`,
                    opacity: index === currentView ? 1 : 0.3,
                  }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="absolute inset-0 flex flex-col justify-center p-6"
                >
                  {/* Background gradient for each view */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${view.color} opacity-20`}
                  ></div>

                  <div className="relative z-10 text-center">
                    <div className="text-4xl mb-4">{view.emoji}</div>
                    <h4 className="text-sm font-bold mb-4">{view.title}</h4>

                    {/* Mock data display */}
                    <div className="space-y-2">
                      <div className="bg-white/5 rounded-lg p-2">
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-400">Sales</span>
                          <span className="font-bold text-emerald-400">
                            {Math.floor(Math.random() * 50 + 20)}
                          </span>
                        </div>
                      </div>
                      <div className="bg-white/5 rounded-lg p-2">
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-400">Hours</span>
                          <span className="font-bold text-blue-400">
                            {Math.floor(Math.random() * 40 + 10)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Scroll Indicators */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-1 z-20">
              {views.map((_, index) => (
                <div
                  key={index}
                  className={`w-1.5 h-1.5 rounded-full transition-all ${
                    index === currentView ? "bg-emerald-500 w-4" : "bg-gray-600"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mt-4">
          {["MongoDB", "Express.js", "React", "Node.js"].map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 rounded-full text-xs font-medium text-emerald-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default TurtleSalesModule;
