import multer from 'multer';

/**
 * This util uses the Multer Library to locally store the upload Files.
 * It sets the wanted directory and gives the upload a definite Date Prefix
 */

//routing upload files to local storage
const storage = multer.diskStorage({
    destination: function (_req, _file, cb) {
        cb(null, 'uploads/');
    },
    filename: function (_req, file, cb) {
        cb(null, `${Date.now()}-${file.originalname}`);
    }
});
export const uploadImage = multer({ storage }).single("imagePath");
