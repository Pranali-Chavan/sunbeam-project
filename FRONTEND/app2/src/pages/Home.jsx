import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import { getAllCourses } from "../services/courseServices";
import { useNavigate } from "react-router";

export default function Home() {
  const [items, setItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getCourses();
  }, []);

  const getCourses = async () => {
    const result = await getAllCourses();
    if (result.status === "success") {
      setItems(result.data);
    }
  };

  const displayCourses = (course_id) => {
    sessionStorage.setItem("course_id", course_id);
    navigate(`/viewcourses/${course_id}`);
  };

  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <div className="row g-4">
          {items.map((e) => (
            <div className="col-lg-4 col-md-6 col-sm-12" key={e.course_id}>
              <div className="card h-100 shadow-sm">
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title text-truncate">{e.course_id}</h5>
                  <h6 className="card-subtitle mb-2 text-muted">{e.course_name}</h6>
                  <p className="card-text flex-grow-1">{e.description}</p>
                  <h6 className="text-muted mb-3">Rs. {e.fees}</h6>
                  <button
                    className="btn btn-primary w-100 mt-auto"
                    onClick={() => displayCourses(e.course_id)}
                  >
                    View More
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
