import { ICategory } from "@/types/Category";
import {
    Card,
    CardBody,
    CardFooter,
    CardHeader,
    Skeleton,
} from "@nextui-org/react";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";

interface PropTypes {
    categories: ICategory[];
    isLoading: boolean;
}

const HomeCategoryList = (props: PropTypes) => {
    const { categories, isLoading } = props;
    return (
        <Card className="p-8 mx-6 mb-8 lg:mx-0">
            <CardHeader className="p-0">
                <h1 className="text-2xl font-bold text-danger">Event By Category</h1>
            </CardHeader>
            <CardBody className="p-0 mt-4">
                <div className="grid auto-cols-[8rem] grid-flow-col gap-4 overflow-x-auto lg:grid-cols-8">
                    {!isLoading
                        ? categories?.map((category) => (
                            <Link
                                key={`category-${category._id}`}
                                href={`/events/category=${category._id}`}
                                className="flex flex-col items-center justify-center gap-2 p-4 mb-4 border cursor-pointer aspect-video rounded-xl"
                            >
                                <Image
                                    src={`${category.icon}`}
                                    alt={`${category.name}`}
                                    width={100}
                                    height={100}
                                    className="w-1/2"
                                />
                                <p className="font-bold text-md">{category.name}</p>
                            </Link>
                        ))
                        : Array.from({ length: 8 }).map((_, i) => (
                            <Skeleton
                                key={`list-category-skeleton-${i}`}
                                className="aspect-square rounded-xl"
                            />
                        ))}
                </div>
            </CardBody>
            <CardFooter></CardFooter>
        </Card>
    );
};

export default HomeCategoryList;
