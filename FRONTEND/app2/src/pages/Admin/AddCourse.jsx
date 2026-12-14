import { useState } from "react"
import Navbar from "../../components/Navbar"
import { add_course } from "../../services/courseServices"
import { toast } from "react-toastify"
import { useNavigate } from "react-router"

function AddCourse() {

	const [course_name, setcourse_name] = useState('')
	const [description, setDescription] = useState('')
	const [fees, setFees] = useState()
	const [start_date, setstart_date] = useState('')
	const [end_date, setend_date] = useState('')
	const [video_expire_days, setvideo_expire_days] = useState()

	const navigate = useNavigate()

	const addCourse = async () => {
		if (!course_name || !description || !fees || !start_date || !end_date || !video_expire_days
		) {
			toast.warn("Please fill all fields");
			return;
		}
		const token = sessionStorage.getItem("token");

		const body = { course_name, description, fees, start_date, end_date, video_expire_days };

		const result = await add_course(body, token)
		console.log(result)
		if (result.data === "success") {
			setCourses(result.data);
			toast.success('Course added successfully')
			navigate('/')
		}
	};

	return (
		<>
			<Navbar />

			<div className="container mt-5">
				<div className="card shadow p-4 mx-auto" style={{ maxWidth: "500px" }}>
					<h4 className="text-center mb-4">Add New Course</h4>

					<input
						type="text"
						className="form-control mb-3"
						placeholder="Course Name"
						value={course_name}
						onChange={(e) => setcourse_name(e.target.value)}
					/>

					<textarea
						className="form-control mb-3"
						placeholder="Description"
						rows="3"
						value={description}
						onChange={(e) => setDescription(e.target.value)}
					></textarea>

					<input
						type="number"
						className="form-control mb-3"
						placeholder="Fees"
						value={fees}
						onChange={(e) => setFees(e.target.value)}
					/>
					<input
						type="date"
						className="form-control mb-3"
						placeholder="Start Date"
						value={start_date}
						onChange={(e) => setstart_date(e.target.value)}

					/>
					<input
						type="date"
						className="form-control mb-3"
						placeholder="End Date"
						value={end_date}
						onChange={(e) => setend_date(e.target.value)}
					/>
					<input
						type="number"
						className="form-control mb-3"
						placeholder="Video Expire Days"
						value={video_expire_days}
						onChange={(e) => setvideo_expire_days(e.target.value)}
					/>


					<button className="btn btn-primary w-100" onClick={addCourse}>
						Add Course
					</button>
				</div>
			</div>
		</>
	)
}

export default AddCourse
