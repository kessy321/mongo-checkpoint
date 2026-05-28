// importing mongoose
const mongoose = require("mongoose");

// importing dotenv
require("dotenv").config();

// importing Person model
const Person = require("./models/Person");

// connecting to MongoDB
mongoose.connect(process.env.MONGO_URI);

// success message
mongoose.connection.once("open", () => {
    console.log("Database connected successfully");
});

// error message
mongoose.connection.on("error", (err) => {
    console.log(err);
});



// // creating a new person
// const person = new Person({
//     name: "Chidi",
//     age: 17,
//     favoriteFoods: ["rice", "pizza", "bread"],
// });

// // person.save()
// //     .then((data) => {
// //         console.log("Person saved:", data);
// //     })
// //     .catch((err) => {
// //         console.log(err);
// //     });


// const arrayOfPeople = [
//     { name: "Mary", age: 22, favoriteFoods: ["rice", "beans"] },
//     { name: "John", age: 25, favoriteFoods: ["pizza", "burger"] },
//     { name: "Sarah", age: 19, favoriteFoods: ["yam", "plantain"] }
// ];

// // Person.create(arrayOfPeople)
// //     .then((data) => {
// //         console.log("People created:", data);
// //     })
// //     .catch((err) => {
// //         console.log(err);
// //     });


// // Person.find({ name: "Mary" })
// //     .then((data) => {
// //         console.log("Found people:", data);
// //     })
// //     .catch((err) => {
// //         console.log(err);
// //     });

// Person.findOne({ favoriteFoods: "pizza" })
//     .then((data) => {
//         console.log("Found one person:", data);
//     })
//     .catch((err) => {
//         console.log(err);
//     });

// Person.findOne({ name: "Mary" })
//     .then((data) => {
//         console.log("Mary data:", data);
//     })
//     .catch((err) => {
//         console.log(err);
//     });


// Person.findById("6a179ea437135ff2cd1b3bdf")
//     .then((data) => {
//         console.log("Found by ID:", data);
//     })
//     .catch((err) => {
//         console.log(err);
//     });

// Person.findById("6a179ea437135ff2cd1b3bdf")
//     .then((person) => {

//         // add new food
//         person.favoriteFoods.push("hamburger");

//         // save updated person
//         person.save()
//             .then((updatedData) => {
//                 console.log("Updated person:", updatedData);
//             })
//             .catch((err) => {
//                 console.log(err);
//             });

//     })
//     .catch((err) => {
//         console.log(err);
//     });


// Person.findOneAndUpdate(
//   { name: "Mary" },
//   { age: 20 },
//   { new: true }
// )
//   .then((data) => {
//     console.log("Updated person:", data);
//   })
//   .catch((err) => {
//     console.log(err);
//   });

// Person.findByIdAndDelete("6a179ea437135ff2cd1b3bdf")
//   .then((data) => {
//     console.log("Deleted person:", data);
//   })
//   .catch((err) => {
//     console.log(err);
//   });


// Person.deleteMany({ name: "Mary" })
//   .then((data) => {
//     console.log("Deleted many:", data);
//   })
//   .catch((err) => {
//     console.log(err);
//   });


// Person.find({ favoriteFoods: "burrito" })
//   .sort("name")
//   .limit(2)
//   .select("-age")
//   .exec()
//   .then((data) => {
//     console.log("Chained result:", data);
//   })
//   .catch((err) => {
//     console.log(err);
//   });