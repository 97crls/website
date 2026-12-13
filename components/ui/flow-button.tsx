"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface FlowButtonProps {
  text?: string;
  /** When set, renders a link instead of a <button>. */
  href?: string;
  /**
   * "solid": primary action, black fill with white text.
   * "outline": secondary action, black outline with black text.
   * Both fill with the purple highlight on hover.
   */
  variant?: "solid" | "outline";
  className?: string;
  onClick?: () => void;
}

export function FlowButton({
  text = "Modern Button",
  href,
  variant = "outline",
  className,
  onClick,
}: FlowButtonProps) {
  const solid = variant === "solid";

  const classes = cn(
    "group relative flex w-fit items-center gap-1 overflow-hidden rounded-[4px] border-[1.5px] border-[#111111] hover:border-highlight px-8 py-3 text-sm font-semibold cursor-pointer transition-all duration-[600ms] ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]",
    solid
      ? "bg-[#111111] text-white"
      : "bg-transparent text-[#111111] hover:text-white",
    className,
  );
  const arrowColor = solid
    ? "stroke-white"
    : "stroke-[#111111] group-hover:stroke-white";

  const content = (
    <>
      {/* Left arrow (arr-2) */}
      <ArrowRight
        aria-hidden="true"
        className={cn(
          "absolute w-4 h-4 left-[-25%] fill-none z-[9] group-hover:left-4 transition-all duration-[800ms] ease-[cubic-bezier(0.34,1.56,0.64,1)]",
          arrowColor,
        )}
      />
      {/* Text */}
      <span className="relative z-[1] -translate-x-3 group-hover:translate-x-3 transition-all duration-[800ms] ease-out">
        {text}
      </span>
      {/* Fill that grows on hover */}
      <span
        aria-hidden="true"
        className={cn(
          "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-[50%] opacity-0 group-hover:w-[320px] group-hover:h-[320px] group-hover:opacity-100 transition-all duration-[800ms] ease-[cubic-bezier(0.19,1,0.22,1)]",
          "bg-highlight",
        )}
      ></span>
      {/* Right arrow (arr-1) */}
      <ArrowRight
        aria-hidden="true"
        className={cn(
          "absolute w-4 h-4 right-4 fill-none z-[9] group-hover:right-[-25%] transition-all duration-[800ms] ease-[cubic-bezier(0.34,1.56,0.64,1)]",
          arrowColor,
        )}
      />
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes} onClick={onClick}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} onClick={onClick}>
      {content}
    </button>
  );
}

export default FlowButton;
