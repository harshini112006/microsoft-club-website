import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Team from "./pages/Team";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";

import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

function App() {

  const location = useLocation();

  return (
    <>
      <Navbar />

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>

          <Route path="/" element={<Hero />} />
          <Route path="/team" element={<Team />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />

        </Routes>
      </AnimatePresence>

      <div className="text-center py-6 text-gray-500 text-sm border-t mt-10">
        © 2026 Microsoft Club
      </div>
    </>
  );
}

export default App;