import { motion } from "framer-motion";

export default function Badge({ children }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .5 }}
            className="inline-flex items-center gap-4 rounded-full border border-[#E0E0E0] bg-white px-8 py-4 shadow-sm"
        >
            <span className="h-3 w-3 rounded-full bg-[#B89774]" />

            <span className="text-sm font-medium uppercase tracking-[5px] text-[#B89774]">
                {children}
            </span>
        </motion.div>
    );
}
