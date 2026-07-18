export default function Section({
    children,
    id,
    className = "",
}) {
    return (
        <section
            id={id}
            className={`
                relative
                overflow-hidden
                py-28
                md:py-36
                xl:py-44
                ${className}
            `}
        >
            {children}
        </section>
    );
}