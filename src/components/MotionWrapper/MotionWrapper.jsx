"use client";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useSelector } from "react-redux";
import { darkTheme ,lightTheme } from "../../../theme";

function MotionWrapper({ children }) {
    const pathname = usePathname();
    const { mode } = useSelector((state) => state.theme);
    const theme = mode === "dark" ? darkTheme : lightTheme;
    return (
        <motion.div
            key={pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            style={{
                background: theme.palette.background.default,
            }}
            className="flex-1 flex flex-col "
        >
            <main className="flex-1 flex flex-col">{children}</main>

        </motion.div>
    );
}
export default MotionWrapper;