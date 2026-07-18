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
                gap-8
                xl:grid-cols-[1.35fr_360px_330px]
                items-start
            "
        >

            {/* MAPA */}

            <DestinationMap

                destination={destination}

            />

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