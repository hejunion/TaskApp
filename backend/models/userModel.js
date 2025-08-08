const mongoose = require('mongoose');
const { create } = require('./taskModel');
const dotenv = require('dotenv').config();

const userSchema = new mongoose.Schema({ 
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    }
}
);

module.exports = mongoose.model('User', userSchema);