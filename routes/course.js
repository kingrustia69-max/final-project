const express = require("express");
const router = express.Router();

// import model
const { Course } = require("../models");

// routes

// add new course
router.post("/new", async (req, res) => {
    try {
        // add new course
        const course = req.body;
        await course.create(course);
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

// get all course
router.get("/", async (req, res) => {
    try {
        const listOfCourse = await Course.findAll();
        res.status(200).json(listOfCourse);
    } catch (error) {
        res.status(500).send({
            message: "An error accured while retrieving manuscript data",
            error,
        });
    }
});

  
router.get("/", async (req, res) => {
  try {
    const listOfCourse = await Course.findAll();
    res.status(200).json(listOfCourse);
  } catch (error) {
    res.status(500).send({
      message: "an error occured while retrieving manuscript data",
      error,
    });
  }
});

// update a course
router.put("/:id", async (req, res) => {
  try {
    // get the id
    const id = req.params.id;
    const { language, translator, courseDate, description } = req.body;
    const updatedcourse = await Course.update(
      {
        language: language,
        translator: translator,
        courseDate: courseDate,
        description: description,
      },
      {
        where: { id: id },
      }
    );
    res.status(200).send({
      message: "successfully updated",
      data: updatedcourse,
    });
  } catch (error) {
    res.status(500).send({
      message: "an error occured when updating chapter record",
      error,
    });
  }
});