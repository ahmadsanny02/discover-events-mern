import PageHead from "@/components/commons/PageHead";
import { Fragment } from "react";
import LandingPageLayoutNavbar from "./LandingPageLayoutNavbar";
import LandingPageLayoutFooter from "./LandingPageLayoutFooter";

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
            <div className="py-10 md:p-6 container mx-auto">
                {children}
            </div>
            <LandingPageLayoutFooter />
        </Fragment>
    );
};

export default LandingPageLayout;
