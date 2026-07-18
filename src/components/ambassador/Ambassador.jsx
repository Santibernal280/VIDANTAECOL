import benefits from "../../data/benefits";

import Badge from "../ui/Badge";
import Container from "../ui/Container";
import Heading from "../ui/Heading";
import Section from "../ui/Section";
import Benefits from "./Benefits";


export default function Ambassador() {

    return (

        <Section
    id="ambassador"
    className="relative overflow-hidden bg-white"
>
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(184,151,116,.08),transparent_65%)]" />

            {/* Glow de fondo */}

            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(199,167,108,.08),transparent_65%)]" />

            <Container>

                <Badge>

                    Ambassador Benefits

                </Badge>

                <div className="mt-8">

                    <Heading

                        title="Membership designed for extraordinary lifestyles."

                        description="Every privilege has been crafted to elevate every journey through luxury, exclusivity and personalized experiences."

                        theme="black"

                    />

                </div>

                <div className="mt-24 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

                    {benefits.map((benefit, index) => (

                        <Benefits

                            key={benefit.id}

                            {...benefit}

                            index={index}

                        />

                    ))}

                </div>

            </Container>

        </Section>

    );

}