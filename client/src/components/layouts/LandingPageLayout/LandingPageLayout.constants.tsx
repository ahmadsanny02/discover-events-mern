import { FaFacebook, FaInstagram } from "react-icons/fa6";

const NAV_ITEMS = [
    {
        label: "Home",
        href: "/",
    },
    {
        label: "Explore",
        href: "/events",
    },
];

const BUTTON_ITEMS = [
    {
        label: "Register",
        href: "/auth/register",
        variant: "bordered",
    },
    {
        label: "Login",
        href: "/auth/login",
        variant: "solid",
    },
];

const SOCIAL_ITEMS = [
    {
        label: "Instagram",
        href: "instagram.com",
        icon: <FaInstagram />,
    },
    {
        label: "Facebook",
        href: "facebook.com",
        icon: <FaFacebook />,
    },
];

export { NAV_ITEMS, BUTTON_ITEMS, SOCIAL_ITEMS };
