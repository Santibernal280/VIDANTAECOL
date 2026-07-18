import { MapPin } from "lucide-react";
import Button from "../ui/Button";
import DestinationFeatures from "./DestinationFeatures";

export default function DestinationInfo({ destination }) {
    if (!destination) return null;

    return (
        <aside
            className="
            w-full
            rounded-[42px]
            border
            border-[#E9DDCB]
            bg-white/90
            backdrop-blur-xl
            shadow-[0_30px_80px_rgba(183,150,110,.12)]
            p-10
            xl:p-12
        "
        >
            {/* Estado */}

            <div className="flex items-center gap-3">

                <MapPin
                    size={18}
                    strokeWidth={2}
                    className="text-[#C5A06C]"
                />

                <span className="uppercase tracking-[7px] text-sm text-[#C5A06C]">

                    {destination.state}

                </span>

            </div>

            {/* Nombre */}

            <h2 className="mt-6 font-display text-[60px] leading-none text-[#26231F]">

                {destination.name}

            </h2>

            {/* Línea */}

            <div className="mt-8 h-px w-36 bg-[#C5A06C]" />

            {/* CTA */}

            <div className="mt-10">

                <Button className="w-full justify-center">

                    Reservar por WhatsApp

                </Button>

            </div>

            {/* Separador */}

            <div className="relative my-12">

                <div className="h-px bg-[#ECE6DC]" />

                <div
                    className="
                    absolute
                    left-1/2
                    top-1/2
                    -translate-x-1/2
                    -translate-y-1/2
                    bg-white
                    px-6
                    text-[#C5A06C]
                    text-3xl
                "
                >
                    ✦
                </div>

            </div>

            {/* Ubicación */}

            <div className="flex items-center gap-3">

                <MapPin
                    size={17}
                    className="text-[#C5A06C]"
                />

                <span className="uppercase tracking-[6px] text-sm text-[#C5A06C]">

                    {destination.state}

                </span>

            </div>

            {/* Descripción */}

            <p
                className="
                mt-8
                text-[21px]
                leading-[2]
                text-[#686868]
            "
            >
                {destination.description}
            </p>

            {/* Características */}

            <div className="mt-12">

                <DestinationFeatures
                    features={destination.features}
                />

            </div>

        </aside>
    );
}