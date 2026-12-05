
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Download } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50
      bg-[#080b14]/80 backdrop-blur-xl
      border-b border-white/10">

      <div className="container-custom h-20
        flex items-center justify-between">

        {/* Logo */}
        <a href="#home" onClick={closeMenu}
          className="text-2xl font-extrabold tracking-tight">
          AJIT<span className="text-purple-500">.</span>DEV
        </a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">

          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm text-gray-400
                hover:text-purple-400 transition-colors"
            >
              {link.name}
            </a>
          ))}

        </div>

        {/* Resume Button */}
        <a
          href="/Ajit_Prasad_Resume.pdf"
          download
          className="hidden lg:flex items-center gap-2
            px-5 py-2.5 rounded-full
            bg-purple-600 hover:bg-purple-500
            text-white text-sm font-medium
            transition-all duration-300"
        >
          <Download size={16} />
          Resume
        </a>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-white"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden
              bg-[#111827] border-t border-white/10"
          >

            <div className="container-custom py-6
              flex flex-col gap-5">

              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={closeMenu}
                  className="text-gray-300
                    hover:text-purple-400 transition-colors"
                >
                  {link.name}
                </a>
              ))}

              <a
                href="/Ajit_Prasad_Resume.pdf"
                download
                onClick={closeMenu}
                className="flex items-center gap-2
                  text-purple-400 font-medium"
              >
                <Download size={16} />
                Download Resume
              </a>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </nav>
  );
}

export default Navbar;
