const express = require("express");
const router = express.Router();

// import model
const { Attendance } = require("../models");

// routes

// add new attendance
router.post("/new", async (req, res) => {
    try {
        // add new attendance
        const attendance = req.body;
        await attendance.create(attendance);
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

// get all attendance
router.get("/", async (req, res) => {
    try {
        const listOfAttendance = await Attendance.findAll();
        res.status(200).json(listOfAttendance);
    } catch (error) {
        res.status(500).send({
            message: "An error accured while retrieving manuscript data",
            error,
        });
    }
});

  
router.get("/", async (req, res) => {
  try {
    const listOfAttendance = await Attendance.findAll();
    res.status(200).json(listOfAttendance);
  } catch (error) {
    res.status(500).send({
      message: "an error occured while retrieving manuscript data",
      error,
    });
  }
});

// update a attendance
router.put("/:id", async (req, res) => {
  try {
    // get the id
    const id = req.params.id;
    const { language, translator, attendanceDate, description } = req.body;
    const updatedattendance = await Attendance.update(
      {
        language: language,
        translator: translator,
        attendanceDate: attendanceDate,
        description: description,
      },
      {
        where: { id: id },
      }
    );
    res.status(200).send({
      message: "successfully updated",
      data: updatedattendance,
    });
  } catch (error) {
    res.status(500).send({
      message: "an error occured when updating chapter record",
      error,
    });
  }
});

// delete attendance
router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const delTrans = await attendance.destroy({
      where: { id: id },
    });
    res.status(200).send({
      message: "deleted successfully",
      annotation: delTrans,
    });
  } catch (error) {
    res.status(500).send({
      message: "an error occured while deleting attendance data",
      error,
    });
  }
});

module.exports = router;