import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function Hero() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.6 }}
      className="relative min-h-screen flex flex-col justify-center items-center text-center overflow-hidden 
      bg-gradient-to-r from-red-100 via-yellow-100 to-blue-100 
      dark:bg-gradient-to-r dark:from-gray-900 dark:via-gray-800 dark:to-gray-900"
    >

      {/* Lighthouse glow */}
      <div className="absolute top-0 left-1/2 w-[500px] h-[500px] bg-blue-400 opacity-20 blur-[120px] animate-pulse transform -translate-x-1/2"></div>

      {/* Floating blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 rounded-full blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute top-40 right-10 w-72 h-72 bg-green-400 rounded-full blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-20 left-40 w-72 h-72 bg-yellow-300 rounded-full blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-10 right-20 w-72 h-72 bg-red-400 rounded-full blur-3xl opacity-20 animate-pulse"></div>

      {/* Microsoft color dots */}
      <div className="flex gap-4 mb-8 animate-bounce relative z-10">
        <div className="w-6 h-6 bg-red-500 rounded-full"></div>
        <div className="w-6 h-6 bg-green-500 rounded-full"></div>
        <div className="w-6 h-6 bg-yellow-400 rounded-full"></div>
        <div className="w-6 h-6 bg-blue-500 rounded-full"></div>
      </div>

      {/* Hero Content */}
      <motion.h1
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="text-5xl md:text-6xl font-bold text-gray-800 dark:text-white relative z-10"
      >
        Welcome to Microsoft Club
      </motion.h1>

      <p className="text-lg text-gray-700 dark:text-gray-300 max-w-xl mt-6 relative z-10">
        The Web and App Development Team builds modern, scalable and creative
        web experiences for our club.
      </p>

      <Link to="/team">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="mt-8 px-8 py-3 bg-blue-500 text-white rounded-lg shadow-lg hover:bg-blue-600 transition relative z-10"
        >
          Explore Team
        </motion.button>
      </Link>

    </motion.section>
  );
}

export default Hero;