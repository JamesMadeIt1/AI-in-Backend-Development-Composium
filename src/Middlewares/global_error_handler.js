
const multer = require('multer');

const errorHandler = (err, req, res, next) => {
  console.error(err.message);
  console.error(err.stack || '');
  let status = err.statusCode || err.status || 500;
  let message = status >= 500 ? 'Internal Server Error' : err.message || 'Request failed';

  if (err instanceof multer.MulterError) {
    status = err.code === 'LIMIT_FILE_SIZE' ? 413 : 400;
    message = err.code === 'LIMIT_FILE_SIZE'
      ? 'Each image must be 3 MB or smaller'
      : err.code === 'LIMIT_FILE_COUNT'
        ? 'A maximum of 5 images is allowed per post'
        : err.code === 'LIMIT_UNEXPECTED_FILE'
          ? 'Unexpected upload field or too many files (maximum 5 images per post)'
          : 'Invalid file upload';
  }

  res.status(status).json({ error: message });
}
module.exports = errorHandler;