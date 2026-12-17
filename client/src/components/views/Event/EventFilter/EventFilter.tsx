import { ICategory } from "@/types/Category";
import { Autocomplete, AutocompleteItem, Select, SelectItem, Skeleton } from "@nextui-org/react";
import { Controller } from "react-hook-form";
import useEventFilter from "./useEventFilter";
import useChangeUrl from "@/hooks/useChangeUrl";
import { Fragment, useEffect } from "react";

const EventFilter = () => {
    const { control, dataCategory, isSuccessGetCategory, setValue } =
        useEventFilter();
    const { handleChangeCategory, currentCategory, handleChangeIsOnline, currentIsOnline, handleChangeisFeatured, currentIsFeatured } = useChangeUrl();

    useEffect(() => {
        if (currentCategory !== "") {
            setValue("category", `${currentCategory}`);
            setValue("isOnline", `${currentIsOnline}`)
            setValue("isFeatured", `${currentIsFeatured}`)
        }
    }, [isSuccessGetCategory]);

    return (
        <div className="h-fit w-full rounded-xl border p-4 lg:sticky lg:top-20 lg:w-80">
            <h4 className="text-xl font-semibold">Filter</h4>
            <div className="mt-4 flex flex-col gap-4">
                {isSuccessGetCategory ? (
                    <Fragment>
                        <Controller
                            name="category"
                            control={control}
                            render={({ field: { onChange, ...field } }) => (
                                <Autocomplete
                                    {...field}
                                    defaultSelectedKey={`${currentCategory}`}
                                    defaultItems={dataCategory?.data.data || []}
                                    label="Category"
                                    labelPlacement="outside"
                                    variant="bordered"
                                    onSelectionChange={(value) => {
                                        onChange(value);
                                        handleChangeCategory(value !== null ? `${value}` : "");
                                    }}
                                    placeholder="Search category here..."
                                >
                                    {(category: ICategory) => (
                                        <AutocompleteItem key={`${category._id}`}>
                                            {category.name}
                                        </AutocompleteItem>
                                    )}
                                </Autocomplete>
                            )}
                        />

                        <Controller
                            name="isOnline"
                            control={control}
                            render={({ field: { onChange, ...field } }) => (
                                <Select
                                    {...field}
                                    label="Online / Offline"
                                    variant="bordered"
                                    placeholder="Select online / offline"
                                    labelPlacement="outside"
                                    onChange={(e) => handleChangeIsOnline(e.target.value)}
                                    defaultSelectedKeys={[`${currentIsOnline}`]}
                                >
                                    <SelectItem key="true" value="true">
                                        Online
                                    </SelectItem>
                                    <SelectItem key="false" value="false">
                                        Offline
                                    </SelectItem>
                                </Select>
                            )}
                        />

                        <Controller
                            name="isFeatured"
                            control={control}
                            render={({ field: { onChange, ...field } }) => (
                                <Select
                                    {...field}
                                    label="Featured"
                                    variant="bordered"
                                    placeholder="Select featured event"
                                    labelPlacement="outside"
                                    onChange={(e) => handleChangeisFeatured(e.target.value)}
                                    defaultSelectedKeys={[`${currentIsFeatured}`]}
                                >
                                    <SelectItem key="true" value="true">
                                        Yes
                                    </SelectItem>
                                    <SelectItem key="false" value="false">
                                        No
                                    </SelectItem>
                                </Select>
                            )}
                        />
                    </Fragment>
                ) : (
                    <div className="space-y-4">
                        <Skeleton className="w-full h-14 rounded-lg" />
                        <Skeleton className="w-full h-14 rounded-lg" />
                        <Skeleton className="w-full h-14 rounded-lg" />
                    </div>
                )}
            </div>
        </div>
    );
};

export default EventFilter;
