import { motion, AnimatePresence } from "framer-motion";

export default function DestinationConnection({

    active,

    position,

}) {

    if (!active || !position) return null;

    return (

        <AnimatePresence>

            <motion.div

                initial={{
                    height:0,
                    opacity:0
                }}

                animate={{
                    height:180,
                    opacity:1
                }}

                exit={{
                    height:0,
                    opacity:0
                }}

                transition={{
                    duration:.45
                }}

                className="
                    absolute
                    w-px
                    bg-gradient-to-b
                    from-transparent
                    via-[#C6A06A]
                    to-[#C6A06A]
                "

                style={{
                    left:position.left,
                    top:`calc(${position.top} - 180px)`
                }}

            />

        </AnimatePresence>

    );

}