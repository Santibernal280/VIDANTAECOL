export default function DestinationItem({
    destination,
    active,
    onSelect,
}) {
    return (
        <button
            onClick={() => onSelect(destination)}
            className={`w-full border-b border-[#E0E0E0] py-6 text-left transition-all duration-300 ${
                active
                    ? "text-[#1A1A1A]"
                    : "text-neutral-400 hover:text-[#1A1A1A]"
            }`}
        >
            <div className="flex items-center justify-between">

                <div>

                    <h3 className="font-serif text-3xl">

                        {destination.name}

                    </h3>

                    <p className="mt-2 text-sm uppercase tracking-[3px] text-[#B89774]">

                        {destination.state}

                    </p>

                </div>

                <span
                    className={`h-3 w-3 rounded-full transition-all ${
                        active
                            ? "bg-[#B89774] shadow-[0_0_15px_#B89774]"
                            : "bg-neutral-300"
                    }`}
                />

            </div>

        </button>
    );
}