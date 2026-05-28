// importing mongoose
const mongoose = require("mongoose");

// creating person schema
const personSchema = new mongoose.Schema({

    // person's name
    name: {
        type: String,
        required: true,
    },

    // person's age
    age: Number,

    // favorite foods
    favoriteFoods: [String],
});

// creating model
const Person = mongoose.model("Person", personSchema);

// exporting model
module.exports = Person;