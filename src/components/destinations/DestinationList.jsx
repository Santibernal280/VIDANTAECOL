import DestinationItem from "./DestinationItem";

export default function DestinationList({
    destinations,
    activeDestination,
    setActiveDestination,
}) {
    return (
        <div
            className="
                max-h-[640px]
                overflow-y-auto
                pr-2
                [scrollbar-width:thin]
                [scrollbar-color:#D8C6AA_transparent]
            "
        >
            {destinations.map((destination) => (
                <DestinationItem
                    key={destination.id}
                    destination={destination}
                    active={activeDestination?.id === destination.id}
                    onSelect={setActiveDestination}
                />
            ))}
        </div>
    );
}