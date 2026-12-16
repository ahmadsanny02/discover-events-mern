import LandingPageLayout from "@/components/layouts/LandingPageLayout";
import Event from "@/components/views/Event";

const HomePage = () => {
    return (
        <LandingPageLayout title="Discover Events | Event">
            <Event />
        </LandingPageLayout>
    );
};

export default HomePage;
