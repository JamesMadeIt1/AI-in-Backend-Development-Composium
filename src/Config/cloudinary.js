const cloudinary = require('cloudinary').v2;

const getCloudinary = () => {
    const config = {
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
        api_key: process.env.CLOUDINARY_API_KEY,
        api_secret: process.env.CLOUDINARY_API_SECRET
    };

    if (!config.cloud_name || !config.api_key || !config.api_secret) {
        const error = new Error('Cloudinary credentials are not configured');
        error.statusCode = 503;
        throw error;
    }

    cloudinary.config(config);
    return cloudinary;
};

const uploadImage = (buffer, folder) => new Promise((resolve, reject) => {
    const client = getCloudinary();
    const stream = client.uploader.upload_stream(
        {
            folder,
            resource_type: 'image',
            allowed_formats: ['jpg', 'jpeg', 'png', 'webp', 'gif']
        },
        (error, result) => {
            if (error) {
                return reject(error);
            }

            if (!result) {
                return reject(new Error('Cloudinary did not return an upload result'));
            }

            resolve({
                url: result.secure_url,
                publicId: result.public_id
            });
        }
    );

    stream.end(buffer);
});

const deleteImage = async (publicId) => {
    const client = getCloudinary();
    return client.uploader.destroy(publicId, { resource_type: 'image' });
};

const uploadImages = async (files, folder) => {
    const results = await Promise.allSettled(
        files.map((file) => uploadImage(file.buffer, folder))
    );
    const images = results
        .filter((result) => result.status === 'fulfilled')
        .map((result) => result.value);
    const failedUpload = results.find((result) => result.status === 'rejected');

    if (failedUpload) {
        const cleanupResults = await Promise.allSettled(
            images.map((image) => deleteImage(image.publicId))
        );
        const cleanupErrors = cleanupResults
            .filter((result) => result.status === 'rejected')
            .map((result) => result.reason);
        if (cleanupErrors.length > 0) {
            console.error('Failed to clean up partial Cloudinary uploads', cleanupErrors);
        }
        throw failedUpload.reason;
    }

    return images;
};

module.exports = { uploadImage, uploadImages, deleteImage };
