import { IEvent } from "@/types/Event";
import { cn } from "@/utils/cn";
import { convertTime } from "@/utils/date";
import { Card, CardBody, CardFooter, Skeleton } from "@nextui-org/react";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";

interface PropTypes {
    className?: string;
    event?: IEvent;
    isLoading?: boolean;
    key?: string;
}

const CardEvent = (props: PropTypes) => {
    const { className, event, key, isLoading } = props;
    return (
        <Card
            shadow="sm"
            isPressable
            key={key}
            as={Link}
            href={`/events/${event?.slug}`}
            className={cn(className, "cursor-pointer")}
        >
            {!isLoading ? (
                <Fragment>
                    <CardBody>
                        <Image
                            alt="Cover"
                            src={`${event?.banner}`}
                            width={1920}
                            height={1080}
                            className="object-contain w-full rounded-lg aspect-video"
                        />
                    </CardBody>
                    <CardFooter className="flex flex-col items-start">
                        <h2 className="text-lg font-bold line-clamp-1 text-danger">
                            {event?.name}
                        </h2>
                        <p className="mb-2 line-clamp-2">{event?.description}</p>
                        <p className="text-foreground-500">
                            {convertTime(`${event?.startDate}`)}
                        </p>
                    </CardFooter>
                </Fragment>
            ) : (
                <Fragment>
                    <CardBody>
                        <Skeleton className="w-full rounded-lg aspect-video bg-default-300" />
                    </CardBody>
                    <CardFooter className="flex flex-col items-start gap-2">
                        <Skeleton className="w-3/5 h-4 rounded-lg bg-default-200" />
                        <Skeleton className="w-4/5 h-4 rounded-lg bg-default-200" />
                        <Skeleton className="w-2/5 h-4 rounded-lg bg-default-200" />
                    </CardFooter>
                </Fragment>
            )}
        </Card>
    );
};

export default CardEvent;
