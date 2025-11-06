const express = require("express");
const router = express.Router();

// import model
const { Student } = require("../models");

// routes

// add new student
router.post("/new", async (req, res) => {
    try {
        // add new student
        const student = req.body;
        await student.create(student);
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

// get all student
router.get("/", async (req, res) => {
    try {
        const listOfStudent = await Student.findAll();
        res.status(200).json(listOfStudent);
    } catch (error) {
        res.status(500).send({
            message: "An error accured while retrieving manuscript data",
            error,
        });
    }
});

  
router.get("/", async (req, res) => {
  try {
    const listOfStudent = await Student.findAll();
    res.status(200).json(listOfStudent);
  } catch (error) {
    res.status(500).send({
      message: "an error occured while retrieving manuscript data",
      error,
    });
  }
});

// update a student
router.put("/:id", async (req, res) => {
  try {
    // get the id
    const id = req.params.id;
    const { language, translator, studentDate, description } = req.body;
    const updatedstudent = await Student.update(
      {
        language: language,
        translator: translator,
        studentDate: studentDate,
        description: description,
      },
      {
        where: { id: id },
      }
    );
    res.status(200).send({
      message: "successfully updated",
      data: updatedenrol,
    });
  } catch (error) {
    res.status(500).send({
      message: "an error occured when updating chapter record",
      error,
    });
  }
});