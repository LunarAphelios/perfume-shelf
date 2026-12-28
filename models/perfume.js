const mongoose = require('mongoose')

const perfumeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    image: {
        type: String,
        
    },
    price: {
        type: Number,
        required: true,
    },
    releaseDate: {
        type: Date,

    },

}, {timestamps: true})

const Perfume = mongoose.model('Perfume', perfumeSchema)

module.exports = Perfume