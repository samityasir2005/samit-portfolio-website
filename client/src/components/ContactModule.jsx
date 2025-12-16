import { motion } from "framer-motion";

const ContactModule = () => {
  const handleDownloadResume = () => {
    const link = document.createElement("a");
    link.href = `${import.meta.env.BASE_URL}resume.pdf`;
    link.download = "Samit_Yasir_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="relative glass rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden h-full"
    >
      <div className="relative z-10 h-full flex items-center justify-between gap-8">
        {/* Left Side - Contact Info */}
        <div className="flex-1">
          <h3 className="text-xl sm:text-2xl font-bold mb-2">Get in Touch</h3>
          <p className="text-gray-400 text-sm mb-6">
            Let's connect and build something great together
          </p>

          <div className="flex flex-wrap gap-3">
            <motion.a
              href="mailto:yasi7706@mylaurier.ca"
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg transition-all border border-white/10"
            >
              <span>✉️</span>
              <span className="text-sm">Email</span>
            </motion.a>

            <motion.a
              href="https://www.linkedin.com/in/samit-yasir/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg transition-all border border-white/10"
            >
              <span>💼</span>
              <span className="text-sm">LinkedIn</span>
            </motion.a>

            <motion.a
              href="https://github.com/samityasir2005"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg transition-all border border-white/10"
            >
              <span>📁</span>
              <span className="text-sm">GitHub</span>
            </motion.a>
          </div>
        </div>

        {/* Right Side - Resume Button */}
        <motion.button
          onClick={handleDownloadResume}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 rounded-xl font-semibold transition-all shadow-lg shadow-blue-500/20"
        >
          <div className="flex items-center gap-2">
            <span>📄</span>
            <span>Resume</span>
          </div>
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ContactModule;
