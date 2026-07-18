import Badge from "../ui/Badge";
import Container from "../ui/Container";
import Heading from "../ui/Heading";
import Section from "../ui/Section";
import { ImageLinkArrow } from "../ui/CardLink";

const pillars = [
    {
        title: "Gastronomia",
        description: "Para aquellos que piensan que comer durante las vacaciones debe ser todo un evento, no se pierdan el show teppanyaki en Gong",
        image: "/images/gastronomia.jpg",
        href: "#",
    },
    {
        title: "Experiencias",
        description: "Teatro, acrobacia, música y gastronomía de alta calidad se combinan en Cirque du Soleil JOYÀ. Esta inolvidable producción solo puede encontrarse en el Teatro Cirque du Soleil en Vidanta Riviera Maya.",
        image: "/images/experiencias.jpg",
        href: "#",
    },
    {
        title: "Eventos",
        description: "Vidanta Golf cuida con atención cada detalle para crear experiencias de golf únicas. Campos diseñados por profesionales y expertos en el deporte, con las mejores instalaciones de práctica",
        image: "/images/eventos.jpg",
        href: "#",
    },
];

export default function Philosophy() {
    return (
        <Section className="bg-white">

            <Container>

                <Badge>Nuestra Filosofía</Badge>

                <div className="mt-10">
                    <Heading
                        title="Las mejores vacaciones no se reservan. Se viven."
                        description="Cada detalle está pensado para ofrecer una experiencia donde el descanso, la gastronomía, el entretenimiento y el lujo conviven en perfecta armonía."
                    />
                </div>

                <div className="mt-20 grid gap-8 md:grid-cols-3">

                    {pillars.map((pillar) => (

                        <div
                            key={pillar.title}
                            className="group overflow-hidden rounded-3xl border border-[#E0E0E0] bg-white shadow-sm"
                        >

                            <div className="relative aspect-[4/3] overflow-hidden">

                                <img
                                    src={pillar.image}
                                    alt={pillar.title}
                                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />

                                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-black/0 to-transparent" />

                                <ImageLinkArrow href={pillar.href} />

                            </div>

                            <div className="p-10">

                                <h3 className="font-serif text-3xl text-[#1A1A1A]">
                                    {pillar.title}
                                </h3>

                                <p className="mt-5 text-[#666666]">
                                    {pillar.description}
                                </p>

                            </div>

                        </div>

                    ))}

                </div>

            </Container>

        </Section>
    );
}