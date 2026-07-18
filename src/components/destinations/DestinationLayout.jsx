import DestinationMap from "./DestinationMap";
import DestinationInfoCard from "./DestinationInfoCard";
import DestinationList from "./DestinationList";

export default function DestinationLayout({

    destination,

    destinations,

    setActiveDestination,

}) {

    return (

        <div
            className="
                grid
                gap-6
                md:grid-cols-2
                xl:grid-cols-[1.35fr_360px_330px]
                xl:gap-8
                items-start
            "
        >

            {/* MAPA */}

            <div className="md:col-span-2 xl:col-span-1">

                <DestinationMap

                    destination={destination}

                />

            </div>

            {/* INFO */}

            <DestinationInfoCard

                destination={destination}

            />

            {/* LISTA */}

            <DestinationList

                destinations={destinations}

                activeDestination={destination}

                setActiveDestination={setActiveDestination}

            />

        </div>

    );

}