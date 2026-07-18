import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function Benefits({

    icon: Icon,
    title,
    description,
    index,

}) {

    return (

        <motion.article

            initial={{
                opacity: 0,
                y: 45,
                filter: "blur(10px)",
            }}

            whileInView={{
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
            }}

            viewport={{
                once: true,
                amount: .3,
            }}

            transition={{
                duration: .6,
                delay: index * .12,
            }}

            whileHover={{
                y: -10,
            }}

            className="group relative overflow-hidden rounded-[34px] border border-[#E0E0E0] bg-white p-8 shadow-sm"

        >

            {/* Glow */}

            <div className="absolute -right-20 -top-20 h-52 w-52 rounded-full bg-[#C7A76C]/10 blur-3xl opacity-0 transition duration-700 group-hover:opacity-100" />

            {/* Número */}

            <span className="absolute right-6 top-4 font-serif text-7xl leading-none text-black">

                0{index + 1}

            </span>

            {/* Icono */}

            <motion.div

                whileHover={{
                    rotate: 12,
                    scale: 1.08,
                }}

                transition={{
                    duration: .35,
                }}

                className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-[#C7A76C]/20 bg-[#C7A76C]/10"

            >

                <Icon

                    size={30}

                    className="text-[#C7A76C]"

                />

            </motion.div>

            {/* Título */}

            <motion.h3

                initial={{
                    opacity: 0,
                    y: 10,
                }}

                whileInView={{
                    opacity: 1,
                    y: 0,
                }}

                transition={{
                    delay: .2,
                }}

                className="mt-8 font-serif text-3xl leading-tight text-[#1A1A1A]"

            >

                {title}

            </motion.h3>

            {/* Línea */}

            <motion.div

                initial={{
                    width: 0,
                }}

                whileInView={{
                    width: 90,
                }}

                transition={{
                    delay: .3,
                    duration: .7,
                }}

                className="mt-5 h-px bg-gradient-to-r from-[#C7A76C] to-transparent"

            />

            {/* Descripción */}

            <motion.p

                initial={{
                    opacity: 0,
                    y: 15,
                }}

                whileInView={{
                    opacity: 1,
                    y: 0,
                }}

                transition={{
                    delay: .4,
                }}

                className="mt-6 leading-8 text-[#666666]"

            >

                {description}

            </motion.p>

            {/* Botón */}

            <motion.button

                whileHover={{
                    x: 6,
                }}

                transition={{
                    duration: .25,
                }}

                className="group mt-10 flex items-center gap-3 text-[#C7A76C]"

            >
                <motion.div

                    whileHover={{
                        x: 4,
                    }}

                >

                    <ArrowUpRight size={18} />

                </motion.div>

            </motion.button>

            {/* Línea inferior */}

            <motion.div

                initial={{
                    scaleX: 0,
                }}

                whileHover={{
                    scaleX: 1,
                }}

                transition={{
                    duration: .4,
                }}

                className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-gradient-to-r from-[#C7A76C] via-[#E8D4A2] to-transparent"

            />

        </motion.article>

    );

}