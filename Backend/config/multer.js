import multer, { MulterError } from "multer";

const storage = Multer.diskstorage({});

const upload =multer({storeage})

export default upload;