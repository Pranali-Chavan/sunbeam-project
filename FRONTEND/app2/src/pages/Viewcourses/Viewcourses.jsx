import { Navigate, useNavigate, useParams } from "react-router";
import { useEffect, useState } from "react";
import { getCourseById } from "../../services/courseServices";

export default function ViewCourses() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const Navigate = useNavigate()

  const role = sessionStorage.getItem('role')

  useEffect(() => {
    const fetchCourse = async () => {
      setLoading(true);
      const result = await getCourseById(id);
      if (result.status === "success") {
        setCourse(result.data[0]);
      } else {
        setCourse(null);
      }
      setLoading(false);
    };
    fetchCourse();
  }, [id]);

    const next =() => {
      Navigate("/register")
    };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <span className="ms-2">Loading course details...</span>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="alert alert-danger text-center mt-5">
        Course not found!
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="card shadow-lg border-0 rounded">
        <div className="card-body">
          <h2 className="card-title text-primary fw-bold mb-3">
            {course.course_name}
          </h2>
          <p className="card-text text-muted">{course.description}</p>
          <p className="text-secondary mb-3">
                Course ID: <strong>{course.course_id}</strong>
          </p>


          <div className="d-flex justify-content-between align-items-center mt-4">
            <h4 className="text-success fw-semibold mb-0">
              Fees: ₹ {course.fees}
            </h4>

          {!(role === 'ADMIN') && (<button className="btn btn-outline-primary btn-lg" onClick={next}>
            Enroll Now
          </button>)}
          </div>
        </div>
      </div>
    </div>
  );
}

