import React from 'react';
import { useSelector } from "react-redux";
import { lightTheme, darkTheme } from '../../../theme';

const LoginWelcome = () => {
    const { mode } = useSelector((state) => state.theme);
    const theme = mode === "dark" ? darkTheme : lightTheme;
    return (
        <div
            style={{
                background: theme.palette.background.gradient,
            }}
            className="flex-1 flex flex-col justify-center items-center text-white px-12 py-4 md:py-0 text-center ">
            <h2 className="text-4xl md:text-7xl font-bold mb-3">
                Opportunities That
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
                Move You Forward
            </h2>
            <p className="mb-1 max-w-xl text-xl text-white/80">
                Welcome to your job search dashboard
            </p>
            <p className="max-w-xl text-xl text-white/80">
                Browse listings, apply to positions, and manage your applications effortlessly
            </p>
        </div>
    );
}

export default LoginWelcome;
