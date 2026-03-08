import { useState } from "react";
import { motion } from "framer-motion";

function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    setSent(true);

    setTimeout(() => {
      setSent(false);
    }, 3000);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.6 }}
      className="relative min-h-screen flex items-center justify-center overflow-hidden p-10 bg-gradient-to-br from-blue-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900"
    >

      {/* Floating Microsoft blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 rounded-full blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute top-40 right-10 w-72 h-72 bg-green-400 rounded-full blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-20 left-40 w-72 h-72 bg-yellow-300 rounded-full blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-10 right-20 w-72 h-72 bg-red-400 rounded-full blur-3xl opacity-20 animate-pulse"></div>

      <div className="grid md:grid-cols-2 gap-10 max-w-5xl w-full relative z-10">

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <h1 className="text-4xl font-bold">
            Contact Microsoft Club
          </h1>

          <p className="text-gray-600 dark:text-gray-300">
            Have ideas, questions, or want to collaborate with the Microsoft Club?
            We'd love to hear from you.
          </p>

          <div className="space-y-4">

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="p-4 rounded-xl shadow bg-white dark:bg-gray-800"
            >
              📧 microsoftclub@college.edu
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="p-4 rounded-xl shadow bg-white dark:bg-gray-800"
            >
              📍 Campus Innovation Lab
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="p-4 rounded-xl shadow bg-white dark:bg-gray-800"
            >
              🌐 LinkedIn / Instagram
            </motion.div>

          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="backdrop-blur-md bg-white/70 dark:bg-gray-800/70 p-8 rounded-2xl shadow-xl"
        >

          <h2 className="text-2xl font-semibold mb-6">
            Send us a message
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">

            <input
              type="text"
              placeholder="Your Name"
              required
              className="w-full p-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-400 dark:bg-gray-900"
            />

            <input
              type="email"
              placeholder="Your Email"
              required
              className="w-full p-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-400 dark:bg-gray-900"
            />

            <textarea
              placeholder="Your Message"
              rows="4"
              required
              className="w-full p-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-400 dark:bg-gray-900"
            />

            {/* Animated Send Button */}
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className="w-full bg-gradient-to-r from-blue-500 to-green-500 text-white py-3 rounded-lg shadow-lg"
            >
              Send Message !!!
            </motion.button>

          </form>

        </motion.div>
      </div>

      {/* Success Popup */}
      {sent && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-10 right-10 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg"
        >
          Message Sent Successfully !!!
        </motion.div>
      )}

    </motion.section>
  );
}

export default Contact;