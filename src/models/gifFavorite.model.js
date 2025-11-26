const mongoose = require('mongoose');
const { Schema } = mongoose;

const GifFavoriteSchema = new Schema({
    title: {
        type: String,
        require: true,
        trim: true,
    },
    url: {
        type: String,
        unique: true,
        require: true,
        trim: true,
    },
    code: {
        type: String,
        unique: true,
        require: true,
        trim: true,
    },
    state: {
        type: Boolean,
        default: false
    },
}, {
    timestamps: true,
    versionKey: false

});


const GifFavoriteModel = mongoose.model("GifFavorite", GifFavoriteSchema);
module.exports = GifFavoriteModel;