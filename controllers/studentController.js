//GET ALL STUDENTS LIST

const db = require("../config/db");

const getStudents = async (req, res) => {
    try{
        const data = await db.query('SELECT * FROM students')
        if(!data){
            return res.status(404).send({
                success: false,
                message: 'No Record Found'
            })
        }else{
            return res.status(200).send({
                success: true,
                message: 'All Student Records ',
                totalStudents: data[0].length,
                data
            })
        }

    }catch(err){
        console.log(err);
        res.status(500).send({
            success: false,
            message: 'Failed to Get All Student API',
            err
        })
    }

};

//GET STUDENT BY ID

const getStudentByID = async (req, res) =>{
    try{

        const studenId = req.params.id
        if(!studenId){
            return res.status(404).send({
                success: false,
                message: "Invalid or Provide Student ID"
            })
        }
        const data = await db.query(`SELECT * FROM students WHERE id=?`, [studenId])
        if(data[0].length == 0){
            return res.status(404).send({
                success: false,
                message: "No Record Found!"
            });
        }
        res.status(200).send({
            success: true,
            studentDetails: data[0]
        })
    }catch(err){
        console.log(err);
        res.status(500).send({
            success: false,
            message: 'Failed to Get Student by id API',
            err
        })
    }
}

//CREATE STUDENT
const createStudent = async (req, res) => {
    try{
        const {name, roll_no, fees, classs, medium} = req.body;
        if(!name || !roll_no || !fees || !classs || !medium){
            return res.status(400).send({
                success: false,
                message: "Please Provide All fields"
            });
        }
        const data = await db.query(`INSERT INTO students (name, roll_no, fees, classs, medium) VALUES (?, ?, ?, ?, ?)`, [name, roll_no, fees, classs, medium])
        if(!data){
            return res.status(404).send({
                success: false,
                message: "Error in Insert Querry"
            })
        }
        res.status(201).send({
            success: true,
            message: "New Student Record Created!"
        })
    }catch(err){
        console.log(err);
        res.status(500).send({
            success: false,
            message: 'Failed to Create Student',
            err
        })
    }
}


//UPDATE STUDENT
const updateStudent = async(req, res) => {
    try{
        const studentId = req.params.id
        if(!studentId){
            return res.status(404).send({
                success: false,
                message: 'Invalid Student ID or Provide Student ID'
            })
        }
        const {name, roll_no, fees, classs, medium} = req.body
        const data = await db.query(`UPDATE students SET name=? , roll_no=?, fees=?, classs=?, medium=? WHERE id=?`, [name, roll_no, fees, classs, medium, studentId])
        if(data[0].length == 0){
            return res.status(400).send({
                success: false,
                message: 'Error in Updating Data'
            })
        }
        res.status(200).send({
            success: true,
            message: 'Student Details Updated!'
        })

    }catch(err){
        console.log(err);
        res.status(500).send({
            status: false,
            message: 'Failed to Update',
            err
        })
    }
}

//DELETE STUDENT
const deleteStudent = async (req, res) => {
    try{

        const studenId = req.params.id
        if(!studenId){
            return res.status(404).send({
                success: false,
                message: "Invalid or Provide Student ID"
            })
        }
        const data = await db.query(`DELETE FROM students WHERE id=?`, [studenId])
        res.status(200).send({
            success: true,
            message: 'Student Deleted Successfully!'
        })
    }catch(err){
        console.log(err);
        res.status(500).send({
            success: false,
            message: 'Failed to Delete Student by id API',
            err
        })
    }
}

module.exports = {getStudents, getStudentByID, createStudent, updateStudent, deleteStudent}