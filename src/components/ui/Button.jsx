import clsx from "clsx";
import { ArrowRight } from "lucide-react";

export default function Button({
    children,
    href = "#",
    variant = "primary",
    icon = false,
}) {
    return (
        <a
            href={href}
            className={clsx(
                "group inline-flex items-center justify-center gap-3 rounded-full px-8 py-4 text-sm font-medium transition-all duration-500",

                variant === "primary" &&
                    `
                    bg-[#B89774]
                    text-white
                    shadow-[0_12px_35px_rgba(184,151,116,.30)]
                    hover:bg-[#A8866A]
                    hover:-translate-y-1
                    hover:shadow-[0_18px_40px_rgba(184,151,116,.40)]
                `,

                variant === "secondary" &&
                    `
                    bg-white
                    border
                    border-[#E0E0E0]
                    text-[#1A1A1A]
                    hover:border-[#B89774]
                    hover:-translate-y-1
                    hover:shadow-lg
                `,

                variant === "ghost" &&
                    `
                    text-[#B89774]
                    hover:text-[#A8866A]
                `
            )}
        >
            {children}

            {icon && (
                <ArrowRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                />
            )}
        </a>
    );
}
