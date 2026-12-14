const express = require('express');
const cryptojs = require('crypto-js')
const pool = require('../../db/pool');
const result = require('../../utils/result');

const router = express.Router();

//change password
router.put('/change_password', (req, res) => {
	const email = req.headers.email;
	const { newPassword, confirmPassword } = req.body;

	const hashedPassword = cryptojs.SHA256(newPassword).toString();

	if (newPassword == confirmPassword && newPassword.length >= 6) {
		const sql = ` UPDATE users SET password=? WHERE email=?`;
		pool.query(sql, [hashedPassword, email], (error, results) => {
			res.send(result.createResult(error, results));
		});
	}
})

//get all registered courses of the student
router.get('/my_courses', (req, res) => {
	const email = req.headers.email;
	const sql = ` SELECT c.* FROM courses c
                  JOIN students s ON c.course_id = s.course_id
                  WHERE email = ? `;
	pool.query(sql, [email], (error, results) => {
		res.send(result.createResult(error, results));
	});
})

//get all registered courses of a student along with valid videos
router.get('/my_courses_with_valid_videos', (req, res) => {
	const email = req.headers.email;
	const sql = ` select s.reg_no,s.name,c.course_id,c.start_date, c.end_date,c.course_name,c.video_expire_days,v.title,v.youtube_url,v.description, v.added_at
		from students s inner join courses c
		on s.course_id = c.course_id 
		left join videos v on v.course_id=c.course_id 
		WHERE s.email = ?`;
	pool.query(sql, [email], (error, results) => {
		res.send(result.createResult(error, results));
	});
})

//register to courses

router.post("/register-to-course", (req, res) => {
	const { name, email, course_id, mobile_no } = req.body
	const pass='sunbeam'
	 const newpwd = cryptojs.SHA256(pass).toString();
	const sql = `insert into students(name,email,course_id,mobile_no) values(?,?,?,?)`
	const sql1 = `select * from users where email=?`
	const sql2 = `insert into users(email,password) values(?,?)`

	pool.query(sql1, [email], (error, data) => {
		if (error) {
			res.send(result.createResult(error))
		}
		else if (data.length == 0) {
			pool.query(sql2, [email,newpwd], (error1, data1) => {
				if (error1) {
					return res.send(result.createResult(error1))
				}
				pool.query(sql, [name, email, course_id, mobile_no], (error2, data2) => {
					if (error2) {
						return res.send(result.createResult(error2))
					}
					res.send(result.createResult(null, data2))
				})
			})
		}
		else {
			pool.query(sql, [name, email, course_id, mobile_no], (error3, data3) => {
				if (error3) {
					return res.send(result.createResult(error3))
				}
				res.send(result.createResult(null, data3))
			})
		}
	})
})

//api fro profile fetch
router.get("/my-profile",(req,res)=>{
    const email=req.headers.email
    const sql=`select *from students  where email=?`
    pool.query(sql,[email],(error,data)=>{
        res.send(result.createResult(error,data))
    })  
})

module.exports = router;
