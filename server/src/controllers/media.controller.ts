import { IReqUser } from "../utils/interfaces";
import { Response } from "express";
import response from "../utils/response";
import uploader from "../utils/uploader";

export default {
    async single(req: IReqUser, res: Response) {
        if (!req.file) {
            return response.error(res, null, "File is not exist");
        }

        try {
            const result = await uploader.uploadSingle(
                req.file as Express.Multer.File,
            );

            response.success(res, result, "Successfully upload a file");
        } catch {
            response.error(res, null, "Failed upload a file");
        }
    },

    async multiple(req: IReqUser, res: Response) {
        if (!req.files || req.files.length === 0) {
            return response.error(res, null, "Files are not exist");
        }

        try {
            const result = await uploader.uploadMultiple(
                req.files as Express.Multer.File[],
            );

            response.success(res, result, "Successfully upload files");
        } catch {
            response.error(res, null, "Failed upload files");
        }
    },
    async remove(req: IReqUser, res: Response) {
        try {
            const { fileUrl } = req.body as { fileUrl: string };

            const result = await uploader.remove(fileUrl);

            response.success(res, result, "Successfully remove file");
        } catch {
            response.error(res, null, "Failed remove file");
        }
    },
};
