const express = require('express');
const { getStudents, getStudentByID, createStudent, updateStudent, deleteStudent } = require('../controllers/studentController');

//router Object
const router = express.Router();



//routes
// GET ALL STUDENTS || GET METHOD
router.get('/getall', getStudents)

// GET STUDENT BY ID || GET METHOD
router.get('/get/:id', getStudentByID)

//CREATE STUDENT || POST METHOD
router.post('/create', createStudent)

//UPDATE STUDENT || PUT
router.put('/update/:id', updateStudent)

//DELETE STUDENT || DELETE
router.delete('/delete/:id', deleteStudent)

module.exports = router;