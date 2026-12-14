import { useContext } from "react";
import { Link, useNavigate } from "react-router"
import { LoginContext } from "../App";
import { toast } from "react-toastify";
function Navbar() {

	const { loginStatus, setLoginStatus } = useContext(LoginContext)
	const email = sessionStorage.getItem('email')
	const role = sessionStorage.getItem('role')
	const navigate = useNavigate()

	const logout = () => {
		sessionStorage.clear()
		setLoginStatus(false)
		toast.success('Logged out')
		navigate('/')
	}

	return (
		<div>
			<nav className="navbar navbar-expand-lg bg-primary" data-bs-theme="dark">
				<div className="container-fluid">
					<Link className="navbar-brand" to="/">Home</Link>
					<button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
						<span className="navbar-toggler-icon"></span>
					</button>
					<div className="collapse navbar-collapse" id="navbarNav">
						<ul className="navbar-nav">
							<li className="nav-item">
								<Link className="nav-link" aria-current="page" to="/about">About</Link>
							</li>
							<li className="nav-item">
								{loginStatus &&  role === "STUDENT" &&(<Link className="nav-link" aria-current="page" to="/mycourses">MyCourses</Link>)}
							</li>
							<li className="nav-item">
								{!loginStatus ? (
									<Link className="nav-link text-white" to="/login">Login</Link>
								) : (

									<div className="dropdown">
										<button className="btn btn-success dropdown-toggle" type="button" id="dropdownMenuButton1" data-bs-toggle="dropdown" aria-expanded="false">
											{email}
										</button>
										<ul className="dropdown-menu">
											<li><Link className="dropdown-item" to="/profile">Update Profile</Link></li>
											<li><button className="dropdown-item" onClick={logout}>Logout</button></li>
										</ul>
									</div>
								)}
							</li>


						</ul>
					</div>
				</div>
			</nav>
			{loginStatus &&  role === "ADMIN" && (<nav className="navbar navbar-expand-lg bg-dark" data-bs-theme="dark">
				<div className="container-fluid">
					
					<div className="collapse navbar-collapse" id="navbarNavDropdown">
						<ul className="navbar-nav">
							<li className="nav-item">
								<Link className="nav-link" to="/">Dashboard</Link>
							</li>
							<li className="nav-item dropdown">
								<a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
									Courses
								</a>
								<ul className="dropdown-menu">
									<li><Link className="dropdown-item" to="/all_courses">Get All Courses</Link></li>
									<li><Link className="dropdown-item" to="/add_course">Add Course</Link></li>
								</ul>
							</li>
							<li className="nav-item dropdown">
								<a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
									Videos
								</a>
								<ul className="dropdown-menu">
									<li><Link className="dropdown-item" to="/all_videos">Get All Videos</Link></li>
									<li><Link className="dropdown-item" to="/add_video">Add Video</Link></li>
								</ul>
							</li>
							<li className="nav-item dropdown">
								<a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
									Students
								</a>
								<ul className="dropdown-menu">
									<li><Link className="dropdown-item" to="/all_students">Get All Students</Link></li>
								</ul>
							</li>
						</ul>
					</div>
				</div>
			</nav>)}
		</div>
	)
}


export default Navbar;
