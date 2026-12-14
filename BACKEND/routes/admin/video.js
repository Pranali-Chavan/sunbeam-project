const express = require('express')
const router = express.Router()
const pool = require('../../db/pool')
const result = require('../../utils/result')
const {authUser , checkAuthorization } = require("../../utils/auth");

router.post('/add', checkAuthorization,(req, res) => {
    const { course_id, title, youtube_url,description} = req.body
    const sql = `INSERT INTO videos(course_id, title, youtube_url,description) VALUES (?,?,?,?)`
    pool.query(sql, [course_id, title, youtube_url,description], (error, data) => {
        res.send(result.createResult(error, data))
    })
})

router.get('/all_videos',checkAuthorization ,(req, res) => {
    const { course_id } = req.query
    const sql = `SELECT * FROM videos WHERE course_id = ?` 
    pool.query(sql, [course_id], (error, results) => {
         res.send(result.createResult(error, results)) 
    })
})

router.get('/fetch_all_videos', checkAuthorization, (req, res) => {

    const sql = `
        SELECT 
            c.course_id,
            v.video_id,
            v.title,
            v.description,
            v.youtube_url,
            v.added_at,
            c.course_name
        FROM videos v
        INNER JOIN courses c
        ON v.course_id = c.course_id
    `

    pool.query(sql, (error, results) => {
        res.send(result.createResult(error, results))
    })
})

router.put('/update/:video_id', checkAuthorization,(req, res) => {
    const { video_id } = req.params;
    const { course_id, title, youtube_url, description } = req.body;
    const sql = `UPDATE videos SET course_id = ?, title = ?, youtube_url = ?, description = ? WHERE video_id = ?`;
        pool.query(sql, [course_id, title, youtube_url, description, video_id], (error, results) => {
        res.send(result.createResult(error, results))
        
    })
})

router.delete('/delete/:video_id',checkAuthorization, (req, res) => {
    const { video_id } = req.params;

    const sql = `DELETE FROM videos WHERE video_id = ?`;
    pool.query(sql, [video_id], (error, data) => {
        res.send(result.createResult(error, data))
    })
})

module.exports = router
