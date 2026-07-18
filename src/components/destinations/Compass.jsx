import { motion } from "framer-motion";

export default function Compass() {

    return (

        <motion.div

            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .8 }}

            className="
                absolute
                left-10
                top-10
                z-30
            "

        >

            <div
                className="
                    relative
                    flex
                    h-20
                    w-20
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-[#D8C6AA]/70
                    bg-white/30
                    backdrop-blur-xl
                    shadow-[0_15px_35px_rgba(185,150,90,.12)]
                "
            >

                {/* Glow */}

                <div className="absolute inset-1.5 rounded-full bg-gradient-to-br from-white/50 to-transparent"/>

                {/* Vertical */}

                <div className="absolute h-14 w-px bg-[#C6A06A]/50"/>

                {/* Horizontal */}

                <div className="absolute h-px w-14 bg-[#C6A06A]/50"/>

                {/* Diamante */}

                <div
                    className="
                        absolute
                        h-7
                        w-7
                        rotate-45
                        border
                        border-[#C6A06A]/80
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
                        h-1.5
                        w-1.5
                        rounded-full
                        bg-[#C6A06A]
                    "
                />

                {/* Letras */}

                <span className="absolute -top-4 text-[9px] tracking-[3px] text-[#8E7148]">
                    N
                </span>

                <span className="absolute -bottom-4 text-[9px] tracking-[3px] text-[#8E7148]">
                    S
                </span>

                <span className="absolute -left-4 text-[9px] tracking-[3px] text-[#8E7148]">
                    W
                </span>

                <span className="absolute -right-4 text-[9px] tracking-[3px] text-[#8E7148]">
                    E
                </span>

            </div>

        </motion.div>

    );

}