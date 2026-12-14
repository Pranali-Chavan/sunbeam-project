const express = require('express');
const CryptoJS = require('crypto-js');//
const jwt = require('jsonwebtoken');

const pool = require('../../db/pool');
const result = require('../../utils/result');
const config = require('../../utils/config');

const router = express.Router();

//sign in and if email doesnt exist in user table add it in user table and also on students table 
router.post("/login",(req,res)=>{
    const {email , password} = req.body;
    const sql = `select *from users where email=? AND password = ?`//user exost ahe ki nahi check karayala

    const hashedPassword = CryptoJS.SHA256(password).toString();
    pool.query(sql,[email,hashedPassword],(error,data)=>{
        //if error
        if(error)
        res.send(result.createResult(error))
      else if(data.length==0)//not exist in user table 
       {
            res.send(result.createResult("invalid password or email"))
        }

       else{
        //if exist now create token 
        const user = data[0]

        const payload = {
            email : user.email,
            role : user.role,
        };

        const token  = jwt.sign(payload,config.SECRET);
        const userData = {
          email:user.email,
          role: user.role,
          token,
        };
        res.send(result.createResult(null,userData));
       }
    });
});

module.exports=router;