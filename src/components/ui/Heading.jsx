import { motion } from "framer-motion";

export default function Heading({
    title,
    description,
    center = false,
    theme = "light", // "light" = fondo claro (texto oscuro) | "dark" = fondo oscuro (texto blanco)
}) {
    return (
        <div className={`${center ? "mx-auto text-center" : ""} max-w-4xl`}>

            <motion.h2
                initial={{
                    opacity: 0,
                    y: 25,
                }}
                whileInView={{
                    opacity: 1,
                    y: 0,
                }}
                viewport={{
                    once: true,
                    amount: .3,
                }}
                transition={{
                    duration: .7,
                }}
                className={`
                    font-heading
                    text-5xl
                    leading-tight
                    tracking-[-0.03em]
                    md:text-6xl
                    ${theme === "dark" ? "text-white" : "text-[#2D2925]"}
                `}
            >
                {title}
            </motion.h2>

            {description && (

                <motion.p
                    initial={{
                        opacity: 0,
                        y: 18,
                    }}
                    whileInView={{
                        opacity: 1,
                        y: 0,
                    }}
                    viewport={{
                        once: true,
                    }}
                    transition={{
                        delay: .15,
                    }}
                    className={`
                        mt-8
                        max-w-3xl
                        text-lg
                        leading-9
                        md:text-xl
                        ${theme === "dark" ? "text-neutral-300" : "text-[#70675E]"}
                    `}
                >
                    {description}
                </motion.p>

            )}

        </div>
    );
}