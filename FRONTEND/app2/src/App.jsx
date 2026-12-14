
import { Routes, Route, Navigate } from "react-router";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Login from "./pages/Login/Login";
import Viewcourses from "./pages/Viewcourses/Viewcourses";
//to use toast notification first import ToastContainer
import { ToastContainer } from 'react-toastify'
import { createContext, useState } from "react";
import MyCourses from "./pages/MyCourses";
import About from "./pages/About";
import AllCourses from "./pages/Admin/AllCourses";
import AddCourse from "./pages/Admin/AddCourse";
import AllVideos from "./pages/Admin/AllVideos";
import AddVideo from "./pages/Admin/AddVideo";
import AllStudents from "./pages/Admin/AllStudents";
import UpdatePassword from "./pages/UpdatePassword";
import Register from './pages/Register';
import EditCourse from "./pages/Admin/EditCourse";
import EditVideo from "./pages/Admin/EditVideo";

export const LoginContext = createContext()

function App() {

	const [loginStatus, setLoginStatus] = useState(false)
	const role = sessionStorage.getItem('role')

	return (
		<>
			<LoginContext.Provider value={{ loginStatus, setLoginStatus }}>
				<Routes>
					<Route path="/*" element={<Home />} />
					<Route path="/login" element={<Login />} />
					<Route path="/mycourses" element={loginStatus && role== 'STUDENT'? <MyCourses />:<Navigate to="/" />} />
					<Route path="/about" element={<About />} />
					<Route path="/register" element={<Register/>} />
					<Route path="/profile" element={loginStatus ? <Profile /> : <Navigate to="/login" />} />
				    <Route path="/updtePwd" element={<UpdatePassword/>}/>
					<Route path="/viewcourses/:id" element={<Viewcourses />} />
					<Route path="/all_courses" element={loginStatus && role== 'ADMIN' ? <AllCourses /> : <Navigate to="/" />} />
					<Route path="/add_course" element={loginStatus && role== 'ADMIN' ? <AddCourse /> : <Navigate to="/" />} />
					<Route path="/all_videos" element={loginStatus && role== 'ADMIN' ? <AllVideos /> : <Navigate to="/" />} />
					<Route path="/add_video" element={loginStatus && role== 'ADMIN' ? <AddVideo /> : <Navigate to="/" />} />
					<Route path="/all_students" element={loginStatus && role== 'ADMIN' ? <AllStudents /> : <Navigate to="/" />} />
					<Route path="/edit_course/:course_id" element={loginStatus && role== 'ADMIN' ? <EditCourse /> : <Navigate to="/" />} />
					<Route path="/edit_video/:video_id" element={loginStatus && role== 'ADMIN' ? <EditVideo/> : <Navigate to="/" />} />
				</Routes>
			</LoginContext.Provider>
			<ToastContainer />
		</>
	)
}

export default App;

