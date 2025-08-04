"use client";
import React from 'react';
import { useSelector } from 'react-redux';
import { lightTheme, darkTheme } from "../../../theme";

const Footer = () => {
    const { mode } = useSelector((state) => state.theme);
    const theme = mode === "dark" ? darkTheme : lightTheme;

    return (
        <footer
            className="w-full h-14 flex items-center justify-center z-50"
            style={{
                background: theme.palette.background.paper,
                color: theme.palette.text.primary,
                boxShadow: "0 -4px 6px -1px rgba(0,0,0,0.1), 0 -2px 4px -2px rgba(0,0,0,0.1)",
            }}
        >
            <p>
                Jobify App © 2025. Created by{" "}
                <span
                    className="font-semibold"
                    style={{
                        background: "linear-gradient(135deg, #0072ff 0%, #00c6a2ff 100%)",
                        backgroundClip: "text",
                        WebkitBackgroundClip: "text",
                        color: "transparent",
                    }}
                >
                    Baher Osama
                </span>
            </p>
        </footer>
    );
};

export default Footer;