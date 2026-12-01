import { Response } from "express";
import { IPaginationQuery, IReqUser } from "../utils/interfaces";
import response from "../utils/response";
import EventModel, { eventDAO, TypeEvent } from "../models/event.model";
import { FilterQuery, isValidObjectId } from "mongoose";

export default {
    async create(req: IReqUser, res: Response) {
        try {
            const payload = { ...req.body, createdBy: req.user?.id } as TypeEvent;
            await eventDAO.validate(payload);

            const result = await EventModel.create(payload);

            response.success(res, result, "Successfully create an event");
        } catch (error) {
            response.error(res, error, "Failed to create an event");
        }
    },

    async findAll(req: IReqUser, res: Response) {
        try {
            const buildQuery = (filter: any) => {
                let query: FilterQuery<TypeEvent> = {};

                if (filter.search) query.$text = { $search: filter.search };
                if (filter.category) query.category = filter.category;
                if (filter.isOnline) query.isOnline = filter.isOnline;
                if (filter.isPublish) query.isPublish = filter.isPublish;
                if (filter.isFeatured) query.isFeatured = filter.isFeatured;

                return query;
            };

            const {
                limit = 10,
                page = 1,
                search,
                category,
                isOnline,
                isFeatured,
                isPublish,
            } = req.query;

            const query = buildQuery({
                search,
                category,
                isPublish,
                isFeatured,
                isOnline,
            });

            const result = await EventModel.find(query)
                .limit(+limit)
                .skip((+page - 1) * +limit)
                .sort({ createdAt: -1 })
                .lean()
                .exec();

            const count = await EventModel.countDocuments(query);

            response.pagination(
                res,
                result,
                {
                    current: +page,
                    total: count,
                    totalPages: Math.ceil(count / +limit),
                },
                "Successfully find all event",
            );
        } catch (error) {
            response.error(res, error, "Failed to find all event");
        }
    },

    async findOne(req: IReqUser, res: Response) {
        try {
            const { id } = req.params;

            if (!isValidObjectId(id)) {
                response.notFound(res, "Failed to find one an event");
            }

            const result = await EventModel.findById(id);

            if (!result) {
                response.notFound(res, "Failed to find one an event");
            }

            response.success(res, result, "Successfully find one an event");
        } catch (error) {
            response.error(res, error, "Failed to find one an event");
        }
    },

    async update(req: IReqUser, res: Response) {
        try {
            const { id } = req.params;

            if (!isValidObjectId(id)) {
                response.notFound(res, "Failed to update an event");
            }

            const result = await EventModel.findByIdAndUpdate(id, req.body, {
                new: true,
            });

            response.success(res, result, "Successfully update an event");
        } catch (error) {
            response.error(res, error, "Failed to update an event");
        }
    },

    async remove(req: IReqUser, res: Response) {
        try {
            const { id } = req.params;

            if (!isValidObjectId(id)) {
                response.notFound(res, "Failed to remove an event");
            }

            const result = await EventModel.findByIdAndDelete(id, { new: true });

            response.success(res, result, "Successfully remove an event");
        } catch (error) {
            response.error(res, error, "Failed to remove an event");
        }
    },

    async findOneBySlug(req: IReqUser, res: Response) {
        try {
            const { slug } = req.params;

            const result = await EventModel.findOne({ slug });

            response.success(res, result, "Successfully find one by slug an event");
        } catch (error) {
            response.error(res, error, "Failed to find one by slug an event");
        }
    },
};
