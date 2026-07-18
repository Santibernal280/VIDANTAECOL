import faq from "../../data/faq";

import Badge from "../ui/Badge";
import Container from "../ui/Container";
import Heading from "../ui/Heading";
import Section from "../ui/Section";

import Question from "./Question";

export default function FAQ() {

    return (

        <Section
            id="faq"
            className="relative overflow-hidden bg-white"
        >

            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(184,151,116,.06),transparent_70%)]"/>

            <Container>

                <Badge>

                    FAQ

                </Badge>

                <div className="mt-8">

                    <Heading

                        title="Frequently Asked Questions"

                        description="Everything you need to know before becoming part of the Ambassador experience."

                    />

                </div>

                <div className="mx-auto mt-24 max-w-4xl space-y-5">

                    {faq.map((item,index)=>(

                        <Question

                            key={item.id}

                            item={item}

                            index={index}

                        />

                    ))}

                </div>

            </Container>

        </Section>

    );

}
