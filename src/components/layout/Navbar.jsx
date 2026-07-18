import { useState } from "react";
import clsx from "clsx";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

import Container from "../ui/Container";
import Button from "../ui/Button";

import useScroll from "../../hooks/useScroll";

const links = [
    { label: "Inicio", href: "#inicio" },
    { label: "Destinos", href: "#destinos" },
    { label: "Experiencias", href: "#experiencias" },
    { label: "Beneficios", href: "#ambassador" },
    { label: "FAQ", href: "#faq" },
];

export default function Navbar() {

    const scrolled = useScroll();
    const [open, setOpen] = useState(false);

    return (

        <header
            className={clsx(
                "fixed left-1/2 top-5 z-50 w-[92%] -translate-x-1/2 transition-all duration-700",
                scrolled ? "max-w-[1500px]" : "max-w-[1560px]"
            )}
        >

            <div
                className={clsx(
                    "rounded-[28px] transition-all duration-700 lg:rounded-full",
                    scrolled
                        ? "bg-white/95 backdrop-blur-3xl border border-[#E0E0E0] shadow-[0_15px_45px_rgba(0,0,0,.06)]"
                        : "bg-white/90 backdrop-blur-2xl border border-[#E0E0E0] shadow-[0_10px_30px_rgba(0,0,0,.04)]"
                )}
            >

                <Container>

                    <div className="flex h-20 items-center justify-between">

                        {/* ================= LOGO ================= */}

                        <a href="#inicio" className="group">

                            <h2 className="font-heading text-2xl leading-none tracking-[6px] text-[#1A1A1A] font-semibold transition duration-300 group-hover:text-[#B89774] md:text-[34px] md:tracking-[8px]">

                                VIDANTAECOL

                            </h2>

                            <span className="mt-1 hidden text-[10px] uppercase tracking-[5px] text-[#666666] md:block">

                                Luxury Travel Experience

                            </span>

                        </a>

                        {/* ================= MENU DESKTOP ================= */}

                        <nav className="hidden items-center gap-10 lg:flex">

                            {links.map((link) => (

                                <a
                                    key={link.href}
                                    href={link.href}
                                    className="relative text-[15px] font-medium text-[#333333] transition-all duration-300 hover:text-[#A8866A] after:absolute after:left-0 after:-bottom-2 after:h-px after:w-0 after:bg-[#B89774] after:transition-all after:duration-300 hover:after:w-full"
                                >

                                    {link.label}

                                </a>

                            ))}

                        </nav>

                        {/* ================= BOTON + HAMBURGUESA ================= */}

                        <div className="flex items-center gap-3">

                            <div className="hidden sm:block">

                                <Button
                                    href={`https://wa.me/573052460942?text=${encodeURIComponent("Hola, quiero información sobre los beneficios exclusivos ✨")}`}
                                    target="_blank"
                                >

                                    Reservar ahora

                                </Button>

                            </div>

                            <button
                                onClick={() => setOpen(!open)}
                                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E0E0E0] text-[#1A1A1A] lg:hidden"
                                aria-label="Abrir menú"
                            >

                                {open ? <X size={20} /> : <Menu size={20} />}

                            </button>

                        </div>

                    </div>

                    {/* ================= MENU MOBILE ================= */}

                    <AnimatePresence>

                        {open && (

                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: .3 }}
                                className="overflow-hidden lg:hidden"
                            >

                                <nav className="flex flex-col gap-1 border-t border-[#E0E0E0] py-4">

                                    {links.map((link) => (

                                        <a
                                            key={link.href}
                                            href={link.href}
                                            onClick={() => setOpen(false)}
                                            className="rounded-2xl px-4 py-3 text-[15px] font-medium text-[#333333] transition hover:bg-[#F8F6F2] hover:text-[#A8866A]"
                                        >

                                            {link.label}

                                        </a>

                                    ))}

                                    <div className="mt-2 px-4 sm:hidden">

                                        <Button
                                            href={`https://wa.me/573052460942?text=${encodeURIComponent("Hola, quiero información sobre los beneficios exclusivos ✨")}`}
                                            target="_blank"
                                            className="w-full"
                                        >

                                            Reservar ahora

                                        </Button>

                                    </div>

                                </nav>

                            </motion.div>

                        )}

                    </AnimatePresence>

                </Container>

            </div>

        </header>

    );

}