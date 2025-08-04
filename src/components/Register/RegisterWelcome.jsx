import React from 'react';
import { useSelector } from "react-redux";
import { lightTheme, darkTheme } from '../../../theme';

const RegisterWelcome = () => {
    const { mode } = useSelector((state) => state.theme);
    const theme = mode === "dark" ? darkTheme : lightTheme;
    return (
        <div
            style={{
                background: theme.palette.background.gradient,
            }}
            className="flex-1 flex flex-col justify-center items-center text-white px-12 py-4 md:py-0 text-center ">
            <h2 className="text-4xl md:text-7xl font-bold mb-3">
                Start Your Job Hunt
            </h2>
            <h2
                style={{
                    background:
                        "linear-gradient(to right, #00e5ff6c, #00d0cc, #00c6a2)",
                    backgroundClip: "text",
                    color: "transparent",
                    display: "inline-block",
                }}
                className="text-4xl md:text-7xl font-bold mb-6 ">
                With Confidence
            </h2>
            <p className="mb-1 max-w-xl text-xl text-white/80">
                Create your account and explore thousands of job opportunities
            </p>
            <p className="max-w-xl text-xl text-white/80">
                Apply with ease, track your applications, and take control of your career
            </p>
        </div>
    );
}

export default RegisterWelcome;