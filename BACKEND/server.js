const express = require("express");
const cors = require("cors")

const {authUser , checkAuthorization } = require("./utils/auth");

const all_active_coursesRouter = require('./routes/common/all_active_courses');
const loginRouter = require('./routes/common/login');
const Courses = require('./routes/admin/course');
const videoRoutes = require('./routes/admin/video')
const studentRouter = require('./routes/student/student');

const app = express();
app.use(cors());
app.use(express.json());
app.use(authUser);


//middleware to handle routes
//1.for admin routes
app.use('/admin',Courses);
app.use('/video',videoRoutes)
//2.for common routes
app.use('/courses',all_active_coursesRouter);
app.use('/auth',loginRouter);
//3.for student routes
app.use('/student',studentRouter);

app.listen(3000,'localhost',()=>{
    console.log("Server is running on port 3000");
});
