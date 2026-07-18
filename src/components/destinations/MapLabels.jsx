export default function MapLabels() {

    return (

        <>

            {/* Título */}

            <h2
                className="
                    absolute
                    top-6
                    left-1/2
                    -translate-x-1/2
                    font-display
                    text-2xl
                    tracking-[4px]
                    text-[#C6A06A]
                    opacity-90
                    sm:top-8
                    sm:text-3xl
                    sm:tracking-[6px]
                    md:top-12
                    md:text-5xl
                    md:tracking-[10px]
                "
            >

                MÉXICO

            </h2>

            {/* Pacífico */}

            <div
                className="
                    absolute
                    left-4
                    bottom-16
                    hidden
                    text-[#A7A29C]
                    opacity-60
                    leading-none
                    sm:block
                    md:left-10
                    md:bottom-28
                "
            >

                <p className="font-display text-base tracking-[3px] md:text-2xl md:tracking-[6px]">

                    OCÉANO

                </p>

                <p className="mt-1 font-display text-base tracking-[3px] md:text-2xl md:tracking-[6px]">

                    PACÍFICO

                </p>

            </div>

            {/* Golfo */}

            <div
                className="
                    absolute
                    right-[12%]
                    top-[38%]
                    hidden
                    text-center
                    text-[#A7A29C]
                    opacity-60
                    leading-none
                    sm:block
                    md:right-[18%]
                    md:top-[40%]
                "
            >

                <p className="font-display text-sm tracking-[3px] md:text-xl md:tracking-[5px]">

                    GOLFO

                </p>

                <p className="mt-2 font-display text-sm tracking-[3px] md:text-xl md:tracking-[5px]">

                    DE MÉXICO

                </p>

            </div>

        </>

    );

}