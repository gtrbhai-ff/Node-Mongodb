// const mongoose = require("mongoose")

// const employee_schma = new mongoose.Schema({
//     // name, email, phone, city
//     name: {
//         type: String,
//         require: true
//     },
//     email: {
//         type: String,
//         require: true
//     },
//     phone: {
//         type: Number,
//         default: false
//     },
//     city: {
//         type: String,
//         require: true
//     }

// })

// module.exports = mongoose.model("Employee", employee_schma)


const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  position: String,
});

module.exports = mongoose.model("Employee", employeeSchema);
