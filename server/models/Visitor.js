const mongoose = require("mongoose");

const visitorSchema = new mongoose.Schema({
    googleId: {
        type: String,
        required: true,
        unique: true
    },

    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    picture: {
        type: String
    },

    registeredAt: {
        type: Date,
        default: Date.now
    },

    lastLogin: {
        type: Date,
        default: Date.now
    }
});

const Visitor = mongoose.model("Visitor", visitorSchema);

module.exports = Visitor;