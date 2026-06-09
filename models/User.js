const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    memberId: {
        type: String,
        required: true
    },

    name: {
        type: String,
        required: true
    },

    phone: {
        type: String,
        required: true
    }
});

module.exports = mongoose.model("User", userSchema);