import { motion } from "framer-motion";
import ProfileModule from "./components/ProfileModule";
import AboutModule from "./components/AboutModule";
import ExperienceModule from "./components/ExperienceModule";
import SkillsModule from "./components/SkillsModule";
import UFCFeaturedModule from "./components/FeaturedProductModule";
import TurtleSalesModule from "./components/DataLabModule";
import ReactToDoModule from "./components/CreativeModule";
import ContactModule from "./components/ContactModule";

function App() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Subtle background element */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-500 rounded-full blur-[150px] opacity-5"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="px-6 sm:px-12 py-12 sm:py-16"
        >
          <div className="max-w-6xl mx-auto">
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-3">
              Samit Yasir
            </h1>
            <p className="text-gray-400 text-sm sm:text-base">
              Full Stack Developer • CS Student @ WLU
            </p>
          </div>
        </motion.header>

        {/* Grid Layout */}
        <main className="max-w-6xl mx-auto px-6 sm:px-12 pb-16">
          <div className="space-y-8">
            {/* Profile & About Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="h-[420px]">
                <ProfileModule />
              </div>
              <div className="h-[420px]">
                <AboutModule />
              </div>
            </div>

            {/* Experience & Skills Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="h-[320px]">
                <ExperienceModule />
              </div>
              <div className="h-[320px]">
                <SkillsModule />
              </div>
            </div>

            {/* Featured Project - Full Width */}
            <div className="h-[500px]">
              <UFCFeaturedModule />
            </div>

            {/* Other Projects Row */}
            <div>
              <h2 className="text-xl font-bold mb-4 text-gray-300">
                Other Projects
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="h-[450px]">
                  <TurtleSalesModule />
                </div>
                <div className="h-[450px]">
                  <ReactToDoModule />
                </div>
              </div>
            </div>

            {/* Contact Full Width */}
            <div className="h-[280px]">
              <ContactModule />
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="text-center py-12 text-gray-500 text-sm border-t border-white/5 mt-16">
          <p>© 2025 Samit Yasir</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
