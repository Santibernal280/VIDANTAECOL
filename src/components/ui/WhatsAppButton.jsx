import { motion } from "framer-motion";

const PHONE = "573052460942"; // +57 305 2460942 sin espacios ni símbolos
const MESSAGE = "Hola, quiero información sobre los beneficios exclusivos";

export default function WhatsAppButton() {

    const href = `https://wa.me/${PHONE}?text=${encodeURIComponent(MESSAGE)}`;

    return (

        <motion.div
            initial={{ opacity: 0, y: 30, scale: .8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 1.2, duration: .6 }}
            className="fixed bottom-6 right-6 z-50 md:bottom-8 md:right-8"
        >

            <motion.a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                initial="rest"
                whileHover="hover"
                animate="rest"
                className="group relative flex items-center"
            >

                {/* Frase enganche */}

                <motion.div
                    variants={{
                        rest: { opacity: 0, x: 10, pointerEvents: "none" },
                        hover: { opacity: 1, x: 0, pointerEvents: "auto" },
                    }}
                    transition={{ duration: .3 }}
                    className="
                        absolute
                        right-full
                        mr-4
                        whitespace-nowrap
                        rounded-full
                        border
                        border-[#E0E0E0]
                        bg-white
                        px-5
                        py-3
                        shadow-[0_12px_30px_rgba(0,0,0,.12)]
                    "
                >

                    <p className="text-sm font-medium text-[#1A1A1A]">

                        ¿Listo para vivir el lujo? Escríbenos 💬

                    </p>

                </motion.div>

                {/* Halo pulsante */}

                <motion.span
                    animate={{
                        scale: [1, 1.35, 1],
                        opacity: [.4, 0, .4],
                    }}
                    transition={{
                        repeat: Infinity,
                        duration: 2.4,
                        ease: "easeInOut",
                    }}
                    className="absolute inset-0 rounded-full bg-[#25D366]"
                />

                {/* Botón */}

                <motion.div
                    variants={{
                        rest: { scale: 1 },
                        hover: { scale: 1.08 },
                    }}
                    transition={{ duration: .25 }}
                    className="
                        relative
                        flex
                        h-16
                        w-16
                        items-center
                        justify-center
                        rounded-full
                        bg-[#25D366]
                        shadow-[0_15px_35px_rgba(37,211,102,.4)]
                    "
                >

                    <svg
                        viewBox="0 0 24 24"
                        className="h-8 w-8 fill-white"
                    >
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                        <path d="M12.001 2C6.478 2 2 6.478 2 12c0 1.85.5 3.65 1.451 5.222L2 22l4.921-1.435A9.958 9.958 0 0 0 12.001 22C17.523 22 22 17.522 22 12S17.523 2 12.001 2zm0 18.06a8.024 8.024 0 0 1-4.09-1.117l-.293-.174-3.09.9.913-2.985-.19-.307A8.02 8.02 0 0 1 3.94 12c0-4.444 3.617-8.06 8.061-8.06 4.444 0 8.06 3.616 8.06 8.06 0 4.444-3.616 8.06-8.06 8.06z"/>
                    </svg>

                </motion.div>

            </motion.a>

        </motion.div>

    );

}