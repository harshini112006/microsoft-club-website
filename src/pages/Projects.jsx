import { motion } from "framer-motion";

function Projects() {
  const projects = [
    {
      title: "Club Website",
      description: "Official Microsoft Club website built with React and Tailwind.",
      color: "bg-blue-400"
    },
    {
      title: "Event Management System",
      description: "Platform for managing club events, registrations and updates.",
      color: "bg-green-400"
    },
    {
      title: "AI Chat Assistant",
      description: "A chatbot project integrated with AI APIs for learning.",
      color: "bg-yellow-400"
    },
    {
      title: "Portfolio Builder",
      description: "Tool to help students quickly build their developer portfolios.",
      color: "bg-red-400"
    }
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.6 }}
      className="relative overflow-hidden min-h-screen px-6 py-16 
      bg-gradient-to-br from-pink-200 via-cyan-100 to-sky-200
      dark:bg-gradient-to-br dark:from-gray-900 dark:via-cyan-900 dark:to-gray-900"
    >

      {/* Lighthouse Glow */}
      <div className="absolute top-0 left-1/2 w-[600px] h-[600px]
      bg-cyan-400 opacity-20 blur-[140px]
      animate-pulse transform -translate-x-1/2"></div>

      {/* Background Blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-pink-400 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute top-40 right-10 w-72 h-72 bg-cyan-400 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute bottom-10 left-40 w-72 h-72 bg-sky-400 rounded-full blur-3xl opacity-20"></div>

      {/* Title */}
      <div className="text-center mb-16 relative z-10">
        <h1 className="text-5xl font-bold mb-4">
          <span className="text-pink-500">Our</span>{" "}
          <span className="text-cyan-500">Projects</span>
        </h1>

        <p className="text-gray-600 dark:text-gray-300 text-lg">
          Some of the exciting things our developers are building
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto relative z-10">

        {projects.map((project, index) => (

          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            whileHover={{ scale: 1.08 }}
            className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md 
            p-6 rounded-2xl shadow-lg 
            border border-gray-100 dark:border-gray-700
            hover:shadow-2xl transition duration-300"
          >

            {/* Colored top bar */}
            <div className={`h-2 w-full rounded mb-4 ${project.color}`}></div>

            <h3 className="text-2xl font-semibold mb-3 text-gray-800 dark:text-white">
              {project.title}
            </h3>

            <p className="text-gray-600 dark:text-gray-300">
              {project.description}
            </p>

            {/* Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="mt-6 px-4 py-2 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 transition"
            >
              View Project
            </motion.button>

          </motion.div>

        ))}

      </div>

    </motion.section>
  );
}

export default Projects;