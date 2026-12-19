import { Skeleton } from "@nextui-org/react";
import HomeEventList from "./HomeEventList";
import HomeSlider from "./HomeSlider";
import useHome from "./useHome";
import Image from "next/image";
import HomeCategoryList from "./HomeCategoryList";

const Home = () => {
    const {
        dataBanners,
        isLoadingBanners,
        dataFeaturedEvents,
        isLoadingFeaturedEvents,
        dataCategories,
        isLoadingCategories,
        dataLatestEvents,
        isLoadingLatestEvents,
    } = useHome();

    return (
        <div className="">
            <HomeSlider
                banners={dataBanners?.data}
                isLoadingBanners={isLoadingBanners}
            />
            <HomeEventList
                title="Featured Event"
                events={dataFeaturedEvents?.data}
                isLoading={isLoadingFeaturedEvents}
            />
            <Skeleton
                isLoaded={!isLoadingBanners}
                className="mx-6 mb-16 rounded-2xl"
            >
                <Image
                    src={dataBanners && dataBanners?.data[1]?.image}
                    alt="Banner"
                    className="object-fill h-[40vw] lg:h-[30vw] rounded-2xl"
                    width={1920}
                    height={800}
                />
            </Skeleton>
            <HomeEventList
                title="Latest Event"
                events={dataLatestEvents?.data}
                isLoading={isLoadingLatestEvents}
                urlMore="/events?isFeatured=true"
            />
            <HomeCategoryList categories={dataCategories?.data} isLoading={isLoadingCategories} />
        </div>
    );
};

export default Home;
