const mongoose = require('mongoose');

const imageSchema = new mongoose.Schema({
    url: {
        type: String,
        required: true
    },
    publicId: {
        type: String,
        required: true
    }
}, { _id: false });

const articleSchema = new mongoose.Schema({
    Title:{
        type: String,
        required: true,
        minLength: 3
    },
    
    Content:{
        type:String,
        required: true,
        minLength: 20
    },

     Author:{
        type:String,
        default: 'Guest',
        minLength: 2
    },

    Images: {
        type: [imageSchema],
        default: []
    }

},{timestamps: true});

const Article = mongoose.model("Article", articleSchema);

module.exports = Article; 