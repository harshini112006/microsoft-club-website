import teamMembers from "../data/teamData";
import { useState } from "react";
import { motion } from "framer-motion";

function Team() {

  const [search, setSearch] = useState("");

  const filteredMembers = teamMembers.filter((member) =>
    member.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden min-h-screen py-20 px-6 
      bg-gradient-to-br from-blue-200 via-purple-100 to-green-200 
      dark:bg-gradient-to-br dark:from-gray-900 dark:via-indigo-900 dark:to-gray-900"
    >

      {/* Lighthouse Glow */}
      <div className="absolute top-0 left-1/2 w-[600px] h-[600px] 
      bg-blue-400 opacity-20 blur-[140px] 
      animate-pulse transform -translate-x-1/2"></div>

      {/* Color Blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute top-40 right-10 w-72 h-72 bg-purple-400 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute bottom-10 left-40 w-72 h-72 bg-green-400 rounded-full blur-3xl opacity-20"></div>

      {/* Heading */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-14 relative z-10"
      >
        <h1 className="text-5xl font-bold text-gray-800 dark:text-white">
          Our Development Team
        </h1>

        <p className="text-gray-500 dark:text-gray-300 mt-3 text-lg">
          Microsoft Club — Web & App Development
        </p>
      </motion.div>

      {/* Search Bar */}
      <div className="flex justify-center mb-14 relative z-10">
        <div className="relative w-80">

          <input
            type="text"
            placeholder="Search developers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-full 
            bg-gradient-to-r from-blue-100 via-green-100 to-yellow-100
            dark:bg-gray-800 dark:text-white
            border border-gray-200 dark:border-gray-700
            shadow-md
            focus:outline-none focus:ring-2 focus:ring-blue-400
            transition duration-300"
          />

          <span className="absolute left-3 top-3 text-gray-600 dark:text-gray-300">
            🔍
          </span>

        </div>
      </div>

      {/* Team Cards */}
      <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 max-w-6xl mx-auto relative z-10">

        {filteredMembers.map((member, index) => (

          <motion.div
            key={member.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
            whileHover={{ y: -8, scale: 1.06 }}
            className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md
            rounded-2xl p-6 text-center
            shadow-lg border border-gray-100 dark:border-gray-700
            hover:shadow-2xl transition duration-300
            group"
          >

            {/* Avatar */}
            <div className="w-20 h-20 rounded-full flex items-center justify-center 
            text-white text-xl font-bold mx-auto mb-4 
            bg-gradient-to-r from-blue-500 to-green-500
            ring-4 ring-blue-100 dark:ring-gray-700
            group-hover:scale-110 transition">

              {member.name.charAt(0)}

            </div>

            {/* Name */}
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white group-hover:text-blue-500 transition">
              {member.name}
            </h3>

            {/* Role Badge */}
            <p className="text-sm text-gray-500 dark:text-gray-300 mt-2 
            inline-block px-3 py-1 rounded-full 
            bg-blue-50 dark:bg-gray-700">
              {member.role}
            </p>

          </motion.div>

        ))}

      </div>

    </motion.section>
  );
}

export default Team;