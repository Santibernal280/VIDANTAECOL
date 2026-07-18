import { motion } from "framer-motion";
import {
    MessageCircle,
    Mail,
} from "lucide-react";

import Container from "../ui/Container";
import Section from "../ui/Section";

export default function Footer() {

    const links = [
        {
            title: "Inicio",
            href: "#inicio",
        },
        {
            title: "Destinos",
            href: "#destinos",
        },
        {
            title: "Experiencias",
            href: "#experiencias",
        },
        {
            title: "Beneficios",
            href: "#ambassador",
        },
        {
            title: "Preguntas frecuentes",
            href: "#faq",
        },
    ];

    return (

        <Section
            className="relative overflow-hidden border-t border-[#E0E0E0] bg-white py-24"
        >

            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(184,151,116,.06),transparent_70%)]" />

            <Container>

                <motion.div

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
                    }}

                    transition={{
                        duration: .8,
                    }}

                    className="relative text-center"

                >

                    <p className="uppercase tracking-[8px] text-[#B89774] text-sm">

                        Embajadores Vidanta

                    </p>

                    <h2 className="mt-6 font-serif text-5xl text-[#1A1A1A]">

                        El lujo comienza desde el momento de tu reserva.

                    </h2>

                    <p className="mx-auto mt-8 max-w-3xl leading-8 text-[#666666]">

                        Reserva con nosotros y disfruta descuentos exclusivos,
                        atención personalizada y beneficios especiales durante
                        todo el proceso de reserva.

                    </p>

                </motion.div>

                <motion.div

                    initial={{
                        opacity: 0,
                        y: 20,
                    }}

                    whileInView={{
                        opacity: 1,
                        y: 0,
                    }}

                    transition={{
                        delay: .25,
                    }}

                    className="mt-20 flex flex-wrap justify-center gap-10"

                >

                    {links.map((item) => (

                        <a

                            key={item.title}

                            href={item.href}

                            className="group relative uppercase tracking-[3px] text-sm text-[#666666] transition hover:text-[#B89774]"

                        >

                            {item.title}

                            <span className="absolute -bottom-2 left-0 h-px w-0 bg-[#B89774] transition-all duration-300 group-hover:w-full" />

                        </a>

                    ))}

                </motion.div>

                <motion.div

                    initial={{
                        opacity: 0,
                    }}

                    whileInView={{
                        opacity: 1,
                    }}

                    transition={{
                        delay: .45,
                    }}

                    className="mt-20 flex justify-center gap-8"

                >

                    <a

                        href="#"

                        className="flex h-14 w-14 items-center justify-center rounded-full border border-[#E0E0E0] text-[#B89774] transition hover:border-[#B89774] hover:bg-[#B89774]/10"

                    >

                        <MessageCircle size={22} />

                    </a>

                    <a

                        href="#"

                        className="flex h-14 w-14 items-center justify-center rounded-full border border-[#E0E0E0] text-[#B89774] transition hover:border-[#B89774] hover:bg-[#B89774]/10"

                    >

                        <Mail size={20} />

                    </a>

                </motion.div>

                <motion.div

                    initial={{
                        opacity: 0,
                    }}

                    whileInView={{
                        opacity: 1,
                    }}

                    transition={{
                        delay: .6,
                    }}

                    className="mt-24 flex flex-col items-center justify-between gap-6 border-t border-[#E0E0E0] pt-8 text-sm text-[#666666] lg:flex-row"

                >

                    <p>

                        © 2026 Vidanta Ambassador. Todos los derechos reservados.

                    </p>

                    <p>

                        Diseñado para ofrecer experiencias inolvidables.

                    </p>

                </motion.div>

            </Container>

            <motion.div

                initial={{
                    scaleX: 0,
                }}

                whileInView={{
                    scaleX: 1,
                }}

                viewport={{
                    once: true,
                }}

                transition={{
                    duration: 1.2,
                    delay: .8,
                }}

                style={{
                    originX: 0,
                }}

                className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#B89774] to-transparent"

            />

        </Section>

    );

}
