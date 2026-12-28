import {
    BreadcrumbItem,
    Breadcrumbs,
    Skeleton,
    Tab,
    Tabs,
} from "@nextui-org/react";
import useDetailEvent from "./useDetailEvent";
import { FaClock, FaLocationDot } from "react-icons/fa6";
import { convertTime } from "@/utils/date";
import Image from "next/image";
import { ITicket } from "@/types/Ticket";
import DetailEventTicket from "./DetailEventTicket";
import DetailEventCart from "./DetailEventCart";

const DetailEvent = () => {
    const {
        dataEvent,
        dataTicket,
        dataTicketInCart,
        cart,
        handleAddToCart,
        handleChangeQuantity,
    } = useDetailEvent();
    return (
        <div className="px-8 md:px-0">
            <Skeleton className="h-6 w-1/4 rounded-lg" isLoaded={!!dataEvent?.name}>
                <Breadcrumbs>
                    <BreadcrumbItem href="/">Home</BreadcrumbItem>
                    <BreadcrumbItem href="/events">Events</BreadcrumbItem>
                    <BreadcrumbItem>{dataEvent?.name}</BreadcrumbItem>
                </Breadcrumbs>
            </Skeleton>

            <section className="mt-4 flex flex-col gap-10 lg:flex-row">
                <div className="w-full lg:w-4/6">
                    <Skeleton
                        isLoaded={!!dataEvent?.name}
                        className="mb-2 h-8 rounded-lg"
                    >
                        <h1 className="text-2xl font-semibold text-danger">
                            {dataEvent?.name}
                        </h1>
                    </Skeleton>
                    <Skeleton
                        className="mb-2 h-6 w-1/2 rounded-lg"
                        isLoaded={!!dataEvent?.startDate || !!dataEvent?.endDate}
                    >
                        <div className="flex items-center gap-2 text-foreground-500">
                            <FaClock width={16} />
                            <span className="">
                                {convertTime(dataEvent?.startDate)} -{" "}
                                {convertTime(dataEvent?.endDate)}
                            </span>
                        </div>
                    </Skeleton>
                    <Skeleton
                        className="mb-2 h-6 w-1/2 rounded-lg"
                        isLoaded={!!dataEvent?.isOnline || !!dataEvent?.location}
                    >
                        <div className="flex items-center gap-2 text-foreground-500">
                            <FaLocationDot width={16} />
                            <p className="">
                                {dataEvent?.isOnline ? "Online" : "Offline"}{" "}
                                {dataEvent?.isOnline ? "" : `- ${dataEvent?.location?.address}`}
                            </p>
                        </div>
                    </Skeleton>
                    <Skeleton
                        className="mb-4 aspect-video w-full rounded-lg"
                        isLoaded={!!dataEvent?.banner}
                    >
                        <Image
                            src={dataEvent?.banner}
                            alt="cover"
                            width={1920}
                            height={1200}
                            className="aspect-video w-full rounded-lg object-fill"
                        />
                    </Skeleton>
                    <Tabs aria-label="Tab Detail Event" fullWidth>
                        <Tab key="Description" title="Description">
                            <h2 className="text-xl font-semibold text-foreground-700">
                                About Event
                            </h2>
                            <Skeleton
                                className="mt-2 h-32 w-full rounded-lg"
                                isLoaded={!!dataEvent?.description}
                            >
                                <p className="text-foreground-500">{dataEvent?.description}</p>
                            </Skeleton>
                        </Tab>
                        <Tab key="Ticket" title="Ticket">
                            <h2 className="text-xl font-semibold text-foreground-700">
                                Ticket
                            </h2>
                            <div className="mt-2 flex flex-col gap-8">
                                {dataTicket?.map((ticket: ITicket) => (
                                    <DetailEventTicket
                                        key={`ticket-${ticket._id}`}
                                        ticket={ticket}
                                        cart={cart}
                                        handleAddToCart={() => handleAddToCart(`${ticket._id}`)}
                                    />
                                ))}
                            </div>
                        </Tab>
                    </Tabs>
                </div>
                <div className="w-full lg:w-2/6">
                    <DetailEventCart cart={cart} dataTicketInCart={dataTicketInCart} onChangeQuantity={handleChangeQuantity} />
                </div>
            </section>
        </div>
    );
};

export default DetailEvent;
