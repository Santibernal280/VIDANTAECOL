import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";

export default function Question({

    item,
    index,

}) {

    const [open, setOpen] = useState(false);

    return (

        <motion.article

            initial={{
                opacity: 0,
                y: 40,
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
                duration: .5,
                delay: index * .08,
            }}

            className="group overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.03] backdrop-blur-xl"

        >

            {/* Botón */}

            <button

                onClick={() => setOpen(!open)}

                className="relative flex w-full items-center justify-between px-8 py-7 text-left transition-all duration-300 hover:bg-white/[0.02]"

            >

                {/* Glow */}

                <div className="absolute inset-0 opacity-0 transition duration-700 group-hover:opacity-100">

                    <div className="absolute inset-0 bg-[#C7A76C]/5 blur-3xl"/>

                </div>

                {/* Pregunta */}

              <h3 className="relative z-10 pr-6 font-serif text-2xl leading-snug text-black">
    {item.question}
</h3>
                {/* Icono */}

                <motion.div

                    animate={{
                        rotate: open ? 45 : 0,
                    }}

                    transition={{
                        duration: .35,
                    }}

                    className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-[#C7A76C]/20 bg-[black]/10"

                >

                    <Plus

                        size={20}

                        className="text-[#C7A76C]"

                    />

                </motion.div>

            </button>

            {/* Línea */}

            <motion.div

                animate={{
                    scaleX: open ? 1 : 0,
                }}

                className="h-px origin-left bg-gradient-to-r from-[#C7A76C] via-[#E8D4A2] to-transparent"

            />

            {/* Respuesta */}

            <AnimatePresence initial={false}>

                {open && (

                    <motion.div

                        initial={{
                            height: 0,
                            opacity: 0,
                        }}

                        animate={{
                            height: "auto",
                            opacity: 1,
                        }}

                        exit={{
                            height: 0,
                            opacity: 0,
                        }}

                        transition={{
                            duration: .45,
                            ease: "easeInOut",
                        }}

                        className="overflow-hidden"

                    >

                        <motion.p

                            initial={{
                                y: 12,
                            }}

                            animate={{
                                y: 0,
                            }}

                            exit={{
                                y: 12,
                            }}

                            transition={{
                                duration: .3,
                            }}

                            className="px-8 pb-8 pt-6 leading-8 text-neutral-400"

                        >

                            {item.answer}

                        </motion.p>

                    </motion.div>

                )}

            </AnimatePresence>

        </motion.article>

    );

}