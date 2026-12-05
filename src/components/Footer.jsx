import { ArrowUp, ArrowUpRight } from "lucide-react";

const footerLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/Ajit-ji",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/ajit-prasad-453155309",
  },
  {
    name: "LeetCode",
    href: "https://leetcode.com/u/Ajit_Prasad",
  },
];

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 bg-[#09090B]">
      <div className="container-custom py-12">

        <div className="grid md:grid-cols-3 gap-10">

          {/* Brand */}
          <div>
            <a
              href="#home"
              className="text-2xl font-bold tracking-tight text-white"
            >
              AJIT<span className="text-[#2DD4BF]">.DEV</span>
            </a>

            <p className="text-gray-400 text-sm mt-4 max-w-xs leading-relaxed">
              Aspiring Data Analyst and AI/ML Developer
              passionate about building meaningful,
              data-driven solutions.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-white font-semibold mb-5">
              Quick Links
            </h3>

            <div className="grid grid-cols-2 gap-y-3">
              {footerLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-400 text-sm
                  hover:text-[#2DD4BF] transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Social links */}
          <div>
            <h3 className="text-white font-semibold mb-5">
              Connect With Me
            </h3>

            <div className="flex flex-col gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2
                  text-gray-400 text-sm
                  hover:text-[#2DD4BF] transition-colors w-fit"
                >
                  {social.name}
                  <ArrowUpRight size={14} />
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div
          className="mt-12 pt-6 border-t border-white/10
          flex flex-col sm:flex-row items-center
          justify-between gap-5"
        >
          <p className="text-gray-500 text-xs text-center sm:text-left">
            © {currentYear} Ajit Prasad. All rights reserved.
          </p>

          <p className="text-gray-500 text-xs">
            Designed & Built with React
          </p>

          <a
            href="#home"
            aria-label="Back to top"
            className="flex items-center gap-2 text-gray-400
            text-sm hover:text-[#2DD4BF] transition-colors"
          >
            Back to top

            <span className="p-2 rounded-full border border-white/10">
              <ArrowUp size={15} />
            </span>
          </a>
        </div>

      </div>
    </footer>
  );
}

export default Footer;