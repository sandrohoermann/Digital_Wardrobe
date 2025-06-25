import multer from 'multer';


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
