const express = require('express');
//const crypto = require('crypto');
//const jwt = require('jsonwebtoken');

const pool = require('../../db/pool');
const result = require('../../utils/result');
//const config = require('../../utils/config');

const router = express.Router();

// Get all active courses
router.get('/all_active_courses',(req,res)=>{
const sql =" SELECT * FROM courses WHERE CURRENT_DATE >= start_date AND CURRENT_DATE <= end_date";
pool.query(sql,(error,results)=>{
    res.send(result.createResult(error,results));
})
})

module.exports = router;