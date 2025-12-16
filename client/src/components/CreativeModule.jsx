import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const ReactToDoModule = () => {
  const [todos, setTodos] = useState([
    { id: 1, text: "Build portfolio website", completed: true },
    { id: 2, text: "Deploy to production", completed: true },
    { id: 3, text: "Add authentication", completed: false },
    { id: 4, text: "Implement dark mode", completed: false },
  ]);

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="relative glass rounded-3xl p-8 shadow-2xl overflow-hidden h-full"
    >
      {/* Background accent */}
      <div className="absolute bottom-0 right-0 w-32 h-32 bg-indigo-500 rounded-full blur-3xl opacity-20"></div>

      <div className="relative z-10 h-full flex flex-col">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 bg-indigo-400 rounded-full"></div>
            <span className="text-xs text-indigo-400 font-semibold uppercase tracking-wider">
              Web App
            </span>
          </div>
          <h3 className="text-xl font-bold mb-2">React To-Do List</h3>
          <p className="text-gray-300 text-xs mb-2">
            Task management app with local storage
          </p>
          <a
            href="#"
            className="inline-flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300 transition-colors"
          >
            <span>View Demo</span>
            <span>→</span>
          </a>
        </div>

        {/* To-Do List Interface */}
        <div className="flex-1 bg-black/20 rounded-2xl p-5 border border-white/5 flex flex-col">
          {/* Progress Bar */}
          <div className="mb-4">
            <div className="flex justify-between text-xs mb-2">
              <span className="text-gray-400">Progress</span>
              <span className="font-semibold text-indigo-400">
                {completedCount}/{todos.length}
              </span>
            </div>
            <div className="w-full bg-white/5 rounded-full h-2 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-indigo-500 to-indigo-400"
                initial={{ width: 0 }}
                animate={{ width: `${(completedCount / todos.length) * 100}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>

          {/* To-Do Items */}
          <div className="space-y-2 flex-1 overflow-auto">
            <AnimatePresence>
              {todos.map((todo, index) => (
                <motion.div
                  key={todo.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => toggleTodo(todo.id)}
                  className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors ${
                    todo.completed
                      ? "bg-indigo-500/10"
                      : "bg-white/5 hover:bg-white/10"
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 ${
                      todo.completed
                        ? "bg-indigo-500 border-indigo-500"
                        : "border-gray-500"
                    }`}
                  >
                    {todo.completed && (
                      <span className="text-white text-xs">✓</span>
                    )}
                  </div>
                  <span
                    className={`text-sm flex-1 ${
                      todo.completed
                        ? "line-through text-gray-500"
                        : "text-gray-200"
                    }`}
                  >
                    {todo.text}
                  </span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Add Task Button */}
          <button className="mt-3 w-full py-2 bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-500/50 rounded-lg text-xs font-medium text-indigo-300 transition-colors">
            + Add New Task
          </button>
        </div>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mt-4">
          {["React", "JavaScript", "Local Storage"].map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 bg-indigo-500/10 border border-indigo-500/30 rounded-full text-xs font-medium text-indigo-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ReactToDoModule;
