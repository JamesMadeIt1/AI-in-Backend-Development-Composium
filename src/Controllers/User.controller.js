const userModel = require('../Models/user.model');
const jwt = require('jsonwebtoken');
const { hashPassword, comparePassword } = require('../Utils/bcrypt');
const { uploadImage, deleteImage } = require('../Config/cloudinary');

const registerUser = async (req, res, next) => {
    try {
        const { Name, Email, Password } = req.validatedUser;

        const existingUser = await userModel.findOne({ Email });
        if (existingUser) {
            return res.status(409).json({ message: 'User already exists' });
        }

        const hashedPassword = await hashPassword(Password);

        const newUser = new userModel({
            Name,
            Email,
            Password: hashedPassword
        });

        await newUser.save();

        return res.status(201).json({
            message: 'User successfully registered'
        });
    } catch (error) {
        next(error);
    }
};

const logInUser = async (req, res, next) => {
    try {
        const { Email, Password } = req.validatedUser;
        const user = await userModel.findOne({ Email });

        if (!user) {
            return res.status(404).json({ message: 'User does not exist' });
        }

        const isMatch = await comparePassword(Password, user.Password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const token = jwt.sign(
            { userId: user._id, name: user.Name },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        return res.status(200).json({
            message: 'User successfully logged in',
            userId: user._id,
            userName: user.Name,
            userEmail: user.Email,
            token
        });
    } catch (error) {
        next(error);
    }
};

const uploadUserAvatar = async (req, res, next) => {
    if (!req.file) {
        return res.status(400).json({ error: 'An avatar image is required' });
    }

    let image;
    try {
        const user = await userModel.findById(req.auth.userId);
        if (!user) {
            return res.status(404).json({ error: 'User does not exist' });
        }

        image = await uploadImage(req.file.buffer, 'blog-api/avatars');
        user.Avatar = image;
        await user.save();

        return res.status(200).json({
            message: 'Avatar successfully updated',
            avatar: user.Avatar
        });
    } catch (error) {
        if (image) {
            try {
                await deleteImage(image.publicId);
            } catch (cleanupError) {
                console.error('Failed to clean up avatar after a database error', cleanupError);
            }
        }
        next(error);
    }
};

module.exports = {
    logInUser,
    registerUser,
    uploadUserAvatar
};