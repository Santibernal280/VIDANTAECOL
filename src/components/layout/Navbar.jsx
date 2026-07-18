import clsx from "clsx";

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

    return (

        <header
            className={clsx(

                "fixed left-1/2 top-5 z-50 w-[92%] -translate-x-1/2 transition-all duration-700",

                scrolled
                    ? "max-w-[1500px]"
                    : "max-w-[1560px]"

            )}
        >

            <div
                className={clsx(

                    "rounded-full transition-all duration-700",

                    scrolled
    ? `
        bg-white/95
        backdrop-blur-3xl
        border
        border-[#E0E0E0]
        shadow-[0_15px_45px_rgba(0,0,0,.06)]
      `
    : `
        bg-white/90
        backdrop-blur-2xl
        border
        border-[#E0E0E0]
        shadow-[0_10px_30px_rgba(0,0,0,.04)]
      `

                )}
            >

                <Container>

                    <div className="flex h-20 items-center justify-between">

                        {/* ================= LOGO ================= */}

                        <a
                            href="#inicio"
                            className="group"
                        >

                            <h2 className="font-heading text-[34px] leading-none tracking-[8px] text-[#1A1A1A]
font-semibold transition duration-300 group-hover:text-[#B89774]">

                                VIDANTAECOL

                            </h2>

                            <span className="mt-1 block text-[10px] uppercase tracking-[5px] text-[#666666]">

                                Luxury Travel Experience

                            </span>

                        </a>

                        {/* ================= MENU ================= */}

                        <nav className="hidden items-center gap-10 lg:flex">

                            {links.map((link) => (

                                <a
                                    key={link.href}
                                    href={link.href}
                                    className="
                                        relative
                                        text-[15px]
                                        font-medium
                                        text-[#333333]
                                        transition-all
                                        duration-300

                                        hover:text-[#A8866A]

                                        after:absolute
                                        after:left-0
                                        after:-bottom-2
                                        after:h-px
                                        after:w-0
                                        after:bg-[#B89774]
                                        after:transition-all
                                        after:duration-300

                                        hover:after:w-full
                                    "
                                >

                                    {link.label}

                                </a>

                            ))}

                        </nav>

                        {/* ================= BOTON ================= */}
<Button
    href={`https://wa.me/573052460942?text=${encodeURIComponent("Hola, quiero información sobre los beneficios exclusivos ✨")}`}
    target="_blank"
>

    Reservar ahora

</Button>
                    </div>

                </Container>

            </div>

        </header>

    );

}