const express = require("express");
const router = express.Router();

// import model
const { Department } = require("../models");

// routes

// add new department
router.post("/new", async (req, res) => {
    try {
        // add new department
        const department = req.body;
        await department.create(department);
        res.status(200).send({
            message: "successfully created",
        });
    } catch (error) {
        res.status(500).send({
            message: "an error accured during adding new manuscript",
            error,
        });
    }
});

// get all department
router.get("/", async (req, res) => {
    try {
        const listOfDepartment = await Department.findAll();
        res.status(200).json(listOfDepartment);
    } catch (error) {
        res.status(500).send({
            message: "An error accured while retrieving manuscript data",
            error,
        });
    }
});

  
router.get("/", async (req, res) => {
  try {
    const listOfDepartment = await Department.findAll();
    res.status(200).json(listOfDepartment);
  } catch (error) {
    res.status(500).send({
      message: "an error occured while retrieving manuscript data",
      error,
    });
  }
});

// update a department
router.put("/:id", async (req, res) => {
  try {
    // get the id
    const id = req.params.id;
    const { language, translator, departmentDate, description } = req.body;
    const updateddepartment = await Department.update(
      {
        language: language,
        translator: translator,
        departmentDate: departmentDate,
        description: description,
      },
      {
        where: { id: id },
      }
    );
    res.status(200).send({
      message: "successfully updated",
      data: updateddepartment,
    });
  } catch (error) {
    res.status(500).send({
      message: "an error occured when updating chapter record",
      error,
    });
  }
});