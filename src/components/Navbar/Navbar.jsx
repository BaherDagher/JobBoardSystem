"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import styles from "./Navbar.module.css";
import { usePathname, useRouter } from "next/navigation";
import { FaBars, FaTimes } from "react-icons/fa";
import { FiSun, FiMoon } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { toggleTheme } from "@/redux/slices/themeSlice";
import { logout as handleLogoutAction } from "@/redux/slices/authSlice";
import { lightTheme, darkTheme } from "../../../theme";

export default function Navbar() {
    const pathname = usePathname();
    const router = useRouter();
    const [isOpen, setIsOpen] = useState(false);
    const dispatch = useDispatch();

    const { user } = useSelector((state) => state.auth);
    const { mode } = useSelector((state) => state.theme);
    const isDarkMode = mode === "dark";
    const theme = isDarkMode ? darkTheme : lightTheme;

    const [selectedRole, setSelectedRole] = useState("job-seeker");

    useEffect(() => {
        const storedRole = localStorage.getItem("selectedRole");
        if (storedRole) setSelectedRole(storedRole);
        else if (user?.role) setSelectedRole(user.role);
    }, [user]);

    const handleRoleChange = (role) => {
        setSelectedRole(role);
        localStorage.setItem("selectedRole", role);
        router.push(role === "admin" ? "/admin/dashboard" : "/jobs");
    };

    const handleToggleTheme = () => dispatch(toggleTheme());

    const handleLogout = () => {
        const success = dispatch(handleLogoutAction());
        if (success) {
            toast.success("Logged Out successfully!", {
                autoClose: 500,
                pauseOnHover: false,
                closeOnClick: true,
                draggable: false,
            });
        }
    };

    const linkClass = (path) =>
        `relative font-medium pb-1 ${styles.navLink} ${pathname === path ? styles.active : ""}`;

    const centerLinks =
        selectedRole === "admin"
            ? [
                { path: "/admin/dashboard", label: "Dashboard" },
                { path: "/admin/applicants", label: "Applicants" },
                { path: "/admin/manage-jobs", label: "Manage Jobs" },
                { path: "/admin/users", label: "Users" },
            ]
            : [
                { path: "/jobs", label: "Search Jobs" },
                { path: "/applications", label: "My Applications" },
            ];

    return (
        <div className="relative">
            <nav
                className="fixed top-0 left-0 right-0 z-50 h-14 shadow-md md:px-28 px-6"
                style={{
                    background: theme.palette.background.paper,
                    color: theme.palette.text.primary,
                }}
            >
                <div className="mx-auto px-4 md:px-8 h-full">
                    <div className="flex justify-between items-center h-full relative">
                        {/* Logo */}
                        <div className="flex items-center">
                            <Link href={user ? "/jobs" : "/onboarding"}>
                                <img src="/logo.png" alt="Logo" className="w-10 mr-2" />
                            </Link>
                            <Link
                                href={user ? "/jobs" : "/onboarding"}
                                className="text-xl font-bold"
                                style={{ color: theme.palette.text.primary }}
                            >
                                Jobify
                            </Link>
                        </div>

                        {/* Center Links (Desktop) */}
                        <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 space-x-6 text-sm font-medium">
                            {!user ? (
                                <Link
                                    href="/onboarding"
                                    className={linkClass("/onboarding")}
                                    style={{ color: theme.palette.text.primary }}
                                >
                                    Home
                                </Link>
                            ) : (
                                centerLinks.map(({ path, label }) => (
                                    <Link
                                        key={path}
                                        href={path}
                                        className={linkClass(path)}
                                        style={{ color: theme.palette.text.primary }}
                                    >
                                        {label}
                                    </Link>
                                ))
                            )}
                        </div>

                        {/* Right Side */}
                        <div className="flex items-center gap-3 md:gap-4">
                            <button
                                onClick={handleToggleTheme}
                                className="text-xl"
                                style={{ color: theme.palette.text.primary }}
                            >
                                {isDarkMode ? <FiSun /> : <FiMoon />}
                            </button>

                            {!user ? (
                                <div className="hidden md:flex items-center gap-3">
                                    <Link
                                        href="/login"
                                        className={linkClass("/login")}
                                        style={{ color: theme.palette.text.primary }}
                                    >
                                        Login
                                    </Link>
                                    <Link
                                        href="/register"
                                        className={linkClass("/register")}
                                        style={{ color: theme.palette.text.primary }}
                                    >
                                        Register
                                    </Link>
                                </div>
                            ) : (
                                <div className="hidden md:flex items-center gap-4">
                                    <div className="flex items-center space-x-2 text-sm">
                                        <span style={{ color: theme.palette.text.secondary }}>Role:</span>
                                        <button
                                            onClick={() => handleRoleChange("job-seeker")}
                                            style={{
                                                background:
                                                    selectedRole === "job-seeker" ? theme.palette.primary.main : "transparent",
                                                color:
                                                    selectedRole === "job-seeker"
                                                        ? "#fff"
                                                        : theme.palette.text.secondary,
                                                fontWeight: selectedRole === "job-seeker" ? "600" : "normal",
                                                padding: "2px 8px",
                                                borderRadius: "6px",
                                            }}
                                        >
                                            Job Seeker
                                        </button>
                                        <span>|</span>
                                        <button
                                            onClick={() => handleRoleChange("admin")}
                                            style={{
                                                background:
                                                    selectedRole === "admin" ? theme.palette.primary.main : "transparent",
                                                color:
                                                    selectedRole === "admin"
                                                        ? "#fff"
                                                        : theme.palette.text.secondary,
                                                fontWeight: selectedRole === "admin" ? "600" : "normal",
                                                padding: "2px 8px",
                                                borderRadius: "6px",
                                            }}
                                        >
                                            Admin
                                        </button>
                                    </div>
                                    <button
                                        onClick={handleLogout}
                                        style={{
                                            background: "#dc2626", // red-600
                                            color: "#fff",
                                            padding: "4px 16px",
                                            borderRadius: "6px",
                                            fontWeight: 600,
                                        }}
                                    >
                                        Logout
                                    </button>
                                </div>
                            )}

                            {/* Hamburger (Mobile Only) */}
                            <div className="md:hidden">
                                <button
                                    onClick={() => setIsOpen(!isOpen)}
                                    style={{ color: theme.palette.text.primary }}
                                >
                                    {isOpen ? <FaTimes /> : <FaBars className="text-lg" />}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Mobile Drawer */}
                <div
                    className={`fixed top-0 right-0 h-full w-[70%] sm:w-[50%] shadow-lg transition-transform duration-300 z-[60] p-6 ${isOpen ? "translate-x-0" : "translate-x-full"
                        } md:hidden`}
                    style={{
                        background: theme.palette.background.paper,
                        color: theme.palette.text.primary,
                    }}
                >
                    <div className="flex flex-col items-center text-center space-y-6 w-full">
                                                {!user ? (
                        <>
                            <Link
                                href="/onboarding"
                                onClick={() => setIsOpen(false)}
                                className={linkClass("/onboarding")}
                                style={{ color: theme.palette.text.primary }}
                            >
                                Home
                            </Link>
                            <Link
                                href="/login"
                                onClick={() => setIsOpen(false)}
                                className={linkClass("/login")}
                                style={{ color: theme.palette.text.primary }}
                            >
                                Login
                            </Link>
                            <Link
                                href="/register"
                                onClick={() => setIsOpen(false)}
                                className={linkClass("/register")}
                                style={{ color: theme.palette.text.primary }}
                            >
                                Register
                            </Link>
                        </>
                    ) : (
                        <>
                            {centerLinks.map(({ path, label }) => (
                                <Link
                                    key={path}
                                    href={path}
                                    onClick={() => setIsOpen(false)}
                                    className={linkClass(path)}
                                    style={{ color: theme.palette.text.primary }}
                                >
                                    {label}
                                </Link>
                            ))}

                            <div className="flex items-center gap-2 text-sm">
                                <span style={{ color: theme.palette.text.secondary }}>Role:</span>
                                <button
                                    onClick={() => {
                                        handleRoleChange("job-seeker");
                                        setIsOpen(false);
                                    }}
                                    style={{
                                        background:
                                            selectedRole === "job-seeker"
                                                ? theme.palette.primary.main
                                                : "transparent",
                                        color:
                                            selectedRole === "job-seeker"
                                                ? "#fff"
                                                : theme.palette.text.secondary,
                                        fontWeight: selectedRole === "job-seeker" ? "600" : "normal",
                                        padding: "2px 8px",
                                        borderRadius: "6px",
                                    }}
                                >
                                    Job Seeker
                                </button>
                                <span>|</span>
                                <button
                                    onClick={() => {
                                        handleRoleChange("admin");
                                        setIsOpen(false);
                                    }}
                                    style={{
                                        background:
                                            selectedRole === "admin"
                                                ? theme.palette.primary.main
                                                : "transparent",
                                        color:
                                            selectedRole === "admin"
                                                ? "#fff"
                                                : theme.palette.text.secondary,
                                        fontWeight: selectedRole === "admin" ? "600" : "normal",
                                        padding: "2px 8px",
                                        borderRadius: "6px",
                                    }}
                                >
                                    Admin
                                </button>
                            </div>

                            <button
                                onClick={() => {
                                    handleLogout();
                                    setIsOpen(false);
                                }}
                                style={{
                                    background: "#dc2626", // red-600
                                    color: "#fff",
                                    padding: "4px 16px",
                                    borderRadius: "6px",
                                    fontWeight: 600,
                                    marginTop: "8px",
                                }}
                            >
                                Logout
                            </button>
                        </>
                    )}
                    </div>
                </div>
            </nav>
        </div>
    );
}