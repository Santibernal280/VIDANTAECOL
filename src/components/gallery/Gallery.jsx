import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Play, Pause } from "lucide-react";

import { galleryPhotos, galleryVideo } from "../../data/gallery";

import Badge from "../ui/Badge";
import { ImageLinkArrow } from "../ui/CardLink";
import Container from "../ui/Container";
import Heading from "../ui/Heading";
import Section from "../ui/Section";

function PromoTag({ children, variant = "dark" }) {

    const styles = variant === "light"
        ? "border-[#B89774]/30 bg-white/95 text-[#B89774] shadow-sm"
        : "border-[#B89774]/30 bg-black/50 text-[#E8D5BC]";

    return (

        <motion.div
            initial={{ opacity: 0, y: -8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: .2, duration: .4 }}
            className={`pointer-events-none absolute left-5 top-5 z-10 rounded-full border px-4 py-2 backdrop-blur-md md:left-6 md:top-6 md:px-5 md:py-2.5 ${styles}`}
        >

            <p className="text-[10px] font-medium uppercase tracking-[3px] md:text-xs md:tracking-[4px]">

                {children}

            </p>

        </motion.div>

    );

}

function VideoCard({ tag, href = "#" }) {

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

        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .7 }}
            className="relative aspect-[4/5] overflow-hidden rounded-[42px] border border-[#E0E0E0] bg-white shadow-[0_35px_80px_rgba(0,0,0,.08)] md:row-span-2"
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
                <div className="pointer-events-none absolute inset-0 bg-black/25" />
            )}

            <PromoTag>{tag}</PromoTag>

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

        </motion.div>

    );

}

function PhotoCard({ index, tag, image, href = "#" }) {

    return (

        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .6, delay: index * .08 }}
            className="group relative aspect-[4/3] overflow-hidden rounded-[32px] border border-[#E0E0E0] bg-white shadow-sm"
        >

            <img
                src={image}
                alt={tag}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-black/0 to-transparent" />

            <PromoTag variant="light">{tag}</PromoTag>

            <ImageLinkArrow href={href} />

        </motion.div>

    );

}

export default function Gallery() {

    return (

        <Section id="galeria" className="bg-white">

            <Container>

                <Badge>Galería</Badge>

                <div className="mt-8 max-w-4xl">

                    <Heading
                        title="Un vistazo a la experiencia Vidanta."
                        description="Fotografías y video de los destinos, resorts y experiencias que forman parte del estilo de vida Ambassador."
                    />

                </div>

                <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

                    <VideoCard tag={galleryVideo.tag} href={galleryVideo.href} />

                    {galleryPhotos.map((photo, index) => (
                        <PhotoCard
                            key={photo.tag}
                            index={index}
                            tag={photo.tag}
                            image={photo.image}
                            href={photo.href}
                        />
                    ))}

                </div>

            </Container>

        </Section>

    );

}