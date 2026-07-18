import { AnimatePresence, motion } from "framer-motion";

export default function DestinationMiniCard({ destination }) {

    if (!destination) return null;

    return (

        <AnimatePresence mode="wait">

            <motion.div

                key={destination.id}

                initial={{
                    opacity:0,
                    y:20,
                    scale:.95
                }}

                animate={{
                    opacity:1,
                    y:0,
                    scale:1
                }}

                exit={{
                    opacity:0,
                    y:10
                }}

                transition={{
                    duration:.45
                }}

                className="
                    absolute
                    left-10
                    bottom-10
                    z-40
                    w-[250px]
                    rounded-[24px]
                    border
                    border-[#E8DCC9]
                    bg-white/70
                    backdrop-blur-2xl
                    p-6
                    shadow-[0_18px_45px_rgba(185,150,95,.10)]
                "

            >

                <p
                    className="
                        text-[10px]
                        uppercase
                        tracking-[5px]
                        text-[#B9925F]
                    "
                >

                    Destino

                </p>

                <h3
                    className="
                        mt-3
                        font-display
                        text-3xl
                        leading-none
                        text-[#2B2723]
                    "
                >

                    {destination.name}

                </h3>

                <div
                    className="
                        mt-5
                        h-px
                        w-16
                        bg-[#C6A06A]
                    "
                />

                <p
                    className="
                        mt-5
                        text-sm
                        uppercase
                        tracking-[3px]
                        text-[#77716A]
                    "
                >

                    {destination.state}

                </p>

            </motion.div>

        </AnimatePresence>

    );

}