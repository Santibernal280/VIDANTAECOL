import experiences from "../../data/experiences";

import Badge from "../ui/Badge";
import Container from "../ui/Container";
import Heading from "../ui/Heading";
import Section from "../ui/Section";

import ExperienceCard from "./Card";

export default function Experiences() {
    return (
        <Section
    id="experiencias"
    className="relative overflow-hidden bg-white"
>
    {/* Glow superior */}
    <div className="absolute inset-x-0 top-0 h-80 bg-[radial-gradient(circle_at_top,rgba(184,151,116,.10),transparent_70%)] pointer-events-none" />

    {/* Grid */}
    <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,.02)_1px,transparent_1px)] bg-[size:60px_60px] opacity-40 pointer-events-none" />

    <Container className="relative z-10">
        <div className="absolute inset-0 opacity-[0.03]">
            <div
                className="
                h-full
                w-full
                bg-[linear-gradient(rgba(0,0,0,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,.12)_1px,transparent_1px)]
                bg-[size:70px_70px]
            "
            />
        </div>
        <Badge>Experiences</Badge>

        <div className="mt-8 max-w-4xl">
            <Heading
                title="Every stay becomes an unforgettable luxury experience."
                description="World-class golf, award-winning gastronomy, wellness sanctuaries and exclusive adventures crafted for those who expect extraordinary."
            />
        </div>
                <div className="mt-28 space-y-36">
                    {experiences.map((experience, index) => (
                        <div
                            key={experience.id}
                            className={
                                index % 2 !== 0
                                    ? "lg:[&>article>div:first-child]:order-2"
                                    : ""
                            }
                        >
                            <ExperienceCard {...experience} />
                        </div>
                    ))}
                </div>
            </Container>
        </Section>
    );
}