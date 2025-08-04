import { createTheme } from '@mui/material/styles';

export const primaryColor = '#0072ff';
export const hoverColor = '#1e40af';
export const secondaryColor = '#00c6a2 ';
export const secondaryHoverColor = '#169881ff ';
export const gradientText = {
    background: "linear-gradient(135deg, #0072ff 0%, #00c6a2ff 100%)",
    backgroundClip: "text",
    color: "transparent",
};
export const gradientBackground = "linear-gradient(135deg, #0a5dc1ff 0%, #0f61c6ff 50%, #0db596ff 100%)";

export const lightTheme = createTheme({
    palette: {
        mode: 'light',
        primary: {
            main: primaryColor,
            dark: hoverColor,
        },
        background: {
            default: '#ffffff',
            paper: '#ffffff',
            gradient: "linear-gradient(135deg, #0a5dc1ff 0%, #0f61c6ff 50%, #0db596ff 100%)",

        },
        text: {
            primary: '#000000',
            secondary: '#555555',
        }
    }
});

export const darkTheme = createTheme({
    palette: {
        mode: 'dark',
        primary: {
            main: primaryColor,
            dark: hoverColor,
        },
        background: {
            default: '#121212',
            paper: '#1d1d1d',
            gradient: "#121212"
        },
        text: {
            primary: '#ffffff',
            secondary: '#bbbbbb',
        },
    },
});