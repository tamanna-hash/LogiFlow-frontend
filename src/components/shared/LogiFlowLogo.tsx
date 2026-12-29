import { cn } from "@/lib/utils";

interface LogiFlowLogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
}

export function LogiFlowLogo({ className, size = 32, showText = true }: LogiFlowLogoProps) {
  return (
    <div className={cn("flex items-center gap-2 shrink-0", className)}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        {/* Background Circle */}
        <circle cx="100" cy="100" r="95" fill="currentColor" opacity="0.1" />
        
        {/* 3D Box */}
        <g transform="translate(100, 100)">
          {/* Front face */}
          <path
            d="M-30,-15 L30,-15 L30,25 L-30,25 Z"
            fill="currentColor"
            opacity="0.3"
          />
          
          {/* Top face */}
          <path
            d="M-30,-15 L0,-35 L60,-35 L30,-15 Z"
            fill="currentColor"
            opacity="0.5"
          />
          
          {/* Side face */}
          <path
            d="M30,-15 L60,-35 L60,5 L30,25 Z"
            fill="currentColor"
            opacity="0.4"
          />
          
          {/* Box outline */}
          <path
            d="M-30,-15 L0,-35 L60,-35 L30,-15 L30,25 L60,5 L60,-35 M30,-15 L-30,-15 L-30,25 L30,25"
            stroke="currentColor"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        
        {/* Dynamic Flow Arrows */}
        <g opacity="0.8">
          {/* Top Right Arrow */}
          <path
            d="M140 50 Q150 40 160 50"
            stroke="currentColor"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M160 50 L155 45 M160 50 L155 55"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
          />
          
          {/* Right Arrow */}
          <path
            d="M150 100 L170 100"
            stroke="currentColor"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M170 100 L165 95 M170 100 L165 105"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
          />
          
          {/* Bottom Left Arrow */}
          <path
            d="M60 150 Q50 160 40 150"
            stroke="currentColor"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M40 150 L45 145 M40 150 L45 155"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>
      </svg>
      
      {showText && (
        <span className="font-bold text-base tracking-tight whitespace-nowrap">
          <span>Logi</span>
          <span style={{ color: '#2cb4c3' }}>Flow</span>
        </span>
      )}
    </div>
  );
}
