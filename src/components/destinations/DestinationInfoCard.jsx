import { MapPin, Sparkles } from "lucide-react";
import Button from "../ui/Button";

export default function DestinationInfoCard({ destination }) {

    return (

        <aside
            className="
                rounded-[34px]
                border
                border-[#E8DCC9]
                bg-white
                p-8
                shadow-[0_20px_50px_rgba(195,165,120,.12)]
            "
        >

            <div className="flex items-center gap-3">

                <MapPin
                    size={18}
                    className="text-[#C6A06A]"
                />

                <span
                    className="
                        text-xs
                        uppercase
                        tracking-[6px]
                        text-[#C6A06A]
                    "
                >
                    {destination.state}
                </span>

            </div>

            <h2
                className="
                    mt-6
                    font-display
                    text-5xl
                    leading-none
                    text-[#2A2622]
                "
            >
                {destination.name}
            </h2>

            <div
                className="
                    mt-8
                    h-px
                    w-32
                    bg-[#C6A06A]
                "
            />

            <Button
                href="#contacto"
                className="mt-10 w-full"
            >
                Reservar por WhatsApp
            </Button>

            <div className="my-10 flex items-center gap-4">

                <div className="h-px flex-1 bg-[#EADFCF]" />

                <Sparkles
                    size={18}
                    className="text-[#C6A06A]"
                />

                <div className="h-px flex-1 bg-[#EADFCF]" />

            </div>

            <div className="flex items-center gap-3">

                <MapPin
                    size={16}
                    className="text-[#C6A06A]"
                />

                <span
                    className="
                        text-[11px]
                        uppercase
                        tracking-[5px]
                        text-[#C6A06A]
                    "
                >
                    {destination.state}
                </span>

            </div>

            <p
                className="
                    mt-6
                    text-[15px]
                    leading-8
                    text-[#6F6A63]
                "
            >
                {destination.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">

                {destination.features.map((feature) => (

                    <span
                        key={feature}
                        className="
                            rounded-full
                            border
                            border-[#E6D5BE]
                            px-4
                            py-2
                            text-sm
                            text-[#6A6258]
                        "
                    >
                        ✓ {feature}
                    </span>

                ))}

            </div>

        </aside>

    );

}