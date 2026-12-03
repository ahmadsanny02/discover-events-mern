import PageHead from "@/components/commons/PageHead";
import { Fragment } from "react";
import LandingPageLayoutNavbar from "./LandingPageLayoutNavbar";

interface PropTypes {
    children: React.ReactNode;
    title: string;
}

const LandingPageLayout = (props: PropTypes) => {
    const { children, title } = props;

    return (
        <Fragment>
            <PageHead title={title} />
            <LandingPageLayoutNavbar />
            <div className="max-w-screen-3xl 3xl:container py-10 md:p-6">
                {children}
            </div>
        </Fragment>
    );
};

export default LandingPageLayout;
