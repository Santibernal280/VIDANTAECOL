import { motion, AnimatePresence } from "framer-motion";

export default function DestinationMarker({
    destination,
    name,
    position,
    labelSide = "right",
}) {

    const active = destination?.name === name;

    return (

        <div

            className="absolute z-30"

            style={position}

        >

            {/* Línea */}

            <AnimatePresence>

                {active && (

                    <motion.div

                        initial={{
                            height:0,
                            opacity:0
                        }}

                        animate={{
                            height:54,
                            opacity:1
                        }}

                        exit={{
                            opacity:0,
                            height:0
                        }}

                        transition={{
                            duration:.35
                        }}

                        className="
                            absolute
                            bottom-3
                            left-1/2
                            w-px
                            -translate-x-1/2
                            bg-gradient-to-t
                            from-[#C6A06A]
                            to-transparent
                        "

                    />

                )}

            </AnimatePresence>

            {/* Halo */}

            {active && (

                <motion.div

                    animate={{
                        scale:[1,1.35,1],
                        opacity:[.25,.08,.25]
                    }}

                    transition={{
                        repeat:Infinity,
                        duration:2.5
                    }}

                    className="
                        absolute
                        left-1/2
                        top-1/2
                        h-10
                        w-10
                        -translate-x-1/2
                        -translate-y-1/2
                        rounded-full
                        bg-[#C6A06A]
                        blur-xl
                    "

                />

            )}

            {/* Punto */}

            <motion.div

                animate={
                    active
                        ? {
                            scale:[1,1.18,1]
                        }
                        : {}
                }

                transition={{
                    repeat:Infinity,
                    duration:2
                }}

                className="
                    relative
                    flex
                    h-4
                    w-4
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-white
                    bg-[#C6A06A]
                    shadow-[0_0_18px_rgba(198,160,106,.45)]
                "

            >

                <div

                    className="
                        h-1.5
                        w-1.5
                        rounded-full
                        bg-white
                    "

                />

            </motion.div>

            {/* Etiqueta */}

            <AnimatePresence>

                {active && (

                    <motion.div

                        initial={{
                            opacity:0,
                            y:10
                        }}

                        animate={{
                            opacity:1,
                            y:0
                        }}

                        exit={{
                            opacity:0,
                            y:8
                        }}

                        transition={{
                            duration:.3
                        }}

                        className={`
                            absolute
                            top-1/2
                            -translate-y-1/2
                            whitespace-nowrap
                            ${labelSide === "left" ? "right-7" : "left-7"}
                        `}

                    >

                        <div

                            className="
                                rounded-full
                                border
                                border-[#E7D9C3]
                                bg-white/85
                                backdrop-blur-xl
                                px-5
                                py-2
                                shadow-[0_12px_25px_rgba(190,150,95,.15)]
                            "

                        >

                            <p

                                className="
                                    text-[11px]
                                    uppercase
                                    tracking-[4px]
                                    text-[#B9925F]
                                "

                            >

                                {name}

                            </p>

                        </div>

                    </motion.div>

                )}

            </AnimatePresence>

        </div>

    );

}