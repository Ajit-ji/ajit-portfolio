
import { motion } from "framer-motion";
import { ChartNoAxesCombined, BrainCircuit, Code2, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const expertise = [
  {
    title: "Data Analytics",
    description: "Discover insights from data",
    path: "/projects/data-analytics",
    icon: ChartNoAxesCombined,
    color: "from-emerald-500/20 to-teal-500/5",
    accent: "text-emerald-400",
  },
  {
    title: "AI / Machine Learning",
    description: "Build intelligent solutions",
    path: "/projects/ai-ml",
    icon: BrainCircuit,
    color: "from-purple-500/20 to-indigo-500/5",
    accent: "text-purple-400",
  },
  {
    title: "Software Development",
    description: "Create practical applications",
    path: "/projects/development",
    icon: Code2,
    color: "from-blue-500/20 to-cyan-500/5",
    accent: "text-blue-400",
  },
];

function ExpertiseButtons() {
  return (
<div
  id="expertise"
  className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12"
>

      {expertise.map((item, index) => {
        const Icon = item.icon;

        return (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 }}
          >
            <Link
              to={item.path}
              className={`group flex items-center justify-between
                p-5 rounded-2xl border border-white/10
                bg-gradient-to-br ${item.color}
                hover:border-purple-400/50
                hover:-translate-y-2 transition-all duration-300`}
            >
              <div>
                <Icon className={`${item.accent} mb-3`} size={25} />

                <h3 className="text-white font-semibold text-sm">
                  {item.title}
                </h3>

                <p className="text-gray-400 text-xs mt-1">
                  {item.description}
                </p>
              </div>

              <ArrowUpRight
                className={`${item.accent} group-hover:translate-x-1
                  group-hover:-translate-y-1 transition-transform`}
                size={20}
              />
            </Link>
          </motion.div>
        );
      })}

    </div>
  );
}

export default ExpertiseButtons;
