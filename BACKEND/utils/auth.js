const jwt = require("jsonwebtoken");

const config = require("./config");
const result = require("./result");

function authUser(req,res,next){

    const allAllowedUrls=["/courses/all_active_courses" , "/auth/login", "/student/register-to-course"]//now these are open to everyone in my website

    if(allAllowedUrls.includes(req.url) || req.path.startsWith("/admin/get_course/"))
        return next()
    else{
        const token = req.headers.token;
        // console.log("token",token)

        if(!token)
            res.send(result.createResult("token is missing!!!"));
        else{
            try{
            //token verify
            const payload = jwt.verify(token,config.SECRET);

                req.headers.email = payload.email;//headers madhe atta email gel 
                req.headers.role = payload.role;
                return next();

            }catch(ex){

                return res.send(result.createResult("token is invalid"))
            }
        }
    }
}

function checkAuthorization(req,res,next){
    const role = req.headers.role;//headers ghetaloy karan jevha signin karel tevha token madhun tyala role bhetun jayil
    //console.log("current user is :", role)

    if(role=="ADMIN"){
        return next();
    }
    return res.send("unAuthorized person");
}

module.exports= {authUser,checkAuthorization}

