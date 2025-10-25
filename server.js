// const express = require("express")
// const dotenv = require("dotenv")
// const {MongoClient} = require("mongodb")

// const app = express()

// dotenv.config()

// MongoClient.connect(process.env.Mongodb_Url)
// .then(() => {
//     console.log("Mongodb connected sucessfully");
// })
// .catch((error) => {
//     console.log("Error",error);

// })


// app.listen(3000, () => {
//     console.log("Server runnig sucessfully");
// })



const express = require("express")
const dotenv = require("dotenv")
const mongoose = require("mongoose")
const bodypaser = require("body-parser")
const empoyeeroutes = require("./Routes/Employeeroutes")

const app = express()

dotenv.config()

app.use(bodypaser.json())

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("Mongodb connected sucessfully");
})
.catch((error)=>{
    console.log("Error",error);
})

app.use("/employees", empoyeeroutes)

app.listen(3000, () => {
    console.log("Server runnig sucessfully");

})