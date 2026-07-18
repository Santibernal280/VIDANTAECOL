import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Play, Pause, ChevronDown } from "lucide-react";

import Container from "../ui/Container";
import Button from "../ui/Button";
import Badge from "../ui/Badge";

export default function Hero() {

    const videoRef = useRef(null);
    const [playing, setPlaying] = useState(false);

    function togglePlay() {

        if (!videoRef.current) return;

        if (playing) {
            videoRef.current.pause();
        } else {
            videoRef.current.play();
        }

        setPlaying(!playing);

    }

    return (
        <>
            <section
                id="inicio"
                className="relative h-screen w-full overflow-hidden"
            >
                <video
                    ref={videoRef}
                    src="/videos/vidanta.mp4"
                    loop
                    muted
                    playsInline
                    className="absolute inset-0 h-full w-full object-cover"
                    onClick={togglePlay}
                />

                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,#B8977420,transparent_60%)]" />

                {!playing && (
                    <div className="pointer-events-none absolute inset-0 bg-black/30" />
                )}

                <button
                    onClick={togglePlay}
                    className="absolute inset-0 flex flex-col items-center justify-center"
                >

                    <div
                        className={`
                            flex h-24 w-24 items-center justify-center rounded-full
                            border border-[#B89774]/30 bg-[#B89774]/10 backdrop-blur-md
                            transition-opacity duration-300
                            ${playing ? "opacity-0 hover:opacity-100" : "opacity-100"}
                        `}
                    >

                        {playing ? (
                            <Pause size={30} fill="#B89774" className="text-[#B89774]" />
                        ) : (
                            <Play size={34} fill="#B89774" className="ml-1 text-[#B89774]" />
                        )}

                    </div>

                    {!playing && (
                        <>
                            <p className="mt-10 uppercase tracking-[6px] text-white drop-shadow">
                                Video Oficial
                            </p>

                            <p className="mt-3 text-white/80 drop-shadow">
                                VIDANTAECOL
                            </p>
                        </>
                    )}

                </button>

                <motion.div
                    animate={{
                        y: [0, 12, 0],
                    }}
                    transition={{
                        repeat: Infinity,
                        duration: 2,
                    }}
                    className="absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center"
                >

                    <ChevronDown
                        className="text-white drop-shadow"
                        size={28}
                    />

                    <span className="mt-2 text-xs uppercase tracking-[4px] text-white/80 drop-shadow">

                        Explorar

                    </span>

                </motion.div>

            </section>

            <section className="relative overflow-hidden bg-[#F8F8F8] py-32">
                <div className="absolute -right-44 top-[-150px] h-[700px] w-[700px] rounded-full bg-[#B89774]/8 blur-[140px]" />

                <div className="absolute -left-44 bottom-[-200px] h-[600px] w-[600px] rounded-full bg-[#B89774]/5 blur-[140px]" />

                <Container>

                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: .8 }}
                        className="relative z-10 mx-auto max-w-4xl text-center"
                    >

                        <div className="mb-8 flex justify-center">

                            <Badge>

                                Embajadores Autorizados de Vidanta

                            </Badge>

                        </div>

                        <h1 className="font-serif text-5xl leading-[1.02] tracking-[-0.04em] text-[#1A1A1A] md:text-6xl xl:text-7xl 2xl:text-[86px]">

                            Donde el lujo deja de ser un{" "}

                            <span className="text-[#B89774]">

                                destino

                            </span>

                            <br />

                            y se convierte en un estilo de vida.

                        </h1>

                        <p className="mx-auto mt-10 max-w-2xl text-lg leading-9 text-[#666666]">

                            Accede a beneficios exclusivos como Embajador Autorizado de Vidanta.
                            Disfruta resorts de lujo en México con descuentos preferenciales,
                            atención personalizada y una experiencia diseñada desde el primer contacto.

                        </p>

                        <div className="mt-14 flex flex-wrap justify-center gap-5">

                            <Button>

                                Explorar destinos

                            </Button>

                            <Button variant="secondary">

                                Conocer beneficios

                            </Button>

                        </div>

                        <div className="mx-auto mt-16 grid max-w-3xl grid-cols-3 gap-6">

                            <div className="rounded-3xl border border-[#E0E0E0] bg-white p-8 shadow-sm">

                                <p className="text-4xl font-serif text-[#B89774] md:text-5xl">

                                    25+

                                </p>

                                <p className="mt-3 text-base text-[#666666]">

                                    Resorts Premium

                                </p>

                            </div>

                            <div className="rounded-3xl border border-[#E0E0E0] bg-white p-8 shadow-sm">

                                <p className="text-4xl font-serif text-[#B89774] md:text-5xl">

                                    80%

                                </p>

                                <p className="mt-3 text-base text-[#666666]">

                                    Hasta de descuento

                                </p>

                            </div>

                            <div className="rounded-3xl border border-[#E0E0E0] bg-white p-8 shadow-sm">

                                <p className="text-4xl font-serif text-[#B89774] md:text-5xl">

                                    100%

                                </p>

                                <p className="mt-3 text-base text-[#666666]">

                                    Asesoría personalizada

                                </p>

                            </div>

                        </div>

                    </motion.div>

                </Container>

            </section>
        </>
    );
}
