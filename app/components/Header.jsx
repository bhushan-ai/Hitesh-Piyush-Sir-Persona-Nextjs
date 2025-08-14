import { AuroraText } from "@/components/magicui/aurora-text";
import { SparklesText } from "@/components/magicui/sparkles-text";
import React from "react";

function Header() {
  return (
    <div className="w-full flex flex-col items-center text-center p-2 mt-2">
      <h1 className="text-4xl font-bold tracking-tighter md:2xl">
        Ai <AuroraText>Assistant's</AuroraText>
      </h1>
      <span className="mt-2">
        <SparklesText className="text-lg">
          Chat with coolest tech teacher' of India
        </SparklesText>
      </span>
    </div>
  );
}

export default Header;
