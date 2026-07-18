import { motion } from "framer-motion";
import { ImageLinkArrow, TextLinkCta } from "../ui/CardLink";

export default function ResortCard({ resort, index }) {

    const href = resort.href ?? "#";

    return (

        <motion.article
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: .3 }}
            transition={{ duration: .5, delay: (index % 6) * .06 }}
            className="group relative aspect-[4/4.4] overflow-hidden rounded-[22px] border border-[#E0E0E0] bg-white shadow-sm"
        >

            {/* Imagen */}

            <img
                src={resort.image}
                alt={resort.name}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />

            {/* Overlay degradado */}

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

            {/* Overlay dorado en hover */}

            <div className="pointer-events-none absolute inset-0 bg-[#B89774]/0 transition-colors duration-500 group-hover:bg-[#B89774]/10" />

            {/* Borde dorado en hover */}

            <div className="pointer-events-none absolute inset-0 rounded-[22px] border border-transparent transition-colors duration-500 group-hover:border-[#B89774]/50" />

            <ImageLinkArrow href={href} />

            {/* Contenido */}

            <div className="absolute inset-x-0 bottom-0 p-4">

                <h3 className="font-serif text-base leading-tight text-white">

                    {resort.name}

                </h3>

            </div>

        </motion.article>

    );

}