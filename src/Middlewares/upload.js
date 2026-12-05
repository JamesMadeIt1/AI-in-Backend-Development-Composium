const multer = require('multer');

const MAX_FILE_SIZE = 3 * 1024 * 1024;
const allowedMimeTypes = new Set([
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/gif'
]);

const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: MAX_FILE_SIZE,
        files: 5,
        fields: 10,
        fieldSize: 64 * 1024,
        parts: 15
    },
    fileFilter: (req, file, callback) => {
        if (!allowedMimeTypes.has(file.mimetype)) {
            const error = new Error('Only JPEG, PNG, WebP, and GIF images are allowed');
            error.statusCode = 400;
            return callback(error);
        }

        callback(null, true);
    }
});

module.exports = upload;
