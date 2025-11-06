const express = require("express");
const router = express.Router();

// import model
const { Teacher } = require("../models");

// routes

// add new teacher
router.post("/new", async (req, res) => {
    try {
        // add new teacher
        const teacher = req.body;
        await teacher.create(teacher);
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

// get all teacher
router.get("/", async (req, res) => {
    try {
        const listOfTeacher = await Teacher.findAll();
        res.status(200).json(listOfTeacher);
    } catch (error) {
        res.status(500).send({
            message: "An error accured while retrieving manuscript data",
            error,
        });
    }
});

  
router.get("/", async (req, res) => {
  try {
    const listOfTeacher = await Teacher.findAll();
    res.status(200).json(listOfTeacher);
  } catch (error) {
    res.status(500).send({
      message: "an error occured while retrieving manuscript data",
      error,
    });
  }
});

// update a teacher
router.put("/:id", async (req, res) => {
  try {
    // get the id
    const id = req.params.id;
    const { language, translator, teacherDate, description } = req.body;
    const updatedteacher = await Teacher.update(
      {
        language: language,
        teacherDate: teacherDate,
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