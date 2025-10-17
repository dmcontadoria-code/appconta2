import React from "react";
import { motion } from "motion/react";

interface NavItem {
  id: number;
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}

interface FuturisticNavProps {
  items: NavItem[];
  activeIndex: number;
}

const FuturisticNav = ({ items, activeIndex }: FuturisticNavProps) => {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 md:hidden">
      <div className="relative flex items-center justify-center gap-3 bg-white/90 backdrop-blur-2xl rounded-full px-4 py-3 shadow-2xl border border-gray-200/50 overflow-hidden">
        
        {/* Active Indicator Glow */}
        <motion.div
          layoutId="active-indicator"
          className="absolute w-14 h-14 bg-gradient-to-r from-[#3B82F6] to-[#34D399] rounded-full blur-2xl -z-10 opacity-60"
          animate={{
            left: `calc(${activeIndex * (100 / items.length)}% + ${100 / items.length / 2}%)`,
            translateX: "-50%",
          }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
        />

        {items.map((item, index) => {
          const isActive = index === activeIndex;
          return (
            <motion.div key={item.id} className="relative flex flex-col items-center group">
              {/* Button */}
              <motion.button
                onClick={item.onClick}
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.95 }}
                animate={{ 
                  scale: isActive ? 1.3 : 1,
                  color: isActive ? "#3B82F6" : "#6B7280"
                }}
                className="flex items-center justify-center w-12 h-12 relative z-10 transition-colors"
              >
                {item.icon}
              </motion.button>

              {/* Tooltip */}
              <span className="absolute bottom-full mb-2 px-2 py-1 text-xs rounded-md bg-gray-800 text-white opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                {item.label}
              </span>

              {/* Active Indicator Dot */}
              {isActive && (
                <motion.div
                  layoutId="active-dot"
                  className="absolute -bottom-1 w-1 h-1 rounded-full bg-[#3B82F6]"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default FuturisticNav;
