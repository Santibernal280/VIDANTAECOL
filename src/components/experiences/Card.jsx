import { motion } from "framer-motion";

import { ImageLinkArrow, TextLinkCta } from "../ui/CardLink";
import {
    useMotionValue,
    useSpring,
    useTransform,
} from "framer-motion";

export default function ExperienceCard({
    title,
    subtitle,
    description,
    image,
    href = "#",
}) {

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const rotateX = useSpring(
        useTransform(mouseY, [-250, 250], [6, -6]),
        {
            stiffness: 120,
            damping: 18,
        }
    );

    const rotateY = useSpring(
        useTransform(mouseX, [-250, 250], [-6, 6]),
        {
            stiffness: 120,
            damping: 18,
        }
    );

    function handleMouseMove(e) {

        const rect = e.currentTarget.getBoundingClientRect();

        mouseX.set(
            e.clientX - rect.left - rect.width / 2
        );

        mouseY.set(
            e.clientY - rect.top - rect.height / 2
        );

    }

    function handleLeave() {

        mouseX.set(0);
        mouseY.set(0);

    }

    return (

        <motion.article

            initial={{
                opacity: 0,
                y: 60,
                filter: "blur(10px)",
            }}

            whileInView={{
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
            }}

            viewport={{
                once: true,
                amount: .35,
            }}

            transition={{
                duration: .9,
            }}

            className="group grid items-center gap-16 lg:grid-cols-2"

        >

            {/* ================= IMAGE ================= */}

            <motion.div

                onMouseMove={handleMouseMove}
                onMouseLeave={handleLeave}

                style={{
                    rotateX,
                    rotateY,
                    transformStyle: "preserve-3d",
                }}

                whileHover={{
                    y: -8,
                }}

                transition={{
                    duration: .35,
                }}

                className="relative overflow-hidden rounded-[38px] border border-[#C7A76C]/20 bg-neutral-900 shadow-[0_20px_60px_rgba(0,0,0,.20)]"

            >

                {/* Glow */}

                <div className="absolute -inset-20 bg-[#C7A76C]/10 blur-[120px] opacity-0 transition duration-700 group-hover:opacity-100" />

                {/* Imagen */}

                <motion.img

                    src={image}
                    alt={title}

                    whileHover={{
                        scale: 1.08,
                    }}

                    transition={{
                        duration: 1,
                    }}

                    className="aspect-[16/10] h-full w-full object-cover"

                />

                {/* Overlay */}

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

                {/* Badge */}

                <motion.div

                    initial={{
                        opacity: 0,
                        x: -20,
                    }}

                    whileInView={{
                        opacity: 1,
                        x: 0,
                    }}

                    transition={{
                        delay: .3,
                    }}

                    className="absolute left-7 top-7 rounded-full border border-[#C7A76C]/20 bg-black/55 px-6 py-3 backdrop-blur-xl"

                >

                    <p className="text-xs uppercase tracking-[4px] text-[#C7A76C] md:text-sm">

                        {subtitle}

                    </p>

                </motion.div>

                <ImageLinkArrow href={href} />

            </motion.div>

            {/* ================= CONTENT ================= */}

            <div>

                <motion.h2

                    initial={{
                        opacity: 0,
                        y: 20,
                    }}

                    whileInView={{
                        opacity: 1,
                        y: 0,
                    }}

                    transition={{
                        delay: .2,
                    }}

                    className="font-serif text-5xl leading-tight text-[#1A1A1A]"

                >

                    {title}

                </motion.h2>

                <motion.div

                    initial={{
                        width: 0,
                    }}

                    whileInView={{
                        width: 90,
                    }}

                    transition={{
                        delay: .35,
                        duration: .8,
                    }}

                    className="mt-5 h-px bg-gradient-to-r from-[#C7A76C] to-transparent"

                />

                <motion.p

                    initial={{
                        opacity: 0,
                        y: 20,
                    }}

                    whileInView={{
                        opacity: 1,
                        y: 0,
                    }}

                    transition={{
                        delay: .45,
                    }}

                    className="mt-8 leading-8 text-[#666666]"

                >

                    {description}

                </motion.p>

                <TextLinkCta
                    href={href}
                    label="Explore Experience"
                    className="mt-12"
                />

            </div>

        </motion.article>

    );

}