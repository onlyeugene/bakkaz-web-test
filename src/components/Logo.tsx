import React from "react";

interface LogoProps {
  size?: "sm" | "md" | "lg";
}

const Logo: React.FC<LogoProps> = ({ size = "md" }) => {
  const sizes = {
    sm: "text-xl",
    md: "text-2xl",
    lg: "text-4xl",
  };

  return (
    <div
      className={`font-black tracking-tighter ${sizes[size]} flex flex-col items-center leading-none`}
    >
      <span className="text-[#A855F7] hover:text-[#D946EF] transition-colors cursor-pointer">
        logo
      </span>
      {/* Small accent dot found in the mockup */}
      <div className="flex gap-1 mt-[-2px]">
        <div className="w-1 h-1 rounded-full bg-[#D946EF]" />
        <div className="w-1 h-1 rounded-full bg-[#A855F7]" />
      </div>
    </div>
  );
};

export default Logo;
