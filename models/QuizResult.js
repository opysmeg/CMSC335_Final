const mongoose = require('mongoose');
module.exports = mongoose.model('QuizResult', new mongoose.Schema({
    username: {
        type: String,
        required: true,
        trim: true,
        maxlength: 80
    },
    usernameKey: {
        type: String,
        required: true,
        unique: true
    },
    personality: {
        type: String,
        enum: [
            'extrovert',
            'introvert',
            'ambivert'
        ],
        required: true
    },
    interest: {
        type: String,
        enum: [
            'beach',
            'bars',
            'architecture'
        ],
        required: true
    },
    trait: {
        type: String,
        enum: [
            'whimsical',
            'joyful',
            'mysterious',
            'outgoing',
            'thoughtful'
        ],
        required: true
    },
    city: {
        type: String,
        enum: [
            'odesa',
            'lviv',
            'kharkiv',
            'kyiv'
        ],
        required: true
    }
}, {
    timestamps: true,
    collection: 'usernamequizresults'
}));
