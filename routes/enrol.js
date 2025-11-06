const express = require("express");
const router = express.Router();

// import model
const { Enrol } = require("../models");

// routes

// add new enrol
router.post("/new", async (req, res) => {
    try {
        // add new enrol
        const enrol = req.body;
        await enrol.create(enrol);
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

// get all enrol
router.get("/", async (req, res) => {
    try {
        const listOfEnrol = await Enrol.findAll();
        res.status(200).json(listOfEnrol);
    } catch (error) {
        res.status(500).send({
            message: "An error accured while retrieving manuscript data",
            error,
        });
    }
});

  
router.get("/", async (req, res) => {
  try {
    const listOfEnrol = await Enrol.findAll();
    res.status(200).json(listOfEnrol);
  } catch (error) {
    res.status(500).send({
      message: "an error occured while retrieving manuscript data",
      error,
    });
  }
});

// update a enrol
router.put("/:id", async (req, res) => {
  try {
    // get the id
    const id = req.params.id;
    const { language, translator, enrolDate, description } = req.body;
    const updatedenrol = await Enrol.update(
      {
        language: language,
        translator: translator,
        enrolDate: enrolDate,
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