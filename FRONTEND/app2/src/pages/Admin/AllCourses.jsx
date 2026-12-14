import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import { all_courses, delete_course } from "../../services/courseServices";
import binImage from '../../assets/bin.png';
import editImage from '../../assets/edit.png';
import { useNavigate } from "react-router";
import { toast } from "react-toastify/unstyled";

function AllCourses() {
  const [items, setItems] = useState([]);
  const navigate = useNavigate();
  const token = sessionStorage.getItem('token');

  useEffect(() => {
    console.log('all courses loaded');
    getcourses();
  }, []);

  const getcourses = async () => {
    const result = await all_courses(token);
    if (result.status === "success") {
      setItems(result.data);
    }
  }

  const editcourse = (course_id) => {
    navigate(`/edit_course/${course_id}`);
  }

  const deletecourse = async (course_id) => {
    const result = await delete_course(course_id, token);
    if (result.status === "success") {
      toast.success('Course deleted successfully');
      navigate('/');
    }
  }

  return (
    <div>
      <Navbar />
      <div className="container mt-4">
        <div className="row g-4">
          {items.map(e => (
            <div className="col-lg-4 col-md-6 col-sm-12" key={e.course_id}>
              <div className="card h-100 shadow-sm">
                <div className="card-body d-flex flex-column">

                  <h6 className="card-title text-truncate">Course Id: {e.course_id}</h6>
                  <h6 className="card-subtitle mb-2 text-muted">Course Name: {e.course_name}</h6>
                  <p className="card-text flex-grow-1 text-truncate" title={e.description}>
                    Description: {e.description}
                  </p>
                  <p className="text-muted mb-1">Rs. {e.fees}</p>
                  <p className="text-muted mb-1">{e.start_date}</p>
                  <p className="text-muted mb-3">Video expire days: {e.video_expire_days}</p>

                  <div className="d-flex justify-content-between mt-auto">
                    <button
                      className="btn btn-primary d-flex align-items-center justify-content-center"
                      onClick={() => editcourse(e.course_id)}
                      style={{ width: "48%" }}
                    >
                      <img src={editImage} alt="Edit" style={{ width: "20px", height: "20px" }} />
                    </button>
                    <button
                      className="btn btn-danger d-flex align-items-center justify-content-center"
                      onClick={() => deletecourse(e.course_id)}
                      style={{ width: "48%" }}
                    >
                      <img src={binImage} alt="Delete" style={{ width: "20px", height: "20px" }} />
                    </button>
                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AllCourses;
