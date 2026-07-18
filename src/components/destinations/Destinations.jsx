import { useState } from "react";

import destinations from "../../data/destinations";

import Badge from "../ui/Badge";
import Container from "../ui/Container";
import Heading from "../ui/Heading";
import Section from "../ui/Section";

import DestinationLayout from "./DestinationLayout";

export default function Destinations() {

    const [activeDestination, setActiveDestination] = useState(
        destinations[0]
    );

    return (

        <Section
            id="destinos"
            className="bg-[#F8F6F2]"
        >

            <Container>

                <Badge>

                    Destinos Vidanta

                </Badge>

                <div className="mt-8 max-w-4xl">

                    <Heading

                        theme="black"

                        title="Descubre los destinos más exclusivos de México."

                        description="Cada resort ha sido seleccionado por su ubicación privilegiada, arquitectura, gastronomía y experiencias únicas frente al mar."

                    />

                </div>

                <div className="mt-20">

                    <DestinationLayout

                        destination={activeDestination}

                        destinations={destinations}

                        setActiveDestination={setActiveDestination}

                    />

                </div>

            </Container>

        </Section>

    );

}