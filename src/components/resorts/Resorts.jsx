import resorts from "../../data/resorts";

import Badge from "../ui/Badge";
import Container from "../ui/Container";
import Heading from "../ui/Heading";
import Section from "../ui/Section";

import ResortCard from "./ResortCard";

export default function Resorts() {

    return (

        <Section id="resorts" className="relative overflow-hidden bg-[#FBF9F5]">

            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(184,151,116,.07),transparent_65%)]" />

            <Container className="relative z-10">

                <Badge>Nuestros Resorts</Badge>

                <div className="mt-8 max-w-4xl">

                    <Heading
                        title="Una colección de resorts diseñados para el lujo."
                        description="Cada propiedad Vidanta ofrece una identidad propia, desde suites frente al mar hasta villas privadas rodeadas de naturaleza."
                    />

                </div>

                <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">

                    {resorts.map((resort, index) => (

                        <ResortCard
                            key={resort.id}
                            resort={resort}
                            index={index}
                        />

                    ))}

                </div>

            </Container>

        </Section>

    );

}