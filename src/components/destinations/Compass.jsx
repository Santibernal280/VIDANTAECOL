import { motion } from "framer-motion";

export default function Compass() {

    return (

        <motion.div

            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .8 }}

            className="
                absolute
                left-4
                top-4
                z-30
                sm:left-6
                sm:top-6
                md:left-10
                md:top-10
            "

        >

            <div
                className="
                    relative
                    flex
                    h-12
                    w-12
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-[#D8C6AA]/70
                    bg-white/30
                    backdrop-blur-xl
                    shadow-[0_15px_35px_rgba(185,150,90,.12)]
                    sm:h-16
                    sm:w-16
                    md:h-20
                    md:w-20
                "
            >

                {/* Glow */}

                <div className="absolute inset-1 rounded-full bg-gradient-to-br from-white/50 to-transparent md:inset-1.5"/>

                {/* Vertical */}

                <div className="absolute h-8 w-px bg-[#C6A06A]/50 sm:h-11 md:h-14"/>

                {/* Horizontal */}

                <div className="absolute h-px w-8 bg-[#C6A06A]/50 sm:w-11 md:w-14"/>

                {/* Diamante */}

                <div
                    className="
                        absolute
                        h-4
                        w-4
                        rotate-45
                        border
                        border-[#C6A06A]/80
                        sm:h-5
                        sm:w-5
                        md:h-7
                        md:w-7
                    "
                />

                {/* Centro */}

                <motion.div

                    animate={{
                        scale:[1,.85,1]
                    }}

                    transition={{
                        repeat:Infinity,
                        duration:3
                    }}

                    className="
                        h-1
                        w-1
                        rounded-full
                        bg-[#C6A06A]
                        md:h-1.5
                        md:w-1.5
                    "
                />

                {/* Letras */}

                <span className="absolute -top-2.5 text-[7px] tracking-[2px] text-[#8E7148] sm:-top-3 sm:text-[8px] md:-top-4 md:text-[9px] md:tracking-[3px]">
                    N
                </span>

                <span className="absolute -bottom-2.5 text-[7px] tracking-[2px] text-[#8E7148] sm:-bottom-3 sm:text-[8px] md:-bottom-4 md:text-[9px] md:tracking-[3px]">
                    S
                </span>

                <span className="absolute -left-2.5 text-[7px] tracking-[2px] text-[#8E7148] sm:-left-3 sm:text-[8px] md:-left-4 md:text-[9px] md:tracking-[3px]">
                    W
                </span>

                <span className="absolute -right-2.5 text-[7px] tracking-[2px] text-[#8E7148] sm:-right-3 sm:text-[8px] md:-right-4 md:text-[9px] md:tracking-[3px]">
                    E
                </span>

            </div>

        </motion.div>

    );

}