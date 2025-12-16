import { motion } from "framer-motion";

const UFCFeaturedModule = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="relative glass rounded-3xl p-8 shadow-2xl overflow-hidden h-full"
    >
      {/* Background accent */}
      <div className="absolute bottom-0 left-0 w-40 h-40 bg-red-500 rounded-full blur-3xl opacity-20"></div>

      <div className="relative z-10 h-full flex flex-col">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 bg-red-400 rounded-full"></div>
            <span className="text-xs text-red-400 font-semibold uppercase tracking-wider">
              Featured Project
            </span>
          </div>
          <h3 className="text-2xl font-bold mb-2">
            UFC Fight Outcome Predictor
          </h3>
          <p className="text-gray-300 text-sm">
            Neural Network trained on 6,000+ UFC fights with PyTorch
          </p>
        </div>

        {/* Project Description */}
        <div className="flex-1 bg-black/20 rounded-2xl p-5 border border-white/5">
          <h4 className="text-sm font-semibold text-gray-300 mb-3">
            About this Project
          </h4>
          <p className="text-sm text-gray-300 leading-relaxed mb-4">
            A machine learning model that predicts UFC fight outcomes using
            PyTorch. The neural network analyzes fighter statistics including
            reach differences, win rates, and significant strikes landed to
            forecast match results with over 60% accuracy.
          </p>
          <p className="text-sm text-gray-300 leading-relaxed">
            Trained on historical UFC data from Kaggle, this project
            demonstrates practical application of deep learning in sports
            analytics.
          </p>
        </div>

        {/* Tech Stack Tags */}
        <div className="flex flex-wrap gap-2 mt-4">
          {["PyTorch", "Python", "Neural Networks", "Scikit-learn"].map(
            (tech) => (
              <span
                key={tech}
                className="px-3 py-1 bg-red-500/10 border border-red-500/30 rounded-full text-xs font-medium text-red-300"
              >
                {tech}
              </span>
            )
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default UFCFeaturedModule;
