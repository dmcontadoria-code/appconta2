import React from 'react';

type MenuItem = {
  title: string;
  icon: React.ReactNode;
  gradientFrom: string;
  gradientTo: string;
  onClick?: () => void;
};

type GradientMenuProps = {
  items: MenuItem[];
};

export default function GradientMenu({ items }: GradientMenuProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 md:hidden bg-white border-t border-border z-40">
      <ul className="flex justify-around items-center py-3 px-2">
        {items.map(({ title, icon, gradientFrom, gradientTo, onClick }, idx) => (
          <li
            key={idx}
            style={
              {
                '--gradient-from': gradientFrom,
                '--gradient-to': gradientTo,
              } as React.CSSProperties
            }
            onClick={onClick}
            className="relative w-[56px] h-[56px] bg-white shadow-md rounded-full flex items-center justify-center transition-all duration-500 hover:w-[140px] hover:shadow-lg group cursor-pointer active:scale-95"
          >
            {/* Gradient background on hover */}
            <span className="absolute inset-0 rounded-full bg-[linear-gradient(45deg,var(--gradient-from),var(--gradient-to))] opacity-0 transition-all duration-500 group-hover:opacity-100"></span>
            
            {/* Blur glow */}
            <span className="absolute top-[8px] inset-x-0 h-full rounded-full bg-[linear-gradient(45deg,var(--gradient-from),var(--gradient-to))] blur-[12px] opacity-0 -z-10 transition-all duration-500 group-hover:opacity-40"></span>

            {/* Icon */}
            <span className="relative z-10 transition-all duration-500 group-hover:scale-0 delay-0">
              <span className="text-2xl text-gray-500">{icon}</span>
            </span>

            {/* Title */}
            <span className="absolute text-white uppercase tracking-wide text-xs transition-all duration-500 scale-0 group-hover:scale-100 delay-150">
              {title}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
