import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export function ImageLinkArrow({ href = "#", className = "" }) {

    return (

        <div className={`absolute bottom-5 right-5 z-10 md:bottom-6 md:right-6 ${className}`}>

            <motion.a
                href={href}
                initial="rest"
                whileHover="hover"
                animate="rest"
                className="relative flex h-9 w-9 items-center justify-center"
            >

                <motion.span
                    variants={{
                        rest: { x: 0, y: 0 },
                        hover: { x: 3, y: -3 },
                    }}
                    transition={{ duration: .3, ease: "easeOut" }}
                    className="flex items-center justify-center"
                >

                    <ArrowUpRight
                        size={26}
                        strokeWidth={1.5}
                        className="text-[#D9BE93] drop-shadow-[0_1px_3px_rgba(0,0,0,.35)]"
                    />

                </motion.span>

            </motion.a>

        </div>

    );

}

export function TextLinkCta({ href = "#", label, className = "" }) {

    return (

        <motion.a

            href={href}

            whileHover={{
                x: 8,
            }}

            transition={{
                duration: .25,
            }}

            className={`group flex items-center gap-3 text-[#C7A76C] ${className}`}

        >

            <span className="text-sm uppercase tracking-[4px]">

                {label}

            </span>

            <motion.div

                whileHover={{
                    x: 4,
                }}

            >

                <ArrowRight size={18} />

            </motion.div>

        </motion.a>

    );

}