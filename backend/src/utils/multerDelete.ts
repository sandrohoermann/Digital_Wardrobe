import * as fs from "node:fs";
import path from "path";
import logger from "../logger/logger";

/**
 * This util uses the Multer Library to locally delete the upload Files after they have been deleted by the logic.
 * It first takes the full Path, then hardcodes the correct directory where to get the file from.
 */

export const deleteFile = (filePath: string) => {
    const filename = path.basename(filePath); // gets the full name of the Path
    const absolutePath = path.join("/app/uploads", filename); // hardcodes the correct root-directory ("app/uploads")

    //checks if file exists at the given Path
    fs.access(absolutePath, fs.constants.F_OK, (notExists) => {
        if (notExists) {
            logger.info(`File does not exist at: ${absolutePath}`);
            return;
        }

        //actually deletes the file at the given Path
        fs.unlink(absolutePath, (err) => {
            if (err) {
                logger.error(`Failed to delete file: ${absolutePath}`, err);
            } else {
                logger.info(`Successfully deleted file: ${absolutePath}`);
            }
        });
    });
};