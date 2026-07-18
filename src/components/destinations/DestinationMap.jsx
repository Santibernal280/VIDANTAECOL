import { motion, AnimatePresence } from "framer-motion";

import Compass from "./Compass";
import MexicoSVG from "./MexicoSVG";
import MapLabels from "./MapLabels";
import DestinationMarker from "./DestinationMarker";
import DestinationConnection from "./DestinationConnection";

// Coordenadas calculadas a partir de la latitud/longitud real de cada
// destino, convertidas al espacio del viewBox del SVG (792.41846 x 497.54324),
// usando el geoViewBox original del mapa. Son % relativos al mapa, no a toda la tarjeta.
const points = {
    "Nuevo Vallarta": { top: "66.08%", left: "41.31%" },
    "Puerto Vallarta": { top: "66.34%", left: "41.54%" },
    "Mazatlán": { top: "52.06%", left: "37.79%" },
    "Los Cabos": { top: "54.03%", left: "26.71%" },
    "East Cape": { top: "51.51%", left: "28.19%" },
    "Puerto Peñasco": { top: "7.70%", left: "15.28%" },
    "Acapulco": { top: "87.23%", left: "58.61%" },
    "Riviera Maya": { top: "66.47%", left: "97.00%", labelSide: "left" },
};

export default function DestinationMap({ destination }) {

    return (

        <div
            className="
                relative
                h-[640px]
                overflow-hidden
                rounded-[34px]
                border
                border-[#E8DCC9]
                bg-[#FBF9F5]
                shadow-[0_25px_70px_rgba(195,165,120,.10)]
            "
        >

            {/* Glow */}

            <div
                className="
                    absolute
                    inset-0
                    bg-[radial-gradient(circle_at_top,#EEDDC0_0%,transparent_65%)]
                "
            />

            {/* Grid */}

            <div
                className="
                    absolute
                    inset-0
                    bg-[linear-gradient(rgba(198,160,106,.04)_1px,transparent_1px),linear-gradient(90deg,rgba(198,160,106,.04)_1px,transparent_1px)]
                    bg-[size:64px_64px]
                "
            />

            {/* Noise */}

            <div
                className="
                    absolute
                    inset-0
                    opacity-[.03]
                    bg-[radial-gradient(circle,#000_1px,transparent_1px)]
                    bg-[size:18px_18px]
                "
            />

            <Compass />

            <MapLabels />

            <motion.div

                className="
                    absolute
                    inset-0
                    flex
                    items-center
                    justify-center
                "

                initial={{
                    opacity:0,
                    scale:.96
                }}

                animate={{
                    opacity:1,
                    scale:1
                }}

                transition={{
                    duration:1
                }}

            >

                {/* Sombra */}

                <div

                    className="
                        pointer-events-none
                        absolute
                        h-[420px]
                        w-[420px]
                        rounded-full
                        bg-[#B9925F]/10
                        blur-[90px]
                    "

                />

                {/* Glow */}

                <div

                    className="
                        pointer-events-none
                        absolute
                        h-[520px]
                        w-[520px]
                        rounded-full
                        bg-[radial-gradient(circle,#EAD9BF_0%,transparent_72%)]
                    "

                />

                {/*
                    Contenedor del mapa + marcadores.
                    Mantiene la MISMA proporción que el viewBox del SVG
                    (792.41846 x 497.54324), así los porcentajes de los
                    marcadores caen exactamente en el lugar correcto,
                    sin importar el tamaño real en pantalla.
                */}

                <div
                    className="relative w-[72%] aspect-[792.41846/497.54324]"
                >

                    <motion.div

                        whileHover={{
                            y:-3,
                            scale:1.01
                        }}

                        transition={{
                            duration:.35
                        }}

                        className="
                            absolute
                            inset-0
                            drop-shadow-[0_30px_35px_rgba(80,60,35,.18)]
                        "

                    >

                        <MexicoSVG/>

                    </motion.div>

                    <DestinationConnection

                        active={destination}

                        position={points[destination?.name]}

                    />

                    <AnimatePresence>

                        {Object.entries(points).map(([name, position]) => (

                            <DestinationMarker

                                key={name}

                                destination={destination}

                                name={name}

                                position={position}

                                labelSide={position.labelSide}

                            />

                        ))}

                    </AnimatePresence>

                </div>

            </motion.div>

        </div>

    );

}