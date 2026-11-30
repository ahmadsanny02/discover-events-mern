import { Response } from "express";
import { IPaginationQuery, IReqUser } from "../utils/interfaces";
import response from "../utils/response";
import BannerModel, { bannerDAO, TypeBanner } from "../models/banner.model";
import { FilterQuery, isValidObjectId } from "mongoose";

export default {
    async create(req: IReqUser, res: Response) {
        try {
            await bannerDAO.validate(req.body);

            const result = await BannerModel.create(req.body);

            response.success(res, result, "Success to create a banner");
        } catch (error) {
            response.error(res, error, "Failed to create a banner");
        }
    },

    async findAll(req: IReqUser, res: Response) {
        try {
            const {
                limit = 10,
                page = 1,
                search,
            } = req.query as unknown as IPaginationQuery;

            const query: FilterQuery<TypeBanner> = {};

            if (search) {
                Object.assign(query, {
                    $or: [
                        {
                            title: { $regex: search, $options: "i" },
                        },
                    ],
                });
            }

            const result = await BannerModel.find(query)
                .limit(limit)
                .skip((page - 1) * limit)
                .sort({ createdAt: -1 })
                .exec();

            const count = await BannerModel.countDocuments(query);

            response.pagination(
                res,
                result,
                {
                    total: count,
                    current: page,
                    totalPages: Math.ceil(count / limit),
                },
                "Successfully find all banners",
            );
        } catch (error) {
            response.error(res, error, "Failed to find all banners");
        }
    },

    async findOne(req: IReqUser, res: Response) {
        try {
            const { id } = req.params;

            if (!isValidObjectId(id)) {
                response.notFound(res, "Failed to find one a banner");
            }

            const result = await BannerModel.findById(id);

            if (!result) {
                response.notFound(res, "Failed to find one a banner");
            }

            response.success(res, result, "Successfully find one a banner");
        } catch (error) {
            response.error(res, error, "Failed to find one a banner");
        }
    },

    async update(req: IReqUser, res: Response) {
        try {
            const { id } = req.params;

            if (!isValidObjectId(id)) {
                response.notFound(res, "Failed to update a banner");
            }

            const result = await BannerModel.findByIdAndUpdate(id, req.body, {
                new: true,
            });

            response.success(res, result, "Successfully update a banner");
        } catch (error) {
            response.error(res, error, "Failed to update a banner");
        }
    },

    async remove(req: IReqUser, res: Response) {
        try {
            const { id } = req.params;

            if (!isValidObjectId(id)) {
                response.notFound(res, "Failed to remove a banner");
            }

            const result = await BannerModel.findByIdAndDelete(id);

            response.success(res, result, "Successfully remove a banner");
        } catch (error) {
            response.error(res, error, "Failed to remove a banner");
        }
    },
};
