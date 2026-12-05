import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Send,
  ArrowUpRight,
  MessageCircle,
  MapPin,
  Phone,
  Code2,
  BriefcaseBusiness,
  CheckCircle2,
} from "lucide-react";

const CONTACT = {
  email: "ajitp8495@gmail.com",
  phone: "9472782561",
  location: "Kolkata, West Bengal, India",
};

const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/Ajit-ji",
    icon: Code2,
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/ajit-prasad-453155309",
    icon: BriefcaseBusiness,
  },
  {
    name: "LeetCode",
    url: "https://leetcode.com/u/Ajit_Prasad",
    icon: Code2,
  },
];

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const mailSubject = encodeURIComponent(formData.subject);

    const mailBody = encodeURIComponent(
      `Name: ${formData.name}\n` +
        `Email: ${formData.email}\n\n` +
        `Message:\n${formData.message}`
    );

    window.location.href = `mailto:${CONTACT.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  return (
    <section
      id="contact"
      className="section-padding relative overflow-hidden"
    >
      {/* Background glow */}
      <div
        className="absolute bottom-0 right-0 w-96 h-96
        bg-purple-600/10 blur-[120px] rounded-full
        pointer-events-none"
      />

      <div className="container-custom relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p
            className="text-[#2DD4BF] text-sm font-semibold
            tracking-[0.2em] uppercase"
          >
            Let's connect
          </p>

          <h2 className="section-title mt-4">
            Get In <span className="gradient-text">Touch.</span>
          </h2>

          <p
            className="text-gray-400 mt-4 max-w-xl
            text-sm md:text-base leading-relaxed"
          >
            Have an opportunity, project idea or just want to
            connect? I'd be happy to hear from you.
          </p>
        </motion.div>

        {/* Contact grid */}
        <div className="grid lg:grid-cols-5 gap-8">
          {/* Left information panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 flex flex-col"
          >
            <div className="glass p-7 md:p-8 flex-1">
              <div className="p-3 rounded-xl bg-[#2DD4BF]/10 w-fit">
                <MessageCircle
                  size={27}
                  className="text-[#2DD4BF]"
                />
              </div>

              <h3 className="text-2xl font-bold text-white mt-7">
                Let's work together.
              </h3>

              <p className="text-gray-400 text-sm leading-relaxed mt-4">
                I'm interested in opportunities related to Data
                Analytics, AI/ML and Software Development. Feel
                free to reach out for professional opportunities
                and collaborations.
              </p>

              {/* Email */}
              <div className="mt-9 flex items-start gap-4">
                <div className="p-3 rounded-xl bg-white/5">
                  <Mail size={21} className="text-[#2DD4BF]" />
                </div>

                <div className="min-w-0">
                  <p className="text-gray-500 text-xs">EMAIL ME</p>

                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="text-white text-sm hover:text-[#2DD4BF]
                    transition-colors mt-1 block break-all"
                  >
                    {CONTACT.email}
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="mt-7 flex items-start gap-4">
                <div className="p-3 rounded-xl bg-white/5">
                  <Phone size={21} className="text-purple-400" />
                </div>

                <div>
                  <p className="text-gray-500 text-xs">CALL ME</p>

                  <a
                    href={`tel:+91${CONTACT.phone}`}
                    className="text-white text-sm mt-1 block
                    hover:text-[#2DD4BF] transition-colors"
                  >
                    +91 {CONTACT.phone}
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="mt-7 flex items-start gap-4">
                <div className="p-3 rounded-xl bg-white/5">
                  <MapPin size={21} className="text-purple-400" />
                </div>

                <div>
                  <p className="text-gray-500 text-xs">LOCATION</p>

                  <p className="text-white text-sm mt-1">
                    {CONTACT.location}
                  </p>
                </div>
              </div>

              {/* Social links */}
              <div className="mt-10 pt-7 border-t border-white/10">
                <p
                  className="text-gray-500 text-xs uppercase
                  tracking-widest mb-4"
                >
                  Find me online
                </p>

                <div className="flex flex-wrap gap-3">
                  {socialLinks.map((social) => {
                    const Icon = social.icon;

                    return (
                      <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.name}
                        className="flex items-center gap-2 px-4 py-3
                        rounded-xl border border-white/10
                        text-gray-300 text-sm
                        hover:border-[#2DD4BF]
                        hover:text-[#2DD4BF] transition-all"
                      >
                        <Icon size={16} />
                        {social.name}
                        <ArrowUpRight size={14} />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-3"
          >
            <form
              onSubmit={handleSubmit}
              className="glass p-7 md:p-9"
            >
              <h3 className="text-xl font-bold text-white mb-7">
                Send Me a Message
              </h3>

              {/* Name and email */}
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="text-gray-400 text-sm block mb-2"
                  >
                    Your Name
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    autoComplete="name"
                    required
                    className="w-full bg-white/[0.04]
                    border border-white/10 rounded-xl
                    px-4 py-3 text-white text-sm
                    outline-none focus:border-[#2DD4BF]
                    transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="text-gray-400 text-sm block mb-2"
                  >
                    Email Address
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    autoComplete="email"
                    required
                    className="w-full bg-white/[0.04]
                    border border-white/10 rounded-xl
                    px-4 py-3 text-white text-sm
                    outline-none focus:border-[#2DD4BF]
                    transition-colors"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="text-gray-400 text-sm block mb-2"
                >
                  Subject
                </label>

                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What would you like to discuss?"
                  required
                  className="w-full bg-white/[0.04]
                  border border-white/10 rounded-xl
                  px-4 py-3 text-white text-sm
                  outline-none focus:border-[#2DD4BF]
                  transition-colors"
                />
              </div>

              {/* Message */}
              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="text-gray-400 text-sm block mb-2"
                >
                  Your Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  rows={6}
                  required
                  className="w-full bg-white/[0.04]
                  border border-white/10 rounded-xl
                  px-4 py-3 text-white text-sm
                  outline-none resize-none
                  focus:border-[#2DD4BF] transition-colors"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="btn-primary mt-7"
              >
                Send Message
                <Send size={17} />
              </button>

              <p className="text-gray-500 text-xs mt-4">
                This form opens your default email application
                with your message prepared. It does not send
                messages automatically.
              </p>
            </form>
          </motion.div>
        </div>

        {/* Bottom message */}
        <div className="mt-16 text-center">
          <CheckCircle2
            size={23}
            className="text-[#2DD4BF] mx-auto mb-4"
          />

          <p className="text-gray-400 text-sm">
            Thank you for visiting my portfolio.
          </p>

          <p className="text-gray-500 text-xs mt-2">
            Let's build something meaningful together.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Contact;