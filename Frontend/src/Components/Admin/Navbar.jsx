import React from "react";
import { Home, Settings, User, LogOut, AreaChart } from "lucide-react";
import { motion } from "framer-motion";

const navItems = [
  { icon: <Home size={20} />, label: "Home", link: "/dashboard" },
  { icon: <User size={20} />, label: "Profile", link: "" },
  { icon: <Settings size={20} />, label: "Settings", link: "" },
  { icon: <AreaChart size={20} />, label: "Analysis", link: "/dashboard/analysis" },
  { icon: <LogOut size={20} />, label: "Logout", link: "/" },
];

const Sidebar = () => {
  return (
    <motion.div
      initial={{ width: "4rem" }}
      whileHover={{ width: "14rem" }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="fixed top-0 left-0 h-full bg-white/10 backdrop-blur-lg shadow-xl border-r border-white/20 z-50 flex flex-col items-start p-2 overflow-hidden transition-all duration-300"
    >
      {navItems.map((item, idx) => (
        <motion.a
          key={idx}
          href={item.link}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center w-full gap-3 p-3 rounded-xl text-[#f15a24] hover:bg-[#f15a24]/10 hover:text-[#f15a24] transition-all duration-200 cursor-pointer group"
        >
          <div className="min-w-[24px] group-hover:text-[#f15a24] transition">{item.icon}</div>
          <span className="whitespace-nowrap overflow-hidden text-sm font-medium">
            {item.label}
          </span>
        </motion.a>
      ))}
    </motion.div>
  );
};

export default Sidebar;
