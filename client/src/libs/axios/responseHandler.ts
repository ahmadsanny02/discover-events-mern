import { AxiosError } from "axios";
import { signOut } from "next-auth/react";

interface ErrorResponseData {
    data: {
        name: string;
    };
}

const onErrorHandler = (error: Error) => {
    const { response } = error as AxiosError;
    const res = response?.data as ErrorResponseData;

    if (response?.status === 401) {
        const isProtectedRouter =
            typeof window !== "undefined" &&
            (window.location.pathname.startsWith("/admin") ||
                window.location.pathname.startsWith("/member"));

        if (isProtectedRouter) {
            signOut({ callbackUrl: "/auth/login" });
        } else {
            signOut({ redirect: false });
        }
    }
};

export { onErrorHandler };
