export default function DestinationFeatures({ features }) {
    return (
        <div className="mt-8 flex flex-wrap gap-3">

            {features.map((feature) => (

                <span
                    key={feature}
                    className="rounded-full border border-[#C7A76C]/20 bg-[#C7A76C]/10 px-4 py-2 text-sm font-medium text-[#C7A76C] transition hover:bg-[#C7A76C] hover:text-black"
                >
                    {feature}
                </span>

            ))}

        </div>
    );
}