import HomeSlider from "./HomeSlider";
import useHome from "./useHome";

const Home = () => {
    const { dataBanners, isLoadingBanners } = useHome();

    return (
        <div className="">
            <HomeSlider banners={dataBanners?.data} isLoadingBanners={isLoadingBanners} />
        </div>
    );
};

export default Home;
