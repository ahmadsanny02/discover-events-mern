import "swiper/css";
import "swiper/css/pagination";

import { IBanner } from "@/types/Banner";
import { Skeleton } from "@nextui-org/react";
import Image from "next/image";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

interface PropTypes {
    banners: IBanner[];
    isLoadingBanners: boolean;
}

const HomeSlider = (props: PropTypes) => {
    const { banners, isLoadingBanners } = props;
    return (
        <div className="mx-6 mb-6 h-[40vw] lg:h-[30vw] lg:mx-0 lg:mb-16">
            {!isLoadingBanners ? (
                <Swiper
                    pagination={{
                        dynamicBullets: true,
                        clickable: true,
                    }}
                    spaceBetween={30}
                    loop
                    modules={[Autoplay, Pagination]}
                    className="w-full h-full rounded-2xl"
                    autoplay={{
                        delay: 2500,
                        disableOnInteraction: false,
                    }}
                >
                    {banners?.map((banner: IBanner) => (
                        <SwiperSlide className="" key={banner._id}>
                            <Image
                                src={banner.image as string}
                                alt={banner.title as string}
                                width={1920}
                                height={800}
                                loading="lazy"
                                unoptimized
                                className="object-fill w-full h-full"
                            />
                        </SwiperSlide>
                    ))}
                </Swiper>
            ) : (
                <Skeleton className="h-[90%] w-full rounded-2xl" />
            )}
        </div>
    );
};

export default HomeSlider;
