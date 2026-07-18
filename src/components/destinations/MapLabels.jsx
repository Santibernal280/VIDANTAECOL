export default function MapLabels() {

    return (

        <>

            {/* Título */}

            <h2
                className="
                    absolute
                    top-12
                    left-1/2
                    -translate-x-1/2
                    font-display
                    text-5xl
                    tracking-[10px]
                    text-[#C6A06A]
                    opacity-90
                "
            >

                MÉXICO

            </h2>

            {/* Pacífico */}

            <div
                className="
                    absolute
                    left-10
                    bottom-28
                    text-[#A7A29C]
                    opacity-60
                    leading-none
                "
            >

                <p className="font-display text-2xl tracking-[6px]">

                    OCÉANO

                </p>

                <p className="mt-1 font-display text-2xl tracking-[6px]">

                    PACÍFICO

                </p>

            </div>

            {/* Golfo */}

            <div
                className="
                    absolute
                    right-[18%]
                    top-[40%]
                    text-center
                    text-[#A7A29C]
                    opacity-60
                    leading-none
                "
            >

                <p className="font-display text-xl tracking-[5px]">

                    GOLFO

                </p>

                <p className="mt-2 font-display text-xl tracking-[5px]">

                    DE MÉXICO

                </p>

            </div>

        </>

    );

}