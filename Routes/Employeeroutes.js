// const express = require("express")
// const router = express.Router()

// // contact to server

// const employeecontroler = require("../Controlers/Employecontroler")
// const Employee = require("../Modeles/Employee")

// // get, post, put/patch, delete

// router.post("/add-emp", employeecontroler.createEmployee)
// router.get("/allemployees", employeecontroler.getemployees)
// router.get("/employee/:id", employeecontroler.singleEmployee)
// router.put("/update/:id", employeecontroler.updateEmployee)
// router.delete("/delete/:id", employeecontroler.deleteEmployee)

// module.exports = router 



const express = require("express");
const router = express.Router();
const Employee = require('../Models/Employee'); // path relative to Employeeroutes.js


// 📝 CREATE (POST)
router.post("/", async (req, res) => {
  try {
    const employee = new Employee(req.body);
    const savedEmployee = await employee.save();
    res.status(201).json(savedEmployee);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 📃 READ (GET all)
router.get("/", async (req, res) => {
  try {
    const employees = await Employee.find();
    res.json(employees);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 📄 READ (GET one by ID)
router.get("/:id", async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) return res.status(404).json({ message: "Not found" });
    res.json(employee);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✏️ UPDATE (PUT)
router.put("/:id", async (req, res) => {
  try {
    const updatedEmployee = await Employee.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updatedEmployee);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 🗑 DELETE
router.delete("/:id", async (req, res) => {
  try {
    await Employee.findByIdAndDelete(req.params.id);
    res.json({ message: "Employee deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
