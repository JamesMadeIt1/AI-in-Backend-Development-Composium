const mongoose = require('mongoose');

const avatarSchema = new mongoose.Schema({
    url: {
        type: String,
        required: true
    },
    publicId: {
        type: String,
        required: true
    }
}, { _id: false });

// Schema for user model
const userSchema = new mongoose.Schema({
    Name: {
        type: String,
        required: true,
    },
    Email: {
        type: String,
        required: true,
        unique: true,
    },
    Password: {
        type: String,
        required: true,
    },
    Avatar: {
        type: avatarSchema,
        default: null
    }
});

const UserModel = mongoose.model('User', userSchema);

module.exports = UserModel;