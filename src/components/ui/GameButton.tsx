"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GameButtonProps {
    children: React.ReactNode;
    onClick?: () => void;
    color?: "red" | "blue" | "green" | "yellow" | "purple" | "orange";
    className?: string;
    size?: "sm" | "md" | "lg";
}

const colorMap = {
    red: "bg-candy-red border-red-700 text-white",
    blue: "bg-bubble-blue border-teal-700 text-white",
    green: "bg-grass-green border-green-800 text-white",
    yellow: "bg-lemon-yellow border-yellow-600 text-zinc-800",
    purple: "bg-soft-purple border-purple-800 text-white",
    orange: "bg-orange-pop border-orange-700 text-white",
};

const sizeMap = {
    sm: "text-lg px-6 py-2 border-b-4 active:border-b-0 active:translate-y-1",
    md: "text-2xl px-8 py-4 border-b-6 active:border-b-0 active:translate-y-1.5",
    lg: "text-4xl px-12 py-6 border-b-8 active:border-b-0 active:translate-y-2",
};

export const GameButton = ({
    children,
    onClick,
    color = "blue",
    className,
    size = "md",
}: GameButtonProps) => {
    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClick}
            className={cn(
                "relative rounded-3xl font-bold transition-all shadow-lg select-none",
                colorMap[color],
                sizeMap[size],
                className
            )}
        >
            {children}
        </motion.button>
    );
};
