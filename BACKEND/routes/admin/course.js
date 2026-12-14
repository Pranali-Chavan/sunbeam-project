const express = require('express');
const { authUser, checkAuthorization } = require("../../utils/auth");


const pool = require('../../db/pool');
const result = require('../../utils/result');
//const config = require('../../utils/config');

const router = express.Router();

//get all courses by query paramter startDate and endDate
router.get('/courses_by_date', checkAuthorization, (req, res) => {
    const { startDate, endDate } = req.query;
    const sql = " SELECT * FROM courses WHERE start_date >= ? AND end_date <= ? ";
    pool.query(sql, [startDate, endDate], (error, results) => {
        res.send(result.createResult(error, results));
    })
})


router.post('/add_course', checkAuthorization, (req, res) => {
    //course_id is autoincremet in my sql table
    const { course_name, description, fees,start_date, end_date, video_expire_days } = req.body;
    const sql = `INSERT INTO courses ( course_name, description, fees, start_date, end_date, video_expire_days) VALUES ( ?, ?, ?, ?, ?, ?)`;
    pool.query(sql, [course_name, description, fees, start_date, end_date, video_expire_days], (error, results) => {
        res.send(result.createResult(error, results));
    })
})



//update course details by course_id
router.put('/update_course/:course_id', checkAuthorization, (req, res) => {
    const { course_name, description, fees,start_date, end_date, video_expire_days } = req.body;
    const course_id = req.params.course_id;
    //    const course_id = req.query.course_id;
    const sql = `UPDATE courses SET course_name=?, description=?, fees=?, start_date=?, end_date=?, video_expire_days=? WHERE course_id=?`;
    pool.query(sql, [course_name, description, fees, start_date, end_date, video_expire_days, course_id], (error, results) => {
        res.send(result.createResult(error, results));
    })
})

//delete course by course_id
router.delete('/delete_course/:course_id', checkAuthorization, (req, res) => {
    const course_id = req.params.course_id;

    // First delete dependent rows
    const sqlStudents = `DELETE FROM students WHERE course_id=?`;
    const sqlVideos = `DELETE FROM videos WHERE course_id=?`;
    const sqlCourse = `DELETE FROM courses WHERE course_id=?`;

    pool.query(sqlStudents, [course_id], (error1) => {
        pool.query(sqlVideos, [course_id], (error2) => {
            pool.query(sqlCourse, [course_id], (error3, results) => {
                res.send(result.createResult(error3, results));
            });
        });
    });
});

router.get("/enrolled_students",checkAuthorization,(req,res)=>{
    const {course_id} = req.query
    const sql = `SELECT * FROM students WHERE course_id= ?`
    pool.query(sql,[course_id],(error,data)=>{
        res.send(result.createResult(error,data))
    })
})

//now open api for all to get info of particular course
router.get('/get_course/:course_id', (req, res) => {
    const course_id = req.params.course_id;
    const sqlCourse = `SELECT * FROM courses WHERE course_id=?`;
    pool.query(sqlCourse, [course_id], (error,data) => {        
        res.send(result.createResult(error, data));
    });
});

router.get('/all_courses', (req, res) => {
    const sql = `SELECT * FROM courses`;
    pool.query(sql, (error, data) => {
        res.send(result.createResult(error,data));
    })
})

router.get("/all_students",checkAuthorization,(req,res)=>{
    const sql = `SELECT * FROM students s JOIN courses c ON s.course_id = c.course_id`
    pool.query(sql,(error,data)=>{
        res.send(result.createResult(error,data))
    })
})

module.exports = router;