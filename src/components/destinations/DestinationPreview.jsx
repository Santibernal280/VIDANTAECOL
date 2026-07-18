import Button from "../ui/Button";
import DestinationMap from "./DestinationMap";
import DestinationInfo from "./DestinationInfo";
import DestinationFeatures from "./DestinationFeatures";

import { motion, AnimatePresence } from "framer-motion";
export default function DestinationPreview({ destination }) {
    return (
        <div className="relative overflow-hidden rounded-[42px] border border-[#D8C5A7] bg-[#FBF9F5] shadow-[0_35px_80px_rgba(180,150,100,.18)]">

            {/* Glow superior muy sutil */}

            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(200,161,107,.14),transparent_55%)]" />

            {/* Glow inferior */}

            <div className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-[#C8A16B]/10 blur-[140px]" />

            <div className="relative grid min-h-[760px] lg:grid-cols-[1.65fr_.85fr]">

                {/* MAPA */}

                <div className="relative overflow-hidden">

                    <AnimatePresence mode="wait">

                        <motion.div
                            key={destination?.name}
                            initial={{
                                opacity: 0,
                                scale: .985,
                            }}
                            animate={{
                                opacity: 1,
                                scale: 1,
                            }}
                            exit={{
                                opacity: 0,
                            }}
                            transition={{
                                duration: .45,
                            }}
                            className="h-full"
                        >

                            <DestinationMap
                                destination={destination}
                            />

                        </motion.div>

                    </AnimatePresence>

                </div>

                {/* PANEL */}

                <div className="relative flex items-center justify-center border-l border-[#E8DAC5] bg-white/65 backdrop-blur-xl">

                    <AnimatePresence mode="wait">

                        <motion.div
                            key={destination?.id}
                            initial={{
                                opacity: 0,
                                x: 40,
                            }}
                            animate={{
                                opacity: 1,
                                x: 0,
                            }}
                            exit={{
                                opacity: 0,
                                x: 40,
                            }}
                            transition={{
                                duration: .45,
                            }}
                            className="w-full"
                        >

                            <DestinationInfo
                                destination={destination}
                            />

                        </motion.div>

                    </AnimatePresence>

                </div>

            </div>

        </div>
    );
}