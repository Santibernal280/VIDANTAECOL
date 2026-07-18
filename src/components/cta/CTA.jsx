import { motion } from "framer-motion";
import {
    MessageCircle,
    Check
} from "lucide-react";

import Container from "../ui/Container";
import Section from "../ui/Section";

export default function CTA() {
    return (
        <Section
            id="cta"
            className="relative overflow-hidden bg-[#F8F8F8]"
        >
            <motion.div
                animate={{
                    scale: [1, 1.08, 1],
                    opacity: [0.2, 0.35, 0.2],
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#B89774]/10 blur-[170px]"
            />

            <Container>
                <motion.div
                    initial={{
                        opacity: 0,
                        y: 60,
                    }}
                    whileInView={{
                        opacity: 1,
                        y: 0,
                    }}
                    viewport={{
                        once: true,
                        amount: 0.4,
                    }}
                    transition={{
                        duration: 0.8,
                    }}
                    className="relative mx-auto flex min-h-[80vh] max-w-5xl flex-col items-center justify-center text-center"
                >
                    <motion.div
                        initial={{
                            width: 0,
                        }}
                        whileInView={{
                            width: 120,
                        }}
                        transition={{
                            duration: 1,
                        }}
                        className="mb-10 h-px bg-[#B89774]"
                    />

                    <p className="uppercase tracking-[8px] text-sm text-[#B89774]">
                        Embajadores autorizados de vidanta
                    </p>

                    <h2 className="mt-8 max-w-4xl font-serif text-5xl leading-tight text-[#1A1A1A] lg:text-7xl">
                        Tu experiencia

                        <span className="block text-[#B89774]">
                            de lujo comienza aquí.
                        </span>
                    </h2>

                    <p className="mt-10 max-w-3xl text-lg leading-9 text-[#666666]">
                        Reserva con nosotros y accede a descuentos exclusivos,
                        atención personalizada y beneficios especiales para
                        disfrutar una experiencia Vidanta inolvidable desde el
                        primer momento.
                    </p>

                    <motion.a
    href={`https://wa.me/573052460942?text=${encodeURIComponent("Hola, quiero información sobre los beneficios exclusivos ✨")}`}
    target="_blank"
    rel="noopener noreferrer"
    whileHover={{
        scale: 1.04,
        y: -4,
    }}
    whileTap={{
        scale: .97,
    }}
    className="group relative mt-16 overflow-hidden rounded-full bg-[#B89774] px-10 py-5 text-white shadow-[0_12px_35px_rgba(184,151,116,.30)] transition-all duration-500 hover:bg-[#A8866A]"
>

    <motion.div

        initial={{
            x: "-150%",
        }}

        whileHover={{
            x: "170%",
        }}

        transition={{
            duration: .9,
        }}

        className="absolute inset-y-0 w-28 rotate-12 bg-white/20 blur-xl"

    />

    <span className="relative flex items-center gap-4 uppercase tracking-[4px]">

        <motion.div

            whileHover={{
                rotate: 12,
                scale: 1.15,
            }}

            transition={{
                duration: .25,
            }}

        >

            <MessageCircle size={22} />

        </motion.div>

        <span>

            Reservar por WhatsApp

        </span>

    </span>

</motion.a>

                    <div className="mt-14 flex flex-wrap items-center justify-center gap-8 text-sm text-[#666666]">
                        <div className="flex items-center gap-2">
                            <Check
                                size={16}
                                className="text-[#B89774]"
                            />

                            <span>Descuentos exclusivos</span>
                        </div>

                        <div className="flex items-center gap-2">
                            <Check
                                size={16}
                                className="text-[#B89774]"
                            />

                            <span>Atención personalizada</span>
                        </div>

                        <div className="flex items-center gap-2">
                            <Check
                                size={16}
                                className="text-[#B89774]"
                            />

                            <span>Asesoría durante tu reserva</span>
                        </div>
                    </div>

                    <p className="mt-10 max-w-2xl text-sm leading-7 text-[#999999]">
                        Nuestro equipo te acompañará durante todo el proceso,
                        verificando disponibilidad, resolviendo tus dudas y
                        ayudándote a obtener los beneficios exclusivos de
                        reservar con nostros en vindanta.
                    </p>

                    <motion.div
                        initial={{
                            width: 0,
                        }}
                        whileInView={{
                            width: 220,
                        }}
                        transition={{
                            delay: 0.5,
                            duration: 1,
                        }}
                        className="mt-16 h-px bg-gradient-to-r from-transparent via-[#B89774] to-transparent"
                    />
                </motion.div>
            </Container>
        </Section>
    );
}
