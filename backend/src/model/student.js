const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
    {
        firstName: {
            type: String,
            required: true,
            trim: true,
            minlength: 2,
            maxlength: 50,
        },

        lastName: {
            type: String,
            required: true,
            trim: true,
            minlength: 2,
            maxlength: 50,
        },

        email: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            lowercase: true,
        },

        phone: {
            type: String,
            required: true,
        },

        age: {
            type: Number,
            required: true,
            min: 18,
            max: 60,
        },

        gender: {
            type: String,
            enum: ["Male","Female","others"],
            required: true,
        },

        course: {
            type: String,
            required: true,
            trim: true,
        },

        year: {
            type: Number,
            required: true,
            min: 1,
            max: 4,
        },

        address: {
            type: String,
            trim: true,
        },

    },

    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Student",studentSchema);